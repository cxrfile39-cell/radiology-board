// 讓網站可「安裝」成 App：先上網抓最新內容，離線時才用上次的備份。
const CACHE = "radboard-v2";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;   // 只處理本站檔案，外部（PubMed、統計）不經手
  e.respondWith(
    fetch(req, {cache: "no-cache"}).then(res => {   // 每次都向伺服器確認有沒有新版，避免 App 卡在舊畫面
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || Response.error()))
  );
});
