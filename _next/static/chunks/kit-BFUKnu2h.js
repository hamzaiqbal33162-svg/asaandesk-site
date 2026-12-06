import{o as e}from"./rolldown-runtime-C5USp2td.js";import{i as t,r as n}from"./framework-DGW0pQoC.js";import{t as r}from"./workspace-i18n-q6duT8io.js";var i=e(t(),1),a=`
.nt-app{padding:clamp(14px,3vw,24px);display:flex;flex-direction:column;gap:18px;color:#1f2a17;min-width:0}
.nt-app h2.nt-h{font-size:17px;line-height:1.35;margin:0;display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline}
.nt-h small{font-size:12.5px;color:#56644a;font-weight:500}
.nt-bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center}
.nt-badge{font-size:12.5px;color:#2c5409;background:#eef5e4;border:1px solid #d5ddcb;border-radius:999px;padding:5px 12px;line-height:1.4}
.nt-sound{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 12px;border-radius:999px;border:1px solid #cfd9c3;background:#fff;color:#2c5409;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.nt-sound[aria-pressed=false]{color:#56644a}
.nt-grid{display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}
.nt-wide{display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}
@media(min-width:900px){.nt-grid{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)}.nt-user .nt-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.45fr)}.nt-wide{grid-template-columns:repeat(2,minmax(0,1fr))}}
.nt-stage,.nt-card,.nt-editor{border:1px solid #d5ddcb;border-radius:18px;background:#fbfdf8;padding:16px;display:flex;flex-direction:column;gap:10px;position:relative;min-width:0}
.nt-card,.nt-editor{background:#fff}
.nt-panel{border:1px solid #d5ddcb;border-radius:18px;background:#fff;padding:14px 16px;display:flex;flex-direction:column;gap:14px;min-width:0;margin:0}
.nt-panel>legend{font-weight:700;font-size:15px;padding:0 6px}
.nt-panel:disabled{opacity:.7}
.nt-field{display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:600;color:#1f2a17;position:relative;min-width:0;border:0;padding:0;margin:0}
.nt-field>legend,.nt-label{font-size:13.5px;font-weight:600;padding:0;margin:0 0 6px;display:flex;align-items:center}
.nt-field select,.nt-field input[type=text],.nt-field input[type=number],.nt-alert-row input[type=number]{min-height:44px;border:1px solid #cfd9c3;border-radius:10px;padding:8px 12px;font:inherit;font-size:16px;font-weight:400;background:#fff;color:#1f2a17;max-width:100%;box-sizing:border-box}
.nt-field input[type=range]{accent-color:#3b6e12;width:100%;min-height:32px}
.nt-small{font-size:12px;color:#56644a;font-weight:400;line-height:1.5}
.nt-seg-row,.nt-chips{display:flex;flex-wrap:wrap;gap:6px}
.nt-seg-row label,.nt-chips label{position:relative;display:inline-flex;align-items:center;min-height:38px;padding:6px 13px;border:1px solid #cfd9c3;border-radius:999px;font-weight:600;font-size:13px;cursor:pointer;background:#fff;color:#1f2a17;transition:background .15s,border-color .15s}
.nt-seg-row label.on,.nt-chips label.on{background:#eef5e4;border-color:#3b6e12;color:#2c5409}
.nt-seg-row input,.nt-chips input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.nt-seg-row label:has(input:focus-visible),.nt-chips label:has(input:focus-visible){outline:3px solid rgba(59,110,18,.45);outline-offset:2px}
.nt-seg-row label:has(input:disabled){opacity:.4;cursor:not-allowed}
.nt-check{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;position:relative;flex-wrap:wrap;cursor:pointer}
.nt-check input,.nt-alert-row input[type=checkbox]{width:18px;height:18px;accent-color:#3b6e12;margin:0}
.nt-info{display:inline-flex}
.nt-info>button{width:22px;height:22px;border-radius:50%;border:1px solid #b9c8a8;background:#fff;color:#2c5409;font-size:12px;font-weight:700;line-height:1;cursor:help;padding:0;margin-inline-start:6px;flex-shrink:0}
.nt-tip{display:none;position:absolute;inset-inline:0;top:100%;margin-top:4px;z-index:20;background:#1f2a17;color:#fff;font-size:12.5px;font-weight:400;line-height:1.55;padding:8px 11px;border-radius:10px;box-shadow:0 6px 18px rgba(31,42,23,.18);text-align:start}
.nt-info:hover>.nt-tip,.nt-info:focus-within>.nt-tip,.nt-info[data-open]>.nt-tip{display:block}
.nt-btn{min-height:44px;padding:9px 16px;border-radius:12px;border:1px solid #cfd9c3;background:#fff;color:#1f2a17;font:inherit;font-weight:600;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .15s,border-color .15s,transform .15s;text-decoration:none}
.nt-btn:hover:not(:disabled){border-color:#8db86a;background:#f4f9ee}
.nt-btn:active:not(:disabled){transform:scale(.98)}
.nt-btn:disabled{opacity:.5;cursor:default}
.nt-btn small{font-weight:500;font-size:12px;opacity:.85}
.nt-primary{background:#3b6e12;border-color:#3b6e12;color:#fff}
.nt-primary:hover:not(:disabled){background:#2c5409;border-color:#2c5409;color:#fff}
.nt-quiet{background:transparent}
.nt-danger{color:#a1261b}
.nt-btn.sure,.nt-icon.sure{background:#a1261b;border-color:#a1261b;color:#fff}
.nt-icon{min-width:40px;min-height:40px;border-radius:10px;border:1px solid #dfe6d5;background:#fff;cursor:pointer;font-size:16px;color:#1f2a17;display:inline-grid;place-items:center;padding:0 6px;flex-shrink:0}
.nt-icon:hover{background:#f4f9ee;border-color:#b9c8a8}
.nt-status{font-size:13.5px;color:#56644a;min-height:1.5em;margin:0;line-height:1.5}
.nt-error{color:#8c1d18;background:#fdecea;border-radius:10px;padding:10px 12px;font-size:13.5px;margin:0;line-height:1.5}
.nt-note{background:#fff6e5;color:#5d4a1e;border:1px solid #f1d9a8;border-radius:10px;padding:9px 12px;font-size:13px;margin:0;line-height:1.55}
.nt-note:empty{display:none}
.nt-warn{color:#8c1d18}
.nt-sub{font-size:13px;color:#56644a;margin:0;line-height:1.55}
.nt-sub a{color:#2c5409;font-weight:600}
.nt-privacy{font-size:13px;color:#2c3a22;background:#f4f9ee;border-radius:12px;padding:10px 14px;margin:0;line-height:1.6}
.nt-keys{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:#56644a}
.nt-app kbd{display:inline-block;min-width:24px;padding:1px 7px;border:1px solid #cfd9c3;border-bottom-width:2px;border-radius:6px;background:#fff;font:600 12px/1.6 system-ui,sans-serif;color:#1f2a17;text-align:center}
.nt-controls,.nt-actions,.nt-downloads{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.nt-actions{align-items:flex-end}
.nt-inline{flex-direction:row;align-items:center;gap:8px}
.nt-step{display:inline-flex;gap:6px;align-items:center;flex-wrap:wrap;font-weight:400}
.nt-step input{width:96px}
.nt-list{list-style:none;margin:0;padding:0;border:1px solid #e6eddc;border-radius:14px;block-size:236px;overflow:auto;background:#fff}
.nt-list li{display:flex;align-items:center;gap:6px;padding:5px 8px;border-bottom:1px solid #eef3e6;min-width:0}
.nt-list li.on{background:#f4f9ee}
.nt-list .nt-empty{color:#56644a;font-size:13.5px;padding:18px 14px;justify-content:center;text-align:center;border:0;line-height:1.5}
/* voice recorder */
.nt-live{width:100%;height:110px;display:block;border-radius:12px;background:#fff;border:1px solid #e6eddc;box-sizing:border-box}
.nt-count{position:absolute;inset:0;display:grid;place-items:center;font-size:96px;font-weight:800;color:#3b6e12;background:rgba(251,253,248,.88);border-radius:18px;z-index:2;animation:nt-pop .9s ease}
.nt-timer{font-size:clamp(36px,8vw,52px);font-weight:750;line-height:1.05;font-variant-numeric:tabular-nums;display:flex;align-items:center}
.nt-dot{width:14px;height:14px;border-radius:50%;background:#c9d3bd;display:inline-block;margin-inline-end:12px;flex-shrink:0}
.nt-dot.rec{background:#c62828;animation:nt-blink 1.2s ease-in-out infinite}
.nt-dot.paused{background:#c27c00}
.nt-meter{height:10px;border-radius:999px;background:#e6eddc;overflow:hidden}
.nt-meter i{display:block;height:100%;width:100%;transform-origin:left center;background:#3b6e12;transition:transform .08s linear}
[dir=rtl] .nt-meter i,[dir=rtl] .nt-scale-bar i{transform-origin:right center}
.nt-meter i.hot{background:#b3261e}
.nt-hintline{font-size:13px;color:#56644a;margin:0;min-height:1.5em}
.nt-rec-btn{width:76px;height:76px;border-radius:50%;border:3px solid #d5ddcb;background:#fff;display:grid;place-items:center;cursor:pointer;transition:transform .2s,border-color .2s;padding:0}
.nt-rec-btn:hover{transform:scale(1.04);border-color:#e3a39c}
.nt-rec-btn span{width:36px;height:36px;border-radius:50%;background:#c62828;transition:border-radius .25s,transform .25s}
.nt-rec-btn.on span{border-radius:7px;transform:scale(.78)}
.nt-editor{animation:nt-in .35s ease both}
.nt-editor-head{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:flex-end}
.nt-name{flex:1 1 220px}
.nt-meta{font-size:13px;color:#56644a;padding-bottom:12px}
.nt-wave{width:100%;height:120px;display:block;border-radius:12px;background:#fbfdf8;border:1px solid #e6eddc;touch-action:none;cursor:pointer;box-sizing:border-box}
.nt-play{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.nt-time{font-variant-numeric:tabular-nums;color:#56644a;font-size:14px}
.nt-trim{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
.nt-library{display:flex;flex-direction:column;gap:8px}
.nt-row{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;text-align:start;background:none;border:0;padding:6px;cursor:pointer;font:inherit;color:inherit;border-radius:8px;gap:2px}
.nt-row b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.nt-row span{font-size:12.5px;color:#56644a}
.nt-foot{display:flex;flex-direction:column;gap:10px}
/* decibel meter */
.nt-db-stage{transition:border-color .3s,background .3s}
.nt-db-stage.z-care{border-color:#e9c9a3}
.nt-db-stage.z-risk{border-color:#e3a39c}
.nt-db-stage.alarm{background:#fdf3f1}
.nt-big{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap}
.nt-big output{font-size:clamp(60px,15vw,100px);font-weight:800;line-height:.95;font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:#1f2a17;min-width:4.2ch}
.z-care .nt-big output{color:#7a4b00}
.z-risk .nt-big output{color:#a1261b}
.nt-unit{font-size:22px;font-weight:750;color:#3b6e12;display:flex;flex-direction:column;padding-bottom:8px;line-height:1.1}
.nt-unit small{font-size:12.5px;color:#56644a;font-weight:600}
.nt-desc{margin:0;font-size:15px;color:#2c5409;min-height:3em;line-height:1.5}
.nt-scale{position:relative}
.nt-scale-bar{position:relative;height:16px;border-radius:999px;background:#e6eddc;overflow:hidden}
.nt-scale-bar i{position:absolute;inset:0;transform-origin:left center;background:#3b6e12;transition:transform .1s linear}
.z-care .nt-scale-bar i{background:#b7791f}
.z-risk .nt-scale-bar i{background:#b3261e}
.nt-scale-bar b{position:absolute;top:0;bottom:0;width:3px;margin-inline-start:-1px;background:#1f2a17;transition:inset-inline-start .3s}
.nt-scale-ticks{position:relative;height:16px;font-size:11px;color:#56644a;margin-top:4px}
.nt-scale-ticks span{position:absolute;transform:translateX(-50%)}
[dir=rtl] .nt-scale-ticks span{transform:translateX(50%)}
.nt-alarm{margin:0;font-weight:700;color:#8c1d18;min-height:1.5em}
.nt-alarm:not(:empty){animation:nt-blink 1.4s ease-in-out infinite}
.nt-stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin:0}
.nt-stats div{background:#f4f9ee;border-radius:12px;padding:8px 10px;min-width:0}
.nt-stats dt{font-size:12px;color:#56644a;font-weight:600}
.nt-stats dd{margin:0;font-size:20px;font-weight:750;font-variant-numeric:tabular-nums}
@media(max-width:560px){.nt-stats{grid-template-columns:repeat(3,minmax(0,1fr))}}
.nt-go{min-width:120px;font-size:16px;min-height:50px}
.nt-go.on{background:#fff;color:#a1261b;border-color:#e3a39c}
.nt-alert-row{flex-direction:row;align-items:center;flex-wrap:wrap;gap:8px;font-weight:600}
.nt-alert-row input[type=number]{width:84px}
.nt-graph{width:100%;height:180px;display:block}
.nt-bands{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px;height:150px;align-items:end}
.nt-band{display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;min-width:0}
.nt-band i{flex:1;width:100%;max-width:26px;background:#8db86a;border-radius:6px 6px 2px 2px;transform-origin:bottom center;transition:transform .12s linear;display:block}
.nt-band span{font-size:10.5px;color:#56644a}
.nt-cal{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}
.nt-logbar{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;justify-content:space-between}
.nt-tablewrap{overflow:auto;border:1px solid #e6eddc;border-radius:12px;block-size:240px}
.nt-table{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
.nt-table th,.nt-table td{padding:7px 10px;text-align:end;border-bottom:1px solid #eef3e6;white-space:nowrap}
.nt-table th:first-child,.nt-table td:first-child{text-align:start}
.nt-table th{background:#f4f9ee;position:sticky;top:0;font-weight:700;color:#2c3a22}
.nt-table abbr{text-decoration:none}
.nt-table .nt-empty{white-space:normal;text-align:center;color:#56644a;padding:18px}
.nt-sessions li{flex-wrap:wrap;gap:4px 14px;font-size:13px;padding:9px 12px}
.nt-sessions li span:first-child{font-weight:600;color:#1f2a17}
/* username generator */
.nt-styles .nt-chips label{min-height:40px}
.nt-len .nt-step input{width:76px}
.nt-results{min-width:0;display:flex;flex-direction:column;gap:10px}
.nt-results-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.nt-names{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
.nt-names>li{border:1px solid #e6eddc;border-radius:12px;background:#fff;animation:nt-in .3s ease both;min-width:0}
.nt-names>li.open{grid-column:1/-1;border-color:#8db86a}
.nt-name-row{display:flex;align-items:center;gap:4px;padding:4px;padding-inline-start:12px}
.nt-uname{flex:1;min-width:0;font-weight:700;font-size:15.5px;overflow-wrap:anywhere;line-height:1.3}
.nt-fit{font-size:11.5px;color:#2c5409;background:#eef5e4;border-radius:999px;padding:2px 8px;font-weight:700;white-space:nowrap}
.nt-star.on{color:#8a5a00;border-color:#e9c9a3;background:#fff8e8}
.nt-more{padding:2px 12px 12px;display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.nt-fits{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:3px 14px;font-size:12.5px;line-height:1.45;width:100%}
.nt-fits .yes b{color:#2c5409}
.nt-fits .no{color:#56644a}
.nt-fits .no b{color:#a1261b}
.nt-vars{display:flex;flex-wrap:wrap;gap:6px}
.nt-chip{min-height:36px;padding:4px 12px;border:1px solid #cfd9c3;border-radius:999px;background:#fff;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;color:#1f2a17}
.nt-chip:hover{background:#f4f9ee}
.nt-go kbd{margin-inline-start:8px;background:transparent;color:#fff;border-color:rgba(255,255,255,.6)}
.nt-favs .nt-uname{font-size:14.5px;padding-inline-start:6px}
@keyframes nt-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes nt-blink{50%{opacity:.35}}
@keyframes nt-pop{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.nt-app,.nt-app *{animation:none!important;transition:none!important}}
`,o=n();function s(e,t){try{let n=window.localStorage.getItem(e);return n==null?t:JSON.parse(n)}catch{return t}}function c(e,t){try{return window.localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}var l={start:[[660,80,`sine`],[880,110,`sine`]],stop:[[880,80,`sine`],[560,130,`sine`]],pop:[[620,60,`triangle`]],ding:[[1320,160,`triangle`]],chime:[[784,90,`sine`],[1175,160,`sine`]],alert:[[1e3,90,`square`],[1e3,90,`square`]],tick:[[1500,25,`sine`]]},u=null;function d(e,t=.09){try{let n=window.AudioContext||window.webkitAudioContext;if(!n)return Promise.resolve();u||=new n,u.state===`suspended`&&u.resume();let r=u,i=r.currentTime+.01,a=0;for(let[n,o,s]of l[e]){let c=r.createOscillator(),l=r.createGain(),u=o/1e3;c.type=s,c.frequency.setValueAtTime(n,i),e===`pop`&&c.frequency.exponentialRampToValueAtTime(n*.6,i+u),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(s===`square`?t*.35:t,i+.008),l.gain.exponentialRampToValueAtTime(1e-4,i+u),c.connect(l).connect(r.destination),c.start(i),c.stop(i+u+.02),i+=u+.03,a+=o+30}return new Promise(e=>setTimeout(e,a+20))}catch{return Promise.resolve()}}var f=`asaandesk-tool-sound`;function p(){let[e,t]=(0,i.useState)(!1);(0,i.useEffect)(()=>{t(s(f,`on`)===`off`)},[]);let n=(0,i.useCallback)(()=>t(e=>(c(f,e?`on`:`off`),!e)),[]),r=(0,i.useRef)(e);return r.current=e,{muted:e,toggle:n,play:(0,i.useCallback)(e=>r.current?Promise.resolve():d(e),[])}}function m({muted:e,toggle:t}){let n=r();return(0,o.jsxs)(`button`,{type:`button`,className:`nt-sound`,"aria-pressed":!e,onClick:t,title:n(`Sound effects (M)`),children:[(0,o.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,"aria-hidden":`true`,children:[(0,o.jsx)(`path`,{d:`M4 9h4l5-4v14l-5-4H4z`,fill:`currentColor`}),e?(0,o.jsx)(`path`,{d:`M16 9l5 6M21 9l-5 6`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`}):(0,o.jsx)(`path`,{d:`M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12`,stroke:`currentColor`,strokeWidth:`2`,fill:`none`,strokeLinecap:`round`})]}),(0,o.jsx)(`span`,{children:n(e?`Sound off`:`Sound on`)})]})}function h({label:e,children:t}){let n=r(),[a,s]=(0,i.useState)(!1),c=(0,i.useId)();return(0,o.jsxs)(`span`,{className:`nt-info`,"data-open":a||void 0,children:[(0,o.jsx)(`button`,{type:`button`,"aria-label":n(`About {label}`,{label:n(e)}),"aria-describedby":c,"aria-expanded":a,onClick:()=>s(e=>!e),onBlur:()=>s(!1),children:`?`}),(0,o.jsx)(`span`,{role:`tooltip`,id:c,className:`nt-tip`,children:typeof t==`string`?n(t):t})]})}function g({label:e,value:t,options:n,onChange:a,info:s,disabled:c}){let l=r(),u=(0,i.useId)();return(0,o.jsxs)(`fieldset`,{className:`nt-field nt-seg`,children:[(0,o.jsxs)(`legend`,{children:[l(e),s&&(0,o.jsx)(h,{label:e,children:s})]}),(0,o.jsx)(`div`,{className:`nt-seg-row`,children:n.map(([e,n])=>(0,o.jsxs)(`label`,{className:e===t?`on`:void 0,children:[(0,o.jsx)(`input`,{type:`radio`,name:u,value:e,checked:e===t,disabled:c?.(e),onChange:()=>a(e)}),l(n)]},e))})]})}function _({k:e,children:t}){let n=r();return(0,o.jsxs)(`li`,{children:[(0,o.jsx)(`kbd`,{children:e}),` `,typeof t==`string`?n(t):t]})}function v(e){let t=e.target;return e.ctrlKey||e.metaKey||e.altKey?!0:!!t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable)}function y(){return(0,o.jsx)(`style`,{href:`asaandesk-nt1c`,precedence:`medium`,children:a})}function b(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),4e3)}async function x(e,t,n,r=``){try{let i=new File([e],t,{type:e.type}),a=navigator;if(a.share&&a.canShare?.({files:[i]}))return await a.share({files:[i],title:n,text:r}),`shared`}catch(e){if(e?.name===`AbortError`)return`cancelled`}return b(e,t),`downloaded`}var S=(e,t=E)=>new Promise((n,r)=>e.toBlob(e=>e?n(e):r(Error(t(`No picture`))),`image/png`));function C(e,t,n){let r=document.createElement(`canvas`);r.width=1200,r.height=630;let i=r.getContext(`2d`);i.fillStyle=`#f4f9ee`,i.fillRect(0,0,1200,630),i.fillStyle=`#ffffff`,w(i,40,40,1120,550,28),i.fill(),i.strokeStyle=`#d5ddcb`,i.lineWidth=2,w(i,40,40,1120,550,28),i.stroke(),i.fillStyle=`#3b6e12`,i.font=`600 30px system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,i.textBaseline=`alphabetic`,i.fillText(e,88,108),n(i,{x:88,y:140,w:1024,h:380}),i.fillStyle=`#56644a`,i.font=`500 22px system-ui, -apple-system, Segoe UI, Roboto, sans-serif`,i.fillText(t,88,556),i.fillStyle=`#2c5409`,i.font=`700 24px system-ui, -apple-system, Segoe UI, Roboto, sans-serif`;let a=`asaandesk.com`;return i.fillText(a,1112-i.measureText(a).width,556),r}function w(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function T(e){(0,i.useEffect)(()=>{if(!e)return;let t=navigator;if(!t.wakeLock)return;let n=null,r=!1,i=()=>{document.visibilityState===`visible`&&t.wakeLock.request(`screen`).then(e=>{r?e.release():n=e}).catch(()=>{})};return i(),document.addEventListener(`visibilitychange`,i),()=>{r=!0,document.removeEventListener(`visibilitychange`,i),n?.release().catch(()=>{})}},[e])}var E=e=>e;async function D(e=E){try{return(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind===`audioinput`).map((t,n)=>({id:t.deviceId,label:t.label||(t.deviceId===`default`?e(`Default microphone`):e(`Microphone {number}`,{number:n+1}))}))}catch{return[]}}function O(e,t=E){let n=e?.name||``;return n===`NotAllowedError`||n===`SecurityError`?t(`The microphone is blocked for this site. Allow it in the address bar (the lock or camera icon), then press the button again.`):n===`NotFoundError`||n===`OverconstrainedError`?t(`No microphone was found. Plug one in or pick another one in the Microphone list.`):n===`NotReadableError`||n===`AbortError`?t(`The microphone is busy in another app (a call or recorder). Close it and try again.`):typeof navigator<`u`&&!navigator.mediaDevices?.getUserMedia?t(`This browser cannot use a microphone here. Use a current Chrome, Edge, Firefox or Safari over https.`):t(`The microphone could not start: {name}`,{name:n||String(e)})}export{T as _,m as a,C as c,s as d,c as f,p as g,x as h,y as i,v as l,w as m,_ as n,S as o,O as p,g as r,b as s,h as t,D as u};