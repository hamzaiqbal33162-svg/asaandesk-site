import{o as e}from"./rolldown-runtime-C5USp2td.js";import{i as t,r as n}from"./framework-DGW0pQoC.js";import{t as r}from"./index-DS-gPN7P.js";import{r as i,t as a}from"./i18n-config-ydip5GHY.js";import{i as o,useT as s}from"./site-nav-EB7WbhLT.js";import{a as c,n as l,r as u,t as d}from"./handoff-CVT0jVBO.js";import{t as f}from"./dir-view-2ezVLrCH.js";var p=e(t(),1),m=(e=>e.replace(/\/\*[\s\S]*?\*\//g,``).replace(/\s+/g,` `).replace(/\s*([{};,>])\s*/g,`$1`).trim())(`.site.site.home-orbit{--accent:#3b6e12;--accent-dark:#2c5409;--accent-2:#4e8a1a;--accent-3:#8db86a;--soft:#eef5e4;--ink:#1f2a17;--muted:#56644a;
  --line:#d5ddcb;--paper:#f4f9ee;--accent-rgb:78,138,26;--grad:linear-gradient(#3b6e12,#3b6e12);
  --sh-sm:0 1px 2px rgba(31,42,23,.06),0 2px 6px rgba(31,42,23,.05);--sh-md:0 1px 3px rgba(31,42,23,.07),0 6px 16px rgba(31,42,23,.07);--sh-glow:0 1px 3px rgba(31,42,23,.14);
  --cur:#4e8a1a;--o-band:#eef5e4;--o-card:#fff;--o-line:#d5ddcb;--o-fg:#1f2a17;--o-muted:#56644a;--o-green:#4e8a1a;--o-text-green:#3b6e12;
  overflow-x:clip;background:#f4f9ee;color:var(--ink)}

/* ---------- top bars ---------- */
.home-orbit .site-head{background:rgba(244,249,238,.97);border-bottom-color:var(--o-line)}
.home-orbit .site-head .brand{color:var(--o-fg)}
.home-orbit .site-head .brand b{color:var(--o-text-green)}
@media(min-width:1080px){
  .home-orbit .site-head>.site-nav{border-top-color:var(--o-line)}
  .home-orbit .nav-trigger,.home-orbit .nav-list>li>a{position:relative;color:var(--o-fg)}
  .home-orbit .nav-trigger:hover,.home-orbit .nav-list>li>a:hover{background:var(--soft);color:var(--accent-dark)}
}
@media(max-width:1079px){.home-orbit .site-head{background:#f4f9ee}}

/* ---------- the band: hero + ring ---------- */
.home-orbit main#content{padding-top:0!important;margin-top:0!important}
/* the band paints at once: the site's 0.55 s fade-in of each home section (theme.css main#content>*) on a large area
   was most of the screen changing after the first paint (Lighthouse desktop Speed Index +30 ms in runs 6-9) */
.home-orbit main#content>.orbit-band{animation:none}
.home-orbit .orbit-band{position:relative;margin:0 calc(50% - 50vw) 34px;padding:clamp(26px,4vw,46px) calc(50vw - 50%) 30px;
  background:var(--o-band);border-bottom:1px solid var(--o-line);color:var(--o-fg)}
/* GB-26 (13 Dec 2026, true cause verified by Grok in headless Chrome at 375px): the hero overflowed ~33px because
   section.welcome is display:grid and its mobile single-column template is 1fr (= minmax(auto,1fr)); the track could
   not shrink below the min-content of .welcome-copy, which the .ad-tags/.orbit-drop tag row (a nowrap, scrollable row)
   blows up to ~441px. So the whole hero column was sized to the tag row, not the viewport (masked only by
   .site{overflow-x:clip}). Fix: let the mobile track shrink to 0 and let the copy column shrink below its min-content,
   so the scrollable tag row stays inside its own box. Mobile only (<=950px, where interface.css sets the single column);
   the desktop two-column template (1.3fr 1fr) is untouched. (The earlier --sbw/scrollbar-width theory was wrong.) */
@media(max-width:950px){
  .home-orbit .welcome{grid-template-columns:minmax(0,1fr)}
  .home-orbit .welcome-copy{min-width:0;max-width:100%}
}
/* GB-26: the three hero quick-link chips (English homepage only). Plain crawlable <a>; wrap so they never overflow. */
.home-orbit .hero-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 2px}
.home-orbit .hero-chips a{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border:1px solid var(--o-line);border-radius:999px;background:var(--o-card);color:var(--o-text-green);font-size:13px;font-weight:600;text-decoration:none;line-height:1.2}
.home-orbit .hero-chips a:hover{border-color:var(--o-green);background:var(--soft)}
.home-orbit .hero-chips a .chip-dot{width:7px;height:7px;border-radius:999px;background:var(--o-green);flex:none}
.home-orbit .orbit-band .welcome{position:relative}
.home-orbit .orbit-band .welcome h1{color:var(--o-fg)}
.home-orbit .orbit-band .welcome h1 em{background:none;-webkit-text-fill-color:currentColor;color:var(--o-text-green)}
.home-orbit .orbit-band .welcome p,.home-orbit .orbit-band .hero-actions>span,.home-orbit .orbit-band .quick-links,.home-orbit .orbit-band .quick-links a{color:var(--o-muted)}
/* the hero card: flat, no gradients; the result tile in the soft green */
.home-orbit .orbit-band .hero-board{background:#fff}
.home-orbit .orbit-band .file-demo>div:first-child{background:#fff4e6}
.home-orbit .orbit-band .file-demo>div:last-child{background:var(--soft);border-color:#cde5ae}

/* drop box: hands files to the file drop further down; a plain dashed green border */
.home-orbit .orbit-drop{display:block;width:100%;max-width:520px;margin:22px 0 0;padding:14px 17px;border:2px dashed #8db86a;border-radius:14px;
  background:var(--o-card);box-shadow:var(--sh-sm);color:var(--o-fg);font:inherit;font-size:15px;font-weight:600;text-align:left;cursor:pointer}
.home-orbit .orbit-drop small{display:block;margin-top:3px;font-size:13px;font-weight:400;color:var(--o-muted)}
.home-orbit .orbit-arrow{display:inline-block;margin-right:8px;color:var(--o-text-green)}
.home-orbit .orbit-count{margin:12px 0 0!important;font-size:13px;line-height:1.5;font-weight:500;letter-spacing:.02em;color:var(--o-muted)!important}
.home-orbit .orbit-count b{display:inline-block;text-align:right;color:var(--o-text-green);font-weight:700;font-variant-numeric:tabular-nums}

/* hero search box (owner, 10 Dec 2026): above the fold, drives the tool grid at #tools below */
.home-orbit .hero-actions{flex-wrap:wrap;gap:10px 14px}
.home-orbit .hero-search{display:flex;align-items:center;gap:8px;width:100%;max-width:520px;padding:5px 5px 5px 14px;background:#fff;border:1px solid var(--o-line);border-radius:14px;box-shadow:var(--sh-sm)}
.home-orbit .hero-search-icon{color:var(--o-text-green);font-size:17px}
.home-orbit .hero-search input{flex:1;min-width:0;border:0;background:none;font:inherit;font-size:15px;color:var(--o-fg);outline:none;padding:9px 0}
.home-orbit .hero-search button{flex:none;white-space:nowrap}
/* real popular tools in the hero card, replacing the decorative JPG→PNG demo */
.home-orbit .hero-tools .hero-tools-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}
.home-orbit .hero-tools .hero-tools-grid a{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:10px 12px;border:1px solid var(--o-line);border-radius:10px;background:var(--o-card);color:var(--o-fg);font-size:13.5px;font-weight:600;text-decoration:none}
.home-orbit .hero-tools .hero-tools-grid a:hover{border-color:#8db86a;background:var(--soft)}
.home-orbit .hero-tools .hero-tools-grid a strong{font-weight:600}
.home-orbit .hero-tools .hero-tools-grid a>span{color:var(--o-text-green)}
@media(max-width:480px){.home-orbit .hero-tools .hero-tools-grid{grid-template-columns:1fr}}
/* mobile: shorter H1 + tighter intro so the search, chips and first tools fit the first screen */
@media(max-width:640px){.home-orbit .orbit-band .welcome h1{font-size:clamp(22px,6.2vw,29px);line-height:1.18;margin-bottom:8px}.home-orbit .orbit-band .welcome-copy>p{font-size:14px;margin:6px 0 10px}}

/* ---------- ring stage (the panels come with RING_CSS) ---------- */
.home-orbit .orbit{position:relative;margin-top:18px}
.home-orbit .orbit-stage{position:relative;height:430px;perspective:1600px;overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;border-radius:16px}
.home-orbit .orbit-stage:focus-visible{outline:2px solid var(--o-green);outline-offset:-2px}
.home-orbit .orbit-controls{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;margin-top:6px}
.home-orbit .orbit-dots{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
.home-orbit .orbit-controls button{min-height:34px;padding:7px 14px;border:1px solid var(--o-line);border-radius:999px;background:var(--o-card);color:var(--o-fg);
  font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.home-orbit .orbit-dots button[aria-current=true]{background:var(--o-text-green);border-color:var(--o-text-green);color:#fff}
.home-orbit .orbit-controls .orbit-toggle{background:#cde5ae;border-color:#8db86a;color:var(--o-fg)}
.home-orbit .orbit-hint{margin:10px 0 0!important;text-align:center;font-size:12.5px;color:var(--o-muted)!important}
@media(max-width:560px){.home-orbit .orbit-stage{height:400px}}

/* ---------- below the band (P4, 29 Nov 2026): the intro text and the category blocks (cards of the Featured .picks grid,
   4 columns, 2 on tablets and phones); links keep a 24 px tap height ---------- */
.home-orbit .home-intro{max-width:880px}
.home-orbit .home-intro h2{margin:0 0 8px;font-size:22px;letter-spacing:-.02em;color:var(--ink)}
.home-orbit .home-intro p{margin:0;font-size:15px;line-height:1.7;color:var(--muted)}
.home-orbit .home-cats{margin:0 0 44px}
.home-orbit .home-calcs{margin:0 0 36px}.home-orbit .home-calcs .section-heading p a{color:var(--accent);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.home-orbit .home-more{margin:16px 0 0}.home-orbit .home-more summary{cursor:pointer;padding:8px 0;font-weight:700;color:var(--o-text-green)}
.home-orbit .home-cats .section-heading p a{color:var(--accent);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.home-orbit .home-cats .picks{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:1100px){.home-orbit .home-cats .picks{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.home-orbit .home-intro p{font-size:14px}}

/* ---------- trust cards and category cards in the ring panels' dark green (owner, 29 Nov 2026 14:50) ----------
   #3b6e12 cards with a #2c5409 border (like .orbit-panel), bold white headings and white text and icons: white on
   #3b6e12 is 6.1:1, the trust cards' small text white 90% 5.3:1. Category links sit on the ring's light-white rows
   (white 10%, a white start border; white text on them 4.9:1) that turn full white with dark green text on hover
   (#2c5409 on white 8.8:1), slowly; the 'All ...' link is white (6.1:1), underlined on hover. Focus rings white.
   Logical properties (border-inline-start), so right-to-left pages mirror; the 'All ...' arrow turns round there. */
.site.home-orbit .trust-strip{gap:12px;border:0;border-radius:0;background:none;box-shadow:none;overflow:visible}
.site.home-orbit .trust-strip>span{border:1px solid #2c5409;border-radius:14px;background:var(--o-text-green);box-shadow:var(--sh-sm);color:#fff}
.home-orbit .trust-strip b{font-weight:700;color:#fff}
.home-orbit .trust-strip small{color:rgba(255,255,255,.9)}
.home-orbit .home-cats .picks>div{gap:6px;border:1px solid #2c5409;border-radius:14px;background:var(--o-text-green);box-shadow:var(--sh-md)}
.home-orbit .home-cats h3{margin:0 0 4px;font-size:16px;font-weight:800;color:#fff}
.home-orbit .home-cats .picks a{padding:5px 9px;border-radius:8px;border-inline-start:3px solid #fff;background:rgba(255,255,255,.1);
  font-size:14px;font-weight:600;line-height:1.35;color:#fff;text-decoration:none;overflow-wrap:anywhere;transition:background-color .4s ease,color .4s ease}
.home-orbit .home-cats .picks a:hover{background:#fff;color:#2c5409}
.home-orbit .home-cats .picks a:focus-visible{outline-color:rgba(255,255,255,.85)}
.home-orbit .home-cats .picks .cat-all{margin-top:auto;padding:8px 0 0;border:0;border-radius:0;background:none;font-weight:700;color:#fff}
.home-orbit .home-cats .picks .cat-all:hover{background:none;color:#fff;text-decoration:underline;text-underline-offset:3px}
.home-orbit .home-cats .cat-all span{display:inline-block;font-size:inherit;line-height:inherit;color:inherit}
[dir=rtl] .home-orbit .home-cats .cat-all span{transform:scaleX(-1)}
@media(max-width:560px){.home-orbit .home-cats .picks>div{padding:12px}.home-orbit .home-cats .picks a{padding:5px 7px;font-size:13.5px}}
/* Calm reveal, like the footer's (components/site-nav.tsx), never with reduced motion: components/smart-drop.tsx gives
   the cards that are still below the screen after loading .o-rise, and .o-in (with a small delay per card) as each one
   scrolls into view; opacity/transform only, the cards keep their place, so nothing shifts. The classes are not in the
   HTML, so these rules match nothing at first paint; they are here (not in RING_CSS) because the script runs as soon
   as the page is live. The slow hover motion of these cards is in RING_CSS. */
@media(prefers-reduced-motion:no-preference){
  @keyframes o-up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
  .home-orbit .o-rise:not(.o-in){opacity:0;transform:translateY(18px)}
  .home-orbit .o-rise.o-in{animation:o-up .7s var(--ease) backwards}
}`),h=[{key:`pdf`,title:`PDF tools`},{key:`image`,title:`Image`},{key:`media`,title:`Audio & Video`},{key:`text`,title:`Text & Data`},{key:`calc`,title:`Calculators`},{key:`design`,title:`Design`},{key:`ai`,title:`AI & Privacy`}],g=n(),_=e=>{let[t,n,...r]=e.split(`<b>{count}</b>`);return n===void 0||r.length?[``,` `+e.replace(/<\/?b>|\{count\}/g,``).trim()]:[t,n]};function v({tools:e,calcs:t}){let{t:n}=s(),r=[[e,n(`drop.hero.countTools`,`<b>{count}</b> tools`)],[t,n(`drop.hero.countCalcs`,`<b>{count}</b> calculators`)],[h.length,n(`drop.hero.countCategories`,`<b>{count}</b> categories`)]];return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(`button`,{type:`button`,className:`orbit-drop`,children:[(0,g.jsx)(`span`,{className:`orbit-arrow`,"aria-hidden":`true`,children:`⬆`}),n(`drop.hero.button`,`Drop any file here`),(0,g.jsx)(`small`,{children:n(`drop.hero.formats`,`PDF, Word, JPG, PNG, WebP, MP4, MP3…`)})]}),(0,g.jsx)(`p`,{className:`orbit-count`,children:r.map(([e,t],n)=>{let[r,i]=_(t);return(0,g.jsxs)(`span`,{children:[n>0&&` · `,r||null,(0,g.jsx)(`b`,{style:{minWidth:String(e).length+`ch`},children:e}),i||null]},n)})})]})}function y(e,t,n){switch(t){case`pdf`:return e(`drop.orbit.cat.pdf`,`PDF tools`);case`image`:return e(`drop.orbit.cat.image`,`Image`);case`media`:return e(`drop.orbit.cat.media`,`Audio & Video`);case`text`:return e(`drop.orbit.cat.text`,`Text & Data`);case`calc`:return e(`drop.orbit.cat.calc`,`Calculators`);case`design`:return e(`drop.orbit.cat.design`,`Design`);case`ai`:return e(`drop.orbit.cat.ai`,`AI & Privacy`);default:return n}}function b({panels:e}){let{t,lang:n}=s(),r=n===`en`?void 0:{stop:t(`drop.orbit.stop`,`Stop`),rotate:t(`drop.orbit.rotate`,`Rotate`),slide:t(`drop.orbit.panelRoleDescription`,`slide`),panels:e};return(0,g.jsxs)(`div`,{className:`orbit`,"data-i18n":r&&JSON.stringify(r),children:[(0,g.jsxs)(`div`,{className:`orbit-stage`,id:`orbit-stage`,role:`region`,"aria-roledescription":t(`drop.orbit.roleDescription`,`carousel`),"aria-label":t(`drop.orbit.ariaLabel`,`Tool categories`),tabIndex:0,children:[(0,g.jsx)(`div`,{className:`orbit-floor`,"aria-hidden":`true`}),(0,g.jsx)(`div`,{className:`orbit-ring`,id:`orbit-ring`})]}),(0,g.jsxs)(`div`,{className:`orbit-controls`,children:[(0,g.jsx)(`button`,{type:`button`,className:`orbit-toggle`,"aria-pressed":`false`,children:t(`drop.orbit.stop`,`Stop`)}),(0,g.jsx)(`div`,{className:`orbit-dots`,role:`group`,"aria-label":t(`drop.orbit.dotsAriaLabel`,`Go to a category`),children:h.map((e,n)=>(0,g.jsx)(`button`,{type:`button`,"data-i":n,"data-key":e.key,"aria-current":n===0?`true`:`false`,children:y(t,e.key,e.title)},e.key))})]}),(0,g.jsx)(`p`,{className:`orbit-hint`,children:t(`drop.orbit.hint`,`Drag the ring or use the arrow keys (← →) to turn it.`)})]})}var x=(e,t,n)=>{let r=e=>n===`en`?e.toFixed(1):new Intl.NumberFormat(a[n],{minimumFractionDigits:1,maximumFractionDigits:1}).format(e);return e<1048576?t(`drop.size.kb`,`{size} KB`,{size:r(e/1024)}):t(`drop.size.mb`,`{size} MB`,{size:r(e/1048576)})};function S(e,t,n,i){(0,p.useEffect)(()=>e?o(()=>[...document.querySelectorAll(`.trust-strip>span,.home-cats .picks>div`)],`o-rise`,`o-in`,5):void 0,[e]),(0,p.useEffect)(()=>{if(!e)return;let a=[],o=(e,t,n)=>{e&&(e.addEventListener(t,n),a.push(()=>e.removeEventListener(t,n)))},s=document.querySelector(`.orbit-drop`);o(s,`click`,()=>n()),o(s,`pointerenter`,()=>i()),o(s,`dragover`,e=>{e.preventDefault(),i(),s.classList.add(`over`)}),o(s,`dragleave`,()=>s.classList.remove(`over`)),o(s,`drop`,e=>{e.preventDefault(),s.classList.remove(`over`);let n=Array.from(e.dataTransfer?.files||[]);n.length&&t(n)});let c=null,l=!1,u=!1,d=null,f=0,p=0,m=!1,h=()=>{c||l||(l=!0,r(()=>import(`./orbit-live-BfieFQq8.js`).then(e=>{m||(c=e.startOrbit({stopped:u,goTo:d}),c&&a.push(c.stop))}),[]).catch(()=>{l=!1}))},g=document.querySelector(`.orbit`);g?.querySelectorAll(`.orbit-dots button`).forEach(e=>o(e,`click`,()=>{let t=Number(e.dataset.i);c?c.goTo(t):(d=t,h())})),o(g?.querySelector(`.orbit-toggle`),`click`,()=>{c?c.toggle():(u=!0,h())});let _=document.getElementById(`orbit-stage`);o(_,`pointerdown`,()=>h()),o(_,`keydown`,e=>{!c&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(d=e.key===`ArrowRight`?1:(g?.querySelectorAll(`.orbit-dots button`).length||1)-1,h())});let v=()=>{f=window.setTimeout(()=>{typeof requestIdleCallback==`function`?p=requestIdleCallback(h,{timeout:2e3}):h()},2500)};return document.readyState===`complete`?v():window.addEventListener(`load`,v,{once:!0}),()=>{m=!0,clearTimeout(f),p&&cancelIdleCallback(p),window.removeEventListener(`load`,v),a.forEach(e=>e())}},[e,t,n,i])}function C({orbit:e=!1}){let{t,lang:n}=s(),[r,a]=(0,p.useState)([]),o=(0,p.useCallback)(()=>{f(n).then(e=>{e.length&&a(e)})},[n]),[h,_]=(0,p.useState)([]),[v,y]=(0,p.useState)(``),b=(0,p.useCallback)(e=>{e.length&&o(),_(e),y(``)},[o]),[C,w]=(0,p.useState)(!1),T=(0,p.useRef)(null),E=(0,p.useRef)(null),D=h[0];S(e,(0,p.useCallback)(e=>{b(e)},[b]),(0,p.useCallback)(()=>T.current?.click(),[]),o);let O=h.length>1,k=D?r.filter(e=>d(e.accept,D)):[],A=O?[`merge-videos`,`merge-audio`,`jpg-to-pdf`,`png-to-pdf`,`heic-to-pdf`,`merge-pdf`,`image-compressor`,`compress-image-to-kb`,`image-resizer`,`image-to-webp`,`png-to-jpg`,`jpg-to-png`,`compress-pdf`,`pdf-to-jpg`,`pdf-to-png`]:D&&((D.type||``).toLowerCase()===`application/pdf`||/\.pdf$/i.test(D.name))?[`pdf-to-word`,`compress-pdf`,`merge-pdf`,`split-pdf`,`pdf-to-png`,`pdf-to-png-zip`,`pdf-to-jpg`]:null,j=A?[...k].sort((e,t)=>{let n=A.indexOf(e.slug),r=A.indexOf(t.slug);return n<0&&r<0?0:n<0?1:r<0?-1:n-r}):k;async function M(e){if(h.length>1&&(!c(e)||e.embed)){y(t(`picker.error.oneFile`,`This tool takes one file at a time.`));return}let r=h.find(t=>!d(e.accept,t));if(r){y(t(`picker.error.unsupportedType`,`"{name}" is not a supported file type for this tool.`,{name:r.name}));return}e.embed||await u(h),window.location.assign(i(n,`/tools/`+e.slug))}return(0,g.jsxs)(`section`,{ref:E,className:`smart-drop`+(e?` sd-orbit`:``)+(C?` dragging`:``),"aria-label":t(`drop.ariaLabel`,`Find a tool for your file`),onDragOver:e=>{e.preventDefault(),C||o(),w(!0)},onDragLeave:()=>w(!1),onDrop:e=>{e.preventDefault(),w(!1),b(Array.from(e.dataTransfer.files))},children:[e&&(0,g.jsx)(`style`,{href:`home-orbit`,precedence:`high`,children:m}),(0,g.jsx)(`input`,{ref:T,type:`file`,multiple:!0,hidden:!0,onChange:e=>{b(Array.from(e.target.files||[])),e.target.value=``}}),!e&&(0,g.jsxs)(`div`,{className:`smart-drop-main`,children:[(0,g.jsx)(`span`,{className:`smart-drop-icon`,"aria-hidden":`true`,children:`↥`}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`h2`,{children:t(`drop.h2`,`Drop any file here`)}),(0,g.jsx)(`p`,{children:t(`drop.p`,`Drop a file to see every tool that works with it. PDF, Word, JPG, PNG, WebP, MP4 and MP3 all work.`)})]}),(0,g.jsxs)(`button`,{type:`button`,className:`primary`,onClick:()=>{o(),T.current?.click()},children:[t(`picker.choose.files`,`Choose files`)+` `,(0,g.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]}),v&&(0,g.jsx)(`p`,{role:`alert`,children:v}),D&&(0,g.jsxs)(`div`,{className:`smart-drop-result`,role:`status`,children:[(0,g.jsxs)(`p`,{children:[(0,g.jsx)(`b`,{children:h.length>1?t(`drop.result.files`,`{count} files`,{count:String(h.length)}):D.name}),` · `,x(h.reduce((e,t)=>e+t.size,0),t,n)]}),j.length?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`p`,{className:`smart-drop-label`,children:O?t(`drop.result.labelMany`,`Tools for these files. Click one to run it on all of them — your files are already loaded. Many tools let you download the results together as a ZIP, or combine files into one — images or PDFs into one PDF, several clips into one video or audio file:`):t(`drop.result.label`,`Tools for this file. Click one and your file will already be loaded:`)}),(0,g.jsx)(`div`,{className:`smart-drop-tools`,children:j.map(e=>(0,g.jsxs)(`button`,{type:`button`,className:`tool-chip `+e.kind,onClick:()=>M(e),children:[e.name,(0,g.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]},e.slug))})]}):r.length>0&&(0,g.jsx)(`p`,{className:`smart-drop-label`,children:t(`drop.result.none`,`No tool for .{ext} files yet. Try a PDF, image, MP4 or MP3 file.`,{ext:l(D.name)||t(`drop.result.noneExtFallback`,`file`)})})]})]})}export{v as HeroDrop,b as OrbitStage,C as default};