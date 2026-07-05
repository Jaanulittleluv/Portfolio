
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/Portfolio/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/Portfolio"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 29865, hash: '00b2b3246c9e5defcd11a9bc7f988e95dd0c89bf964f9330ab208a5b845b8a14', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 30028, hash: '1114f2582199fc661d163cc74b265b9cdd6bff4845edb751e37585b8d9c3ed2c', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 168068, hash: '228363018b2cba61bd62d38b177caaa40e419e0dc4d9f22ffd92404713239a72', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-GVFAF53N.css': {size: 13285, hash: 'tXPgHVRR0e0', text: () => import('./assets-chunks/styles-GVFAF53N_css.mjs').then(m => m.default)}
  },
};
