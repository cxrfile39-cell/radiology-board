// 讓網站可「安裝」成 App。頁面：先開上次的備份，同時在背景更新；內容有變就通知頁面顯示「有新版」。資料檔：先上網抓，失敗才用備份。
const CACHE = "radboard-v10", PRE = ["./", "conferences.html", "conferences.json", "sitemap.html", "nowrap.js?v=1", "reload.js?v=1", "handbook/"];
const key = u => { const x = new URL(u, self.location); if (!/\.(js|css|png)$/.test(x.pathname)) x.search = ""; x.hash = ""; return x.href; };   // 資料與頁面去掉 ?，只存一份；程式檔保留 ?v=，改版就換新
const chg = new Map();   // 剛換新的頁面；頁面開好後會來問一次
const put = (k, res) => { const c = res.clone(); return caches.open(CACHE).then(x => x.put(k, c)).catch(() => {}); };
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(Promise.all(PRE.map(u => fetch(u, {cache: "no-cache"}).then(r => r.ok && put(key(u), r)).catch(() => {})))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("radboard-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;   // 外部（PubMed、統計）不經手
  const k = key(req.url), old = () => caches.open(CACHE).then(c => c.match(k));
  const page = req.mode === "navigate" || /\.html$/.test(url.pathname);
  const net = fetch(req.url, {cache: "no-cache", credentials: "same-origin"}).then(async r => {
    if (r.redirected && page) return Response.redirect(r.url, 302);   // 少了結尾斜線的網址
    if (!r.ok || r.redirected) return r;
    const was = page ? await old() : null, c = r.clone(), c2 = was && r.clone();
    await put(k, c);
    if (was) { const [x, y] = await Promise.all([was.text(), c2.text()]); if (x !== y) { chg.set(k, Date.now()); for (const w of await self.clients.matchAll()) if (key(w.url) === k) w.postMessage({upd: k}); } }
    return r; });
  e.waitUntil(net.catch(() => {}));
  const wait = page ? 0 : /\.(js|css|png|webmanifest)$/.test(url.pathname) ? 0 : 8000;
  e.respondWith((async () => {
    const o = url.pathname.endsWith("/abstracts.json") ? null : await old();
    if (!o) return net.catch(async () => (await old()) || Response.error());
    if (!wait) return o;
    return Promise.race([net.then(r => r.ok ? r : o).catch(() => o), new Promise(r => setTimeout(() => r(o), wait))]);
  })());
});
self.addEventListener("message", e => { const k = e.data?.ask; if (k && Date.now() - (chg.get(k) || 0) < 60000) { chg.delete(k); e.source?.postMessage({upd: k}); } });
