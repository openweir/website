// Replaces Chinese text in a rendered board with English, using the product's own catalogs.
(async () => {
  const kind = document.currentScript?.dataset.map || 'client';
  const maps = await (await fetch('/maps.json')).json();
  const extra = await (await fetch('/extra.json')).json();
  const M = Object.assign({}, maps[kind], extra.all, extra[kind] || {});
  const rules = (extra.rules || []).map(([re, to]) => [new RegExp(re, 'g'), to]);
  const han = /[㐀-鿿]/;
  const missing = new Set();
  function tr(t) {
    const s = t.trim(); if (!s || !han.test(s)) return t;
    if (M[s]) return t.replace(s, M[s]);
    let out = s;
    for (const [re, to] of rules) out = out.replace(re, to);
    if (M[out]) out = M[out];
    else out = out.split(/(\s*[·・→]\s*)/).map((p) => M[p] ?? p).join('');
    if (han.test(out)) missing.add(s);
    return t.replace(s, out);
  }
  function pass() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) { const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
    document.querySelectorAll('[placeholder],[aria-label],[title]').forEach((el) => {
      for (const a of ['placeholder', 'aria-label', 'title']) { const v = el.getAttribute(a); if (v && han.test(v)) el.setAttribute(a, tr(v)); }
    });
    document.documentElement.lang = 'en-US';
  }
  for (let i = 0; i < 12; i++) { await new Promise((r) => setTimeout(r, 500)); pass(); }
  const pre = document.createElement('pre'); pre.id = 'missing'; pre.style.display = 'none';
  pre.textContent = JSON.stringify([...missing]); document.body.appendChild(pre);
})();
