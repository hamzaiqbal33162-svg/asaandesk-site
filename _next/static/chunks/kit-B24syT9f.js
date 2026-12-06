import{o as e}from"./rolldown-runtime-C5USp2td.js";import{i as t,r as n}from"./framework-BLNFSw2C.js";import{t as r}from"./workspace-i18n-DKt5c8Uo.js";var i=e(t(),1),a=e=>e.replace(/\s*\n\s*/g,``),o=a(`
.n3-page{--n-green:#3b6e12;--n-deep:#2c5409;--n-soft:#eef5e4;--n-paper:#f4f9ee;--n-line:#d5ddcb;--n-ink:#1f2a17;--n-mute:#56644a;--n-pale:#cde5ae;--n-red:#a32a1f;--n-shadow:0 1px 2px rgba(31,42,23,.06),0 6px 18px rgba(31,42,23,.07)}
.n3-page .crumbs{margin-bottom:10px;flex-wrap:wrap}
.n3-page .ilp-heading{margin-bottom:0}
.n3-page .ilp-heading .ad-icon{display:none}
.n3-page .ilp-heading .eyebrow{display:none}
.n3-page .tool-heading h1{font-size:34px;margin:0 0 6px;color:var(--n-ink)}
.n3-page .tool-heading>p{margin-top:0;margin-bottom:0;max-width:760px;line-height:1.55;color:#4a5840}
.n3-page .tool-badges{margin:12px 0 16px}
.n3-page .tool-badges span{font-size:12px;color:#4a5840}
.n3{color:var(--n-ink);font-size:15px;line-height:1.5}
.n3 *,.n3-guide *{box-sizing:border-box}
.n3 [hidden]{display:none!important}
.n3-card{background:#fff;border:1px solid var(--n-line);border-radius:18px;box-shadow:var(--n-shadow);padding:20px;margin:0 0 16px;min-width:0}
.n3-card h2{font-size:18px;line-height:1.3;letter-spacing:-.01em;margin:0 0 12px;color:var(--n-ink)}
.n3-card h2 small{font-weight:500;font-size:13px;color:var(--n-mute);margin-inline-start:6px}
.n3-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.n3-hint{font-size:13.5px;color:var(--n-mute);margin:0}
.n3-hint a,.n3 .n3-link{color:var(--n-green);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.n3-i{width:18px;height:18px;flex:none}
.n3-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:8px 14px;border:1px solid var(--n-line);border-radius:12px;background:#fff;color:var(--n-ink);font-family:inherit;font-weight:600;font-size:14px;line-height:1.2;cursor:pointer;text-decoration:none;transition:background-color .18s,border-color .18s,transform .18s}
.n3-btn:hover:not(:disabled){background:var(--n-soft);border-color:#8db86a}
.n3-btn:active:not(:disabled){transform:scale(.97)}
.n3-btn:disabled{opacity:.45;cursor:default}
.n3-btn.n3-main{background:var(--n-green);border-color:var(--n-deep);color:#fff}
.n3-btn.n3-main:hover:not(:disabled){background:var(--n-deep)}
.n3-btn.n3-warn{background:#fff6f4;border-color:#e2b4ad;color:var(--n-red)}
.n3-btn.n3-small{min-height:44px;padding:6px 11px;font-size:13px}
.n3-btn.n3-sq{width:44px;padding:0}
.n3-btn[aria-pressed=true].on{background:var(--n-pale);border-color:#8db86a}
.n3-seg{display:inline-flex;flex-wrap:wrap;border:1px solid var(--n-line);border-radius:12px;overflow:hidden;background:#fff}
.n3-seg button{min-height:44px;padding:6px 13px;border:0;background:none;color:var(--n-ink);font-family:inherit;font-weight:600;font-size:13.5px;line-height:1.2;cursor:pointer}
.n3-seg button+button{border-inline-start:1px solid var(--n-line)}
.n3-seg button[aria-pressed=true]{background:var(--n-green);color:#fff}
.n3-tabs{display:flex;gap:4px;padding:4px;background:var(--n-soft);border-radius:14px;margin-bottom:12px}
.n3-tabs button{flex:1;min-height:44px;border:0;border-radius:10px;background:none;color:var(--n-ink);font-family:inherit;font-weight:600;font-size:14px;line-height:1.2;cursor:pointer;transition:background-color .18s}
.n3-tabs button[aria-selected=true]{background:#fff;color:var(--n-deep);box-shadow:0 1px 3px rgba(31,42,23,.14)}
.n3-input,.n3 select.n3-input{min-height:44px;padding:7px 10px;border:1px solid #b9c6ab;border-radius:10px;background:#fff;color:var(--n-ink);font-family:inherit;font-weight:500;font-size:14px;line-height:1.3;max-width:100%}
.n3-check{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;cursor:pointer;min-height:44px}
.n3-check input{width:20px;height:20px;accent-color:var(--n-green);margin:0}
.n3-copy{display:inline-grid;place-items:center;width:44px;height:44px;border:0;border-radius:9px;background:none;color:var(--n-mute);cursor:pointer;transition:background-color .15s,color .15s}
.n3-copy:hover:not(:disabled){background:var(--n-soft);color:var(--n-deep)}
.n3-copy.done{color:#fff;background:var(--n-green)}
.n3-copy:disabled{opacity:.3;cursor:default}
.n3 :is(button,input,select,textarea,a,summary,canvas,[tabindex]):focus-visible{outline:3px solid #6da83a;outline-offset:2px}
.n3-keys{margin:0 0 16px;font-size:14px}
.n3-keys summary{display:inline-flex;align-items:center;gap:8px;min-height:44px;cursor:pointer;font-weight:600;color:var(--n-deep);list-style:none}
.n3-keys summary::-webkit-details-marker{display:none}
.n3-keys dl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:6px 22px;margin:6px 0 0}
.n3-keys dl>div{display:flex;gap:10px;align-items:baseline;justify-content:space-between;border-bottom:1px dashed var(--n-line);padding:4px 0}
.n3-keys dt{white-space:nowrap}
.n3-keys dd{margin:0;text-align:end;color:var(--n-mute)}
.n3 kbd{display:inline-block;padding:1px 7px;border:1px solid #b9c6ab;border-bottom-width:2px;border-radius:6px;background:var(--n-paper);font-family:inherit;font-weight:600;font-size:12px;line-height:1.5}
.n3-toasts{position:fixed;inset-inline:0;bottom:22px;z-index:400;display:flex;justify-content:center;pointer-events:none;padding:0 16px}
.n3-toast{max-width:520px;padding:11px 18px;border-radius:12px;background:var(--n-ink,#1f2a17);color:#fff;font-size:14px;font-weight:500;box-shadow:0 8px 24px rgba(31,42,23,.22);overflow-wrap:anywhere}
.n3-toast.bad{background:#7c2219}
.n3-guide{--n-green:#3b6e12;--n-deep:#2c5409;--n-soft:#eef5e4;--n-line:#d5ddcb;--n-ink:#1f2a17;--n-mute:#4a5840;display:grid;grid-template-columns:220px minmax(0,1fr);gap:34px;margin:34px 0 10px;color:var(--n-ink)}
.n3-toc{position:sticky;top:130px;align-self:start;font-size:14px;max-height:calc(100vh - 150px);overflow:auto}
.n3-toc b{display:block;margin-bottom:8px}
.n3-toc ul{list-style:none;margin:0;padding:0;border-inline-start:2px solid var(--n-line)}
.n3-toc a{display:block;padding:5px 12px;color:var(--n-mute);text-decoration:none;line-height:1.4}
.n3-toc a:hover{color:var(--n-deep);background:var(--n-soft)}
.n3-article{min-width:0;max-width:820px}
.n3-article section{margin:0 0 34px;scroll-margin-top:130px}
.n3-article h2{font-size:24px;line-height:1.25;letter-spacing:-.02em;margin:0 0 12px}
.n3-article h3{font-size:17px;margin:20px 0 6px}
.n3-article p,.n3-article li,.n3-article dd{font-size:16px;line-height:1.75;color:#34412a;margin:0 0 12px}
.n3-article :is(ol,ul){margin:0 0 14px;padding-inline-start:24px}
.n3-article li{margin-bottom:7px}
.n3-article a{color:var(--n-green);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.n3-article code{background:var(--n-soft);border-radius:5px;padding:1px 5px;font-size:.92em;overflow-wrap:anywhere}
.n3-article .n3-tablebox{overflow-x:auto;margin:0 0 16px;border:1px solid var(--n-line);border-radius:12px}
.n3-article table{border-collapse:collapse;width:100%;font-size:14.5px;background:#fff}
.n3-article :is(th,td){padding:9px 12px;text-align:start;vertical-align:top;border-bottom:1px solid var(--n-line);line-height:1.5;color:#34412a}
.n3-article thead th{background:var(--n-soft);color:var(--n-ink)}
.n3-article tbody tr:last-child>*{border-bottom:0}
.n3-article .n3-eg{background:var(--n-soft);border-inline-start:4px solid #8db86a;border-radius:10px;padding:12px 16px}
.n3-article .n3-eg p:last-child{margin:0}
.n3-article details{border:1px solid var(--n-line);border-radius:12px;background:#fff;margin-bottom:8px}
.n3-article summary{padding:13px 16px;font-weight:600;cursor:pointer;line-height:1.45}
.n3-article details p{padding:0 16px 4px}
@media(max-width:900px){.n3-guide{grid-template-columns:minmax(0,1fr);gap:18px}.n3-toc{position:static;max-height:none;border:1px solid var(--n-line);border-radius:12px;padding:14px}.n3-toc ul{columns:2;column-gap:18px}}
@media(max-width:700px){.n3-page .tool-heading h1{font-size:26px}.n3-card{padding:14px;border-radius:15px}.n3-article h2{font-size:21px}.n3-article p,.n3-article li{font-size:15.5px}.n3-page .tool-badges{margin:8px 0 12px}}
@media(max-width:460px){.n3-toc ul{columns:1}}
@media(prefers-reduced-motion:no-preference){.n3-toast{animation:n3-in .22s cubic-bezier(.2,.8,.2,1)}}
@keyframes n3-in{from{transform:translateY(10px);opacity:0}}
@media(prefers-reduced-motion:reduce){.n3 *{transition:none!important;animation:none!important}}
`),s=n(),c=e=>{try{return localStorage.getItem(e)}catch{return null}},l=(e,t)=>{try{return t===null?localStorage.removeItem(e):localStorage.setItem(e,t),!0}catch{return!1}},u=`ad-nt3c-mute`,d=null,f=!1,p={tick:[[900,0,.03,`triangle`,.05]],copy:[[660,0,.07,`sine`,.09],[990,.06,.1,`sine`,.08]],ok:[[784,0,.1,`sine`,.14],[1175,.09,.2,`sine`,.14]],warn:[[330,0,.16,`triangle`,.14],[262,.15,.24,`triangle`,.14]],key:[[180,0,.025,`square`,.022],[2100,0,.012,`triangle`,.018]],bell:[[1568,0,.3,`sine`,.07]],pop:[[520,0,.05,`sine`,.08]]};function m(e){if(!f)try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return;d||=new t,d.state===`suspended`&&d.resume();for(let[t,n,r,i,a]of p[e]){let e=d.createOscillator(),o=d.createGain(),s=d.currentTime+n;e.type=i,e.frequency.value=t,o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(a,s+.006),o.gain.exponentialRampToValueAtTime(1e-4,s+r),e.connect(o).connect(d.destination),e.start(s),e.stop(s+r+.02)}}catch{}}function h(){let e=r(),[t,n]=(0,i.useState)(!1);(0,i.useEffect)(()=>{f=c(u)===`1`,n(f)},[]);let a=e(t?`Sound off`:`Sound on`);return(0,s.jsxs)(`button`,{type:`button`,className:`n3-btn n3-small`,"aria-pressed":!t,title:e(t?`Turn the sounds on`:`Turn the sounds off`),onClick:()=>{f=!t,n(!t),l(u,t?null:`1`),t&&m(`copy`)},children:[(0,s.jsx)(w,{name:t?`mute`:`sound`}),(0,s.jsx)(`span`,{children:a})]})}function g(){let[e,t]=(0,i.useState)(null),n=(0,i.useRef)(0),r=(0,i.useRef)(0),a=(0,i.useCallback)((e,i=!1)=>{window.clearTimeout(n.current),t({text:e,bad:i,n:++r.current}),n.current=window.setTimeout(()=>t(null),i?6e3:2600)},[]);return(0,i.useEffect)(()=>()=>window.clearTimeout(n.current),[]),[a,(0,s.jsx)(`div`,{className:`n3-toasts`,role:`status`,"aria-live":`polite`,children:e&&(0,s.jsx)(`div`,{className:`n3-toast`+(e.bad?` bad`:``),children:e.text},e.n)},`toast`)]}async function _(e){try{return await navigator.clipboard.writeText(e),!0}catch{}let t=document.activeElement,n=document.createElement(`textarea`);n.value=e,n.setAttribute(`readonly`,``),n.style.cssText=`position:fixed;top:0;left:0;opacity:0`,document.body.appendChild(n),n.select();let r=!1;try{r=document.execCommand(`copy`)}catch{}return n.remove(),t?.focus({preventScroll:!0}),r}function v(e,t,n=`text/plain`){let r=URL.createObjectURL(typeof t==`string`?new Blob([t],{type:n+`;charset=utf-8`}):t),i=document.createElement(`a`);i.href=r,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),4e3)}var y=e=>new Promise(t=>e.toBlob(t,`image/png`));async function b(e,t,n){let r=await y(e);if(!r)return`failed`;let i=new File([r],t,{type:`image/png`});if(navigator.canShare?.({files:[i]})&&matchMedia(`(pointer:coarse)`).matches)try{return await navigator.share({files:[i],text:n}),`shared`}catch(e){if(e.name===`AbortError`)return`cancelled`}return v(t,r),`saved`}async function x(e){if(navigator.share)try{return await navigator.share(e),`shared`}catch(e){if(e.name===`AbortError`)return`cancelled`}return await _(e.url||e.text||``)?`copied`:`failed`}function S(e,t,n,r){let i=[];for(let a of t.split(`
`)){let t=``;for(let r of a.split(/(?<=\s)/)){if(e.measureText(t+r).width<=n){t+=r;continue}t&&=(i.push(t),``);for(let a of r)e.measureText(t+a).width>n&&(i.push(t),t=``),t+=a}if(i.push(t),i.length>r)break}return i.length>r&&(i.length=r,i[r-1]=i[r-1].trimEnd()+` …`),i}var C={sound:`M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11`,mute:`M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5`,copy:`M9 9h10v11H9zM15 6V4H5v11h2`,save:`M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14`,plus:`M12 5v14M5 12h14`,check:`M5 12.5l4.5 4.5L19 7`,close:`M6 6l12 12M18 6L6 18`,drop:`M14.5 4.5l5 5M13 6l5 5-8.5 8.5-4.5 1 1-4.5zM11 8l5 5`,undo:`M9 6L4.5 10.5 9 15M5 10.5h9a5 5 0 0 1 0 10h-3`,redo:`M15 6l4.5 4.5L15 15M19 10.5h-9a5 5 0 0 0 0 10h3`,dice:`M5 5h14v14H5zM9 9v.01M15 9v.01M12 12v.01M9 15v.01M15 15v.01`,share:`M12 4v11M8 7.5L12 3.5l4 4M6 11H5v9h14v-9h-1`,link:`M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1`,image:`M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9.5v.01`,camera:`M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 10a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z`,screen:`M3.5 5h17v11h-17zM9 20h6M12 16v4`,torch:`M8 3.5h8v4l-2 3v10h-4v-10l-2-3zM12 13v2`,flip:`M5 9a7 7 0 0 1 12-3l2 2M19 4v4h-4M19 15a7 7 0 0 1-12 3l-2-2M5 20v-4h4`,stop:`M6.5 6.5h11v11h-11z`,trash:`M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13M10 11v5M14 11v5`,search:`M10.5 4.5a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM15 15l5 5`,pin:`M9 4h6l-1 6 3 3H7l3-3zM12 13v7`,up:`M12 19V6M6.5 11.5L12 6l5.5 5.5`,down:`M12 5v13M6.5 12.5L12 18l5.5-5.5`,full:`M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5`,print:`M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z`,open:`M4 19V5h6l2 2.5h8V19z`,clock:`M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 8v4.5l3 2`,eye:`M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z`,list:`M9 6h11M9 12h11M9 18h11M4.5 6v.01M4.5 12v.01M4.5 18v.01`,more:`M5 12v.01M12 12v.01M19 12v.01`,shield:`M12 3.5l7 2.5v5.5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2.2 2.2L15 10`,alert:`M12 4l9 15.5H3zM12 10v4M12 16.5v.01`,keyboard:`M3.5 7h17v10h-17zM7 10.5v.01M10.5 10.5v.01M14 10.5v.01M17 10.5v.01M8 14h8`,paper:`M6 3.5h8l4 4v13H6zM14 3.5v4h4`};function w({name:e}){return(0,s.jsx)(`svg`,{className:`n3-i`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,s.jsx)(`path`,{d:C[e]||``,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})})}var T=({id:e,css:t})=>(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{href:`nt3c-base`,precedence:`nt3c`,children:o}),(0,s.jsx)(`style`,{href:`nt3c-`+e,precedence:`nt3c`,children:t})]});function E({list:e}){let t=r();return(0,s.jsxs)(`details`,{className:`n3-keys`,children:[(0,s.jsxs)(`summary`,{children:[(0,s.jsx)(w,{name:`keyboard`}),t(`Keyboard shortcuts`)]}),(0,s.jsx)(`dl`,{children:e.map(([e,n])=>(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`dt`,{children:e.split(` / `).map((e,n)=>(0,s.jsxs)(`span`,{children:[n>0&&t(` or `),(0,s.jsx)(`kbd`,{children:t(e)})]},e))}),(0,s.jsx)(`dd`,{children:t(n)})]},e))})]})}var D=e=>{let t=e.target;return!!t&&(t.tagName===`INPUT`&&!/^(range|checkbox|radio|button|file)$/.test(t.type)||/^(TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable)};export{_ as a,v as c,l as d,D as f,a as h,T as i,b as l,S as m,E as n,c as o,g as p,h as r,m as s,w as t,x as u};