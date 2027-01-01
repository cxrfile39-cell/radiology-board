/* 手機斷行：數字＋單位、日期、短的「中文（英文）」不拆開。內容重畫後會自動再處理 */
(()=>{const U="(?:個月|分鐘|小時|(?:mm|cm|mg|kg|mL|mmol|HU|ms|Hz|min|T|h|s|m|g|months?|weeks?|days?|years?|hours?|nodes?)(?![A-Za-z])|[%％週天日年月次劑歲條筆題分秒點場章人顆級])",
RX=new RegExp("（剩 ?\\d+ ?天）|\\d{4}-\\d{2}-\\d{2}|\\d{1,2}/\\d{1,2}[–-]\\d{1,2}(?:/\\d{1,2})?|[<>＜＞≤≥~]{0,2} ?\\d+(?:[.,]\\d+)*(?:[–-]\\d+(?:[.,]\\d+)*)?[ \\u00a0]?"+U+"|\\d+(?:\\.\\d+)?[–-]\\d+(?:\\.\\d+)?%?|(?<![\\u4e00-\\u9fff])[\\u4e00-\\u9fff]{1,6}（[A-Za-z][A-Za-z0-9 /*-]{0,15}[）；]","g"),
SK="script,style,svg,option,select,pre,textarea,input,.rep,.nw,canvas";
const run=root=>{if(root.nodeType!==1||root.closest(SK))return;const w=document.createTreeWalker(root,4),a=[];while(w.nextNode())a.push(w.currentNode);
for(const n of a){const t=n.data;if(t.length<4||!/\d|（/.test(t)||n.parentElement.closest(SK)||/flex|grid/.test(getComputedStyle(n.parentElement).display))continue;RX.lastIndex=0;let m,i=0,f=null;while(m=RX.exec(t)){f??=document.createDocumentFragment();f.append(t.slice(i,m.index));const s=document.createElement("span");s.className="nw";s.textContent=m[0];f.append(s);i=m.index+m[0].length}
if(f){f.append(t.slice(i));n.replaceWith(f)}}};
const st=document.createElement("style");st.textContent=".nw{white-space:nowrap}h1,h2,h3{text-wrap:balance}";document.head.append(st);
const go=()=>{const o=new MutationObserver(ms=>{const s=new Set;for(const m of ms)for(const n of m.addedNodes){const e=n.nodeType===1?n:n.parentElement;if(e&&e.isConnected&&!e.classList.contains("nw"))s.add(e)}if(!s.size)return;o.disconnect();s.forEach(e=>e.isConnected&&run(e));o.observe(document.body,{childList:true,subtree:true})});
const big=[...document.querySelectorAll("section.ch,.sec")].filter(e=>!e.querySelector(".sec"));   /* 長頁面：捲到附近才處理 */
if(big.length>6){const io=new IntersectionObserver(es=>{const v=es.filter(e=>e.isIntersecting);if(!v.length)return;o.disconnect();v.forEach(e=>{io.unobserve(e.target);run(e.target)});o.observe(document.body,{childList:true,subtree:true})},{rootMargin:"500px 0px"});big.forEach(e=>io.observe(e));document.querySelectorAll("h1,h2,.top p,.about,.mb").forEach(run)}else run(document.body);
o.observe(document.body,{childList:true,subtree:true})};
document.readyState==="loading"?addEventListener("DOMContentLoaded",go):go()})();
