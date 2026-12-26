// dynv6 一键配置:创建/查找 zone 并把 A 记录指向指定 IP
// 用法:node scripts/dynv6-setup.mjs <zone> <token> [A记录IP]
//   例:node scripts/dynv6-setup.mjs shuangchuang.dynv6.net <HTTP Token> 172.66.44.104
// Token 获取:登录 dynv6.com → 右上角 My Tokens → HTTP Tokens
const [zoneArg, tokenArg, ipArg] = process.argv.slice(2);
if (!zoneArg || !tokenArg) {
  console.error("用法:node scripts/dynv6-setup.mjs <zone> <token> [A记录IP]");
  console.error('例:node scripts/dynv6-setup.mjs shuangchuang.dynv6.net "abc123" 172.66.44.104');
  process.exit(1);
}
const RECORD_IP = ipArg || "76.76.21.21";
const api = "https://dynv6.com/api/v2";
const headers = {
  authorization: `Bearer ${tokenArg}`,
  "content-type": "application/json",
};
const label = zoneArg.replace(/\.dynv6\.net$/i, "");

async function main() {
  // 1. 列出 zones,找同名 zone
  const listRes = await fetch(`${api}/zones`, { headers });
  if (!listRes.ok) {
    console.error(`列出 zones 失败(HTTP ${listRes.status}):Token 可能不对。`);
    console.error(await listRes.text());
    process.exit(1);
  }
  const zones = await listRes.json();
  let zone = zones.find(
    (z) => z.name === zoneArg || z.name === label || z.name === `${label}.dynv6.net`,
  );

  // 2. 不存在则创建(free 账号的 zone 都在 *.dynv6.net 下)
  if (!zone) {
    const createRes = await fetch(`${api}/zones`, {
      method: "POST",
      headers,
      body: JSON.stringify({ name: zoneArg, ipv4: RECORD_IP }),
    });
    if (!createRes.ok) {
      console.error(`创建 zone 失败(HTTP ${createRes.status})。`);
      console.error(await createRes.text());
      console.error(
        `提示:也可以到 dynv6.com 网页上手动创建 ${label}.dynv6.net,然后重跑本脚本。`,
      );
      process.exit(1);
    }
    zone = await createRes.json();
    console.log(`已创建 zone:${zone.name}`);
  } else {
    console.log(`找到已有 zone:${zone.name}`);
  }

  // 3. 设置 A 记录(按数字 id,字段名 ipv4address)
  const patchRes = await fetch(`${api}/zones/${zone.id}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ ipv4address: RECORD_IP }),
  });
  if (!patchRes.ok) {
    console.error(`设置 A 记录失败(HTTP ${patchRes.status})。`);
    console.error(await patchRes.text());
    process.exit(1);
  }
  console.log(`A 记录已设置:${zone.name} → ${RECORD_IP}`);
  console.log(`解析生效通常几十秒;之后访问 https://${zone.name} 即可。`);
}

main().catch((err) => {
  console.error("出错:", err.message);
  process.exit(1);
});
