"""Read-only content audit for the source materials in this repository.

The script never changes source material. It creates a reviewable inventory and
contact sheets under audit/. Re-run it after material is added or updated.
"""

from __future__ import annotations

import csv
import argparse
import hashlib
import html
import json
import re
import shutil
import textwrap
import zipfile
from collections import defaultdict
from pathlib import Path
from typing import Iterable
from urllib.parse import quote

from PIL import Image, ImageDraw, ImageFont, ImageOps
from docx import Document
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
AUDIT = ROOT / "audit"
SHEETS = AUDIT / "contact-sheets"
SOURCE_ROOTS = (ROOT / "assets", ROOT / "public" / "photos")
TEXT_EXTENSIONS = {".txt", ".md", ".json"}
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".avif"}
DOCUMENT_EXTENSIONS = {".pdf", ".docx", ".xlsx", ".pptx"}


def relative(path: Path) -> str:
    return path.relative_to(ROOT).as_posix()


def digest(path: Path) -> str:
    hasher = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            hasher.update(chunk)
    return hasher.hexdigest()


def compact(value: str, limit: int = 360) -> str:
    value = re.sub(r"\s+", " ", value).strip()
    return value[: limit - 1] + "…" if len(value) > limit else value


def extract_docx(path: Path) -> str:
    try:
        doc = Document(path)
        cells = [cell.text for table in doc.tables for row in table.rows for cell in row.cells]
        return " ".join(paragraph.text for paragraph in doc.paragraphs) + " " + " ".join(cells)
    except Exception as exc:  # keep the audit useful when a source is malformed
        return f"未能读取 Word 正文：{type(exc).__name__}"


def extract_pdf(path: Path) -> str:
    try:
        reader = PdfReader(path)
        text = " ".join((page.extract_text() or "") for page in reader.pages[:8])
        if text.strip():
            return text
        return f"扫描型或无文本层 PDF，共 {len(reader.pages)} 页，建议人工视觉复核或 OCR。"
    except Exception as exc:
        return f"未能读取 PDF 正文：{type(exc).__name__}"


def extract_zip_xml(path: Path, suffix: str) -> str:
    try:
        with zipfile.ZipFile(path) as archive:
            names = [name for name in archive.namelist() if name.endswith(suffix)]
            chunks = []
            for name in names[:25]:
                xml = archive.read(name).decode("utf-8", "ignore")
                chunks.extend(re.findall(r"<t[^>]*>(.*?)</t>", xml))
            return " ".join(re.sub(r"<.*?>", "", chunk) for chunk in chunks)
    except Exception as exc:
        return f"未能读取 Office XML：{type(exc).__name__}"


def extract_text(path: Path) -> str:
    suffix = path.suffix.lower()
    try:
        if suffix in TEXT_EXTENSIONS:
            return path.read_text(encoding="utf-8", errors="ignore")
        if suffix == ".docx":
            return extract_docx(path)
        if suffix == ".pdf":
            return extract_pdf(path)
        if suffix == ".pptx":
            return extract_zip_xml(path, ".xml")
        if suffix == ".xlsx":
            return extract_zip_xml(path, ".xml")
    except Exception as exc:
        return f"未能读取：{type(exc).__name__}"
    return ""


def classify(path: Path, excerpt: str) -> tuple[str, list[str], str, str, str]:
    """Return category, tags, people/projects/year hints, page, and confidence."""
    text = f"{relative(path)} {excerpt}".lower()
    year = ""
    match = re.search(r"20(23|24|25|26)", relative(path))
    if match:
        year = match.group(0)

    if any(key in text for key in ("robocon", "robomaster", "机器人", "四足", "排球")):
        return "B. 工程与竞赛", ["机器人", "工程实践", "竞赛"], f"{year}；ROBOCON / RoboMaster", "首页-工程实践；团队页", "高"
    if any(key in text for key in ("荣誉", "获奖", "奖状", "证书", "美赛", "数学竞赛", "创业竞赛", "个人资料")):
        return "C. 人物与成长", ["个人发展", "荣誉或证明"], year, "人物页；成果档案（经授权后）", "中"
    if any(key in text for key in ("名单", "培养", "班级", "李泽湘", "课程", "工程原理", "产品设计")):
        return "A. 官方信息", ["培养", "课程或组织资料"], year, "首页-培养理念；编年史", "中"
    if any(key in text for key in ("minicamp", "军训", "参观", "活动", "实习", "合影", "课堂", "登山", "讲座")):
        return "D. 班级文化", ["共同体", "活动或实践"], year, "首页-班级共同体；编年史", "中"
    return "待人工确认", ["待识别"], year, "不公开使用", "低"


def visual_summary(path: Path, category: str) -> str:
    # These descriptions are deliberately conservative: they identify the
    # observable material type and leave claims about people/results to review.
    filename = path.stem
    if path.suffix.lower() not in IMAGE_EXTENSIONS:
        return ""
    if category.startswith("B"):
        return f"工程/竞赛照片或器材图：{filename}。已纳入联系表供人工目视确认。"
    if category.startswith("D"):
        return f"班级活动、课堂或参访照片：{filename}。已纳入联系表供人工目视确认。"
    if category.startswith("C"):
        return f"人物肖像、个人证明或获奖影像：{filename}。可能含个人信息，不默认公开。"
    if category.startswith("A"):
        return f"课程、组织或名单相关图片：{filename}。已纳入联系表供人工目视确认。"
    return f"图片：{filename}。未自动判断人物、地点或事件。"


def document_summary(path: Path, text: str) -> str:
    if path.suffix.lower() == ".pdf" and "扫描型或无文本层" in text:
        return text
    return compact(text) if text else "无可提取正文；需人工查看。"


def image_size(path: Path) -> str:
    try:
        with Image.open(path) as image:
            return f"{image.width}×{image.height}"
    except Exception:
        return "无法读取尺寸"


def contact_group(category: str) -> str:
    if category.startswith("A"):
        return "official"
    if category.startswith("B"):
        return "engineering"
    if category.startswith("C"):
        return "people"
    if category.startswith("D"):
        return "community"
    return "review"


def contact_sheet(items: list[dict[str, str]], target: Path, title: str) -> None:
    thumb_width, thumb_height, columns = 270, 205, 4
    label_height, gutter, top = 62, 20, 76
    rows = max(1, (len(items) + columns - 1) // columns)
    canvas = Image.new("RGB", (columns * (thumb_width + gutter) + gutter, top + rows * (thumb_height + label_height + gutter)), "#f5f2ec")
    draw = ImageDraw.Draw(canvas)
    try:
        font = ImageFont.truetype("arial.ttf", 16)
        small = ImageFont.truetype("arial.ttf", 12)
    except OSError:
        font = ImageFont.load_default()
        small = font
    draw.text((gutter, 20), title, fill="#10213b", font=font)
    draw.text((gutter, 43), "ID 与原始路径见下方；仅作素材审阅，不代表已授权公开。", fill="#536273", font=small)
    for index, item in enumerate(items):
        col, row = index % columns, index // columns
        x = gutter + col * (thumb_width + gutter)
        y = top + row * (thumb_height + label_height + gutter)
        try:
            with Image.open(ROOT / item["path"]) as image:
                preview = ImageOps.fit(image.convert("RGB"), (thumb_width, thumb_height), method=Image.Resampling.LANCZOS)
                canvas.paste(preview, (x, y))
        except Exception:
            draw.rectangle((x, y, x + thumb_width, y + thumb_height), fill="#d8dde5")
            draw.text((x + 8, y + 8), "无法生成缩略图", fill="#536273", font=small)
        draw.text((x, y + thumb_height + 8), item["asset_id"], fill="#175ddc", font=small)
        path_text = textwrap.shorten(item["path"], width=42, placeholder="…")
        draw.text((x, y + thumb_height + 27), path_text, fill="#263648", font=small)
    target.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(target, quality=86)


def build_html(rows: list[dict[str, str]]) -> str:
    cards = []
    for row in rows:
        if row["file_type"] not in {".jpg", ".jpeg", ".png", ".webp", ".avif"}:
            continue
        src = quote(f"../{row['path']}", safe="/()")
        cards.append(
            f'''<figure><img loading="lazy" src="{src}" alt="{html.escape(row['content_summary'])}"><figcaption><b>{row['asset_id']}</b><br>{html.escape(row['original_path'])}<br><small>{html.escape(row['category'])} · {html.escape(row['authorization_status'])}</small></figcaption></figure>'''
        )
    return f'''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>李泽湘双创班 素材联系表</title><style>body{{margin:0;padding:28px;background:#f6f4ef;color:#132238;font:14px/1.45 system-ui,"Microsoft YaHei",sans-serif}}h1{{margin:0 0 6px;font-size:28px}}p{{max-width:780px;color:#536273}}.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin-top:24px}}figure{{margin:0;background:#fff;border:1px solid #dbe1e8}}img{{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#e8edf2}}figcaption{{padding:10px;overflow-wrap:anywhere}}b{{color:#175ddc}}small{{color:#65758a}}</style><h1>素材联系表</h1><p>本页为本地审核用途。图像来自保留在仓库内的原始文件；用户已授权本轮网站使用。每条事实的公开来源与核验状态仍需参照审计文件。</p><div class="grid">{''.join(cards)}</div></html>'''


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--resume",
        action="store_true",
        help="only add missing contact sheets to this script's existing audit output",
    )
    parser.add_argument(
        "--refresh",
        action="store_true",
        help="refresh this script's existing inventory after an explicit authorization or source update",
    )
    options = parser.parse_args()
    if AUDIT.exists() and not options.resume:
        raise SystemExit("audit/ 已存在。为避免覆盖，请先人工确认或改用新的审计目录。")
    paths = sorted(
        (path for root in SOURCE_ROOTS if root.exists() for path in root.rglob("*") if path.is_file()),
        key=lambda path: relative(path),
    )
    hashes: dict[str, list[Path]] = defaultdict(list)
    for path in paths:
        hashes[digest(path)].append(path)

    rows: list[dict[str, str]] = []
    for number, path in enumerate(paths, start=1):
        excerpt = extract_text(path) if path.suffix.lower() not in IMAGE_EXTENSIONS else ""
        category, tags, related, page, confidence = classify(path, excerpt)
        dupe_paths = [other for other in hashes[digest(path)] if other != path]
        is_personal = "个人资料" in relative(path) or "名单" in path.name
        authorization = "本轮用户授权用于网站；事实来源另行核验" if is_personal else "本轮用户授权用于网站；事实来源另行核验"
        summary = visual_summary(path, category) if path.suffix.lower() in IMAGE_EXTENSIONS else document_summary(path, excerpt)
        if path.suffix.lower() in IMAGE_EXTENSIONS:
            summary = f"{summary} 尺寸：{image_size(path)}。"
        rows.append(
            {
                "asset_id": f"ASSET-{number:04d}",
                "original_path": relative(path),
                "path": relative(path),
                "file_type": path.suffix.lower(),
                "content_summary": summary,
                "category": category,
                "tags": "、".join(tags),
                "related_people_project_year": related,
                "suggested_page": page,
                "duplicate_relation": "；".join(relative(item) for item in dupe_paths) or "无精确重复",
                "authorization_status": authorization,
                "identification_confidence": confidence,
                "questions_for_review": "确认人物肖像、场地、赛事画面及证书公开授权；确认图片所述事件和年份。" if path.suffix.lower() in IMAGE_EXTENSIONS else "确认信息时效、个人信息脱敏和公开授权。",
            }
        )

    AUDIT.mkdir(exist_ok=options.resume)
    fieldnames = [key for key in rows[0] if key != "path"]
    inventory = AUDIT / "asset-inventory.csv"
    contact_html = AUDIT / "asset-contact-sheet.html"
    if not inventory.exists() or options.refresh:
        with inventory.open("w", encoding="utf-8-sig", newline="") as output:
            writer = csv.DictWriter(output, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows({key: value for key, value in row.items() if key != "path"} for row in rows)
    if not contact_html.exists() or options.refresh:
        contact_html.write_text(build_html(rows), encoding="utf-8")

    grouped: dict[str, list[dict[str, str]]] = defaultdict(list)
    for row in rows:
        if row["file_type"] in IMAGE_EXTENSIONS:
            grouped[contact_group(row["category"])].append(row)
    labels = {"official": "A 官方信息", "engineering": "B 工程与竞赛", "people": "C 人物与成长", "community": "D 班级文化", "review": "待人工确认"}
    for key, items in grouped.items():
        target = SHEETS / f"{key}.jpg"
        if not target.exists():
            contact_sheet(items, target, f"素材联系表 · {labels[key]} · {len(items)} 张")
    print(json.dumps({"assets": len(rows), "images": sum(1 for row in rows if row['file_type'] in IMAGE_EXTENSIONS), "audit": str(AUDIT)}, ensure_ascii=False))


if __name__ == "__main__":
    main()
