// Cloudflare Pages 反代:把所有请求转发到 Vercel 源站
// 大陆访客 → Cloudflare 边缘 → CF 内网 → shuangchuang-web.vercel.app
const ORIGIN = "https://shuangchuang-web.vercel.app";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = ORIGIN + url.pathname + url.search;

    const req = new Request(target, request);
    req.headers.set("x-forwarded-host", url.hostname);
    req.headers.set("x-forwarded-proto", "https");

    let res = await fetch(req);

    // 把源站返回的 Location 重定向改写回本域名,避免跳去 vercel.app
    const loc = res.headers.get("location");
    if (loc && loc.startsWith(ORIGIN)) {
      const headers = new Headers(res.headers);
      headers.set("location", loc.replace(ORIGIN, url.origin));
      res = new Response(res.body, { status: res.status, headers });
    }
    return res;
  },
};
