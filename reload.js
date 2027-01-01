/* 頁面先開備份（sw.js），背景抓到新版時在下方提示；重新整理時先丟掉這一頁的備份 */
window.hardReload=async()=>{try{const u=new URL(location.href);u.search="";u.hash="";for(const k of await caches.keys())if(k.startsWith("radboard-"))await(await caches.open(k)).delete(u.href)}catch(e){}location.reload()};
navigator.serviceWorker?.addEventListener("message",e=>{const u=new URL(location.href);u.search="";u.hash="";if(e.data?.upd!==u.href||document.getElementById("upd"))return;const b=document.createElement("button");b.type="button";b.id="upd";b.textContent="這一頁有新版，點此更新";b.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(20px + env(safe-area-inset-bottom));z-index:41;border:0;border-radius:99px;background:#1b2a47;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:11px 18px;white-space:nowrap;box-shadow:0 3px 12px #0006;cursor:pointer";b.onclick=()=>{b.textContent="更新中…";hardReload()};document.body.append(b)});
navigator.serviceWorker?.startMessages?.();navigator.serviceWorker?.controller?.postMessage({ask:location.origin+location.pathname});
(()=>{const app=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;let fr=false;try{fr=self!==top}catch(e){fr=true}
if(!app||fr||document.getElementById("pwaReload"))return;
const b=document.createElement("button");b.type="button";b.id="appRl";b.title="重新整理";b.setAttribute("aria-label","重新整理");
b.style.cssText="position:fixed;left:calc(14px + env(safe-area-inset-left));bottom:calc(16px + env(safe-area-inset-bottom));z-index:40;width:46px;height:46px;border:0;border-radius:50%;background:#1b2a47;color:#fff;display:grid;place-items:center;box-shadow:0 3px 10px #0005;cursor:pointer;padding:0";
b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/></svg>';
b.onclick=()=>{b.style.opacity=".5";hardReload()};document.body.append(b);
const s=document.createElement("style");s.textContent="@media print{#appRl{display:none!important}}";document.head.append(s);
let away=0;document.addEventListener("visibilitychange",()=>{if(document.hidden)away=Date.now();else if(away&&Date.now()-away>18e5)hardReload()})})();
