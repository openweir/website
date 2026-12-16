import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// Starlight leaves sidebar links to non-docs pages as written; send Chinese readers to the Chinese download page.
export const onRequest = defineRouteMiddleware(({ locals }) => {
  const route = locals.starlightRoute;
  if (route.locale !== 'zh-CN') return;
  const walk = (items: typeof route.sidebar) => {
    for (const item of items) {
      if (item.type === 'link' && item.href === '/download/') item.href = '/zh-CN/download/';
      else if (item.type === 'group') walk(item.entries);
    }
  };
  walk(route.sidebar);
});
