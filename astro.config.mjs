// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
  site: 'https://openweir.org',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'OpenWeir',
      logo: { src: './src/assets/openweir.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en-US' },
        'zh-CN': { label: '简体中文', lang: 'zh-CN' },
      },
      customCss: ['./src/styles/docs.css'],
      routeMiddleware: './src/routeData.ts',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/openweir' }],
      sidebar: [
        {
          label: 'App guide',
          translations: { 'zh-CN': '应用指南' },
          items: [{ autogenerate: { directory: 'guide' } }],
        },
        {
          label: 'Operator docs',
          translations: { 'zh-CN': '运维文档' },
          items: [{ autogenerate: { directory: 'operate' } }],
        },
        {
          label: 'Legal & support',
          translations: { 'zh-CN': '法律与支持' },
          items: [
            { slug: 'support', label: 'Support', translations: { 'zh-CN': '支持' } },
            { slug: 'privacy', label: 'Privacy policy', translations: { 'zh-CN': '隐私政策' } },
            { slug: 'terms', label: 'Terms of use', translations: { 'zh-CN': '使用条款' } },
            // The download page is a product page; src/routeData.ts points the Chinese sidebar at /zh-CN/download/.
            { link: '/download/', label: 'Download', translations: { 'zh-CN': '下载' } },
          ],
        },
      ],
      head: [{ tag: 'meta', attrs: { name: 'theme-color', content: '#365ff5' } }],
      plugins: [starlightLinksValidator({ errorOnLocalLinks: false, exclude: ['/', '/zh-CN/', '/download/', '/download/#*', '/zh-CN/download/', '/zh-CN/download/#*', '/products/**', '/zh-CN/products/**', '/pricing/', '/zh-CN/pricing/'] })],
      lastUpdated: false,
      pagination: true,
    }),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', 'zh-CN': 'zh-CN' } },
    }),
  ],
});
