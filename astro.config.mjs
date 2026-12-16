// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站点域名为规划中的 huanzaolab.com（尚未注册/部署）。
// 正式部署前如更换域名，改这里一处即可，sitemap 与 RSS 会随之更新。
export default defineConfig({
  site: 'https://huanzaolab.com',
  integrations: [sitemap()],
});
