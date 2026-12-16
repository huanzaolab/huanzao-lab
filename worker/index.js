// Cloudflare Worker：静态资源 + /api/votes 票数代理
// 浏览器直接调 giscus.app 接口会被 CORS 拦（只允许 giscus.app 自身域名），
// 所以由 Worker 在服务端转发，前端只请求同域名的 /api/votes?number=帖子编号
const REPO = 'huanzaolab/huanzao-lab';
const CATEGORY = 'Ideas';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/votes') {
      const number = url.searchParams.get('number');
      if (!number || !/^\d+$/.test(number)) {
        return Response.json({ error: 'missing number' }, { status: 400 });
      }
      const api =
        'https://giscus.app/api/discussions?repo=' + encodeURIComponent(REPO) +
        '&term=' + number + '&category=' + encodeURIComponent(CATEGORY) +
        '&strict=false&number=' + number;
      try {
        const res = await fetch(api, { headers: { accept: 'application/json' } });
        const data = await res.json();
        const count =
          data?.discussion?.reactions?.THUMBS_UP?.count ?? null;
        return Response.json(
          { number: Number(number), votes: count },
          { headers: { 'cache-control': 'public, max-age=60' } }
        );
      } catch (e) {
        return Response.json({ number: Number(number), votes: null }, { status: 502 });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
