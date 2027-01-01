/* 從網站地圖點進來的頁面，左下角顯示「回網站地圖」鍵（App 模式沒有瀏覽器返回鍵）。
   sitemap.html 點連結時設 sessionStorage rb_from_sm；回到地圖時清除。 */
(function(){
  var from; try{from=sessionStorage.getItem("rb_from_sm")}catch(e){}
  if(!from) return;
  var base=(document.currentScript&&document.currentScript.src)||"";
  var href=base?base.replace(/backbtn\.js.*$/,"sitemap.html"):"sitemap.html";
  function add(){
    if(document.getElementById("smBack")) return;
    var a=document.createElement("a");
    a.id="smBack"; a.href=href; a.textContent="🌳 回網站地圖";
    a.setAttribute("style","position:fixed;left:14px;bottom:18px;z-index:60;background:#2f7f6c;color:#fff;text-decoration:none;"+
      "font:600 13px 'IBM Plex Sans','Noto Sans TC',system-ui,sans-serif;padding:8px 13px;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.25)");
    document.body.appendChild(a);
  }
  if(document.body) add(); else document.addEventListener("DOMContentLoaded",add);
})();
