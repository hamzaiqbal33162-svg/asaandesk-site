import{r as e}from"./framework-DGW0pQoC.js";var t=`
.n2-page,.n2-guide{--g:#3b6e12;--gd:#2c5409;--soft:#eef5e4;--ln:#d5ddcb;--ln2:#b9c6aa;--ink2:#1f2a17;--mu:#56644a;--paper2:#fbfcf8;--red:#9a3b26;--amber:#7a5200}
.n2-page .crumbs{margin-bottom:8px}
.n2-page .n2-heading{margin-bottom:10px}
.n2-heading .ad-icon{margin-bottom:4px!important}
.n2-heading h1{font-size:clamp(26px,3.6vw,36px);margin:4px 0 6px}
.n2-heading>p{max-width:760px;margin-block:0}
.n2-heading .tool-badges{margin:8px 0 12px;justify-content:center;flex-wrap:wrap}
@media(max-width:700px){.n2-heading .tool-badges>span:nth-child(3){display:none}}
.n2-app{padding:clamp(12px,2.6vw,24px);border-color:var(--ln);display:flex;flex-direction:column;gap:14px;min-width:0;color:var(--ink2)}
.n2-app *{box-sizing:border-box}
.n2-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;margin:-1px;padding:0;border:0}
.n2-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;width:100%}
.n2-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:9px 16px;border-radius:12px;border:1px solid var(--ln2);background:#fff;color:var(--ink2);font-weight:600;font-size:14.5px;line-height:1.2;font-family:inherit;cursor:pointer;transition:background .15s,transform .12s;text-align:center;max-width:100%}
.n2-btn:hover{background:#f4f8ee}
.n2-btn:active{transform:translateY(1px)}
.n2-sm{min-height:40px;padding:7px 12px;font-size:13.5px;border-radius:10px}
.n2-app .n2-primary{background:var(--g);border-color:var(--g);color:#fff;box-shadow:0 8px 18px -10px rgba(44,84,9,.7)}
.n2-app .n2-primary:hover{background:var(--gd)}
.n2-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
.n2-btn kbd{font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;border:1px solid currentColor;border-radius:6px;padding:3px 5px;opacity:.75}
.n2-file{position:relative;overflow:hidden}
.n2-file input{position:absolute;inset:0;opacity:0;cursor:pointer;font-size:0;width:100%}
.n2-link{position:relative;display:inline-flex;align-items:center;border:0;background:none;padding:6px 4px;font-weight:600;font-size:13px;line-height:1.2;font-family:inherit;color:var(--g);text-decoration:underline;cursor:pointer;min-height:32px}
.n2-chip{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:6px 12px;border-radius:999px;border:1px solid var(--ln);background:#fff;color:var(--ink2);font-weight:600;font-size:13px;line-height:1;font-family:inherit;cursor:pointer}
.n2-mute[aria-checked=false]{color:var(--mu);background:#f3f4ef}
.n2-seg{display:flex;flex-wrap:wrap;gap:6px}
.n2-seg button{min-height:40px;min-width:44px;padding:7px 12px;border-radius:10px;border:1px solid var(--ln);background:#fff;color:var(--ink2);font-weight:600;font-size:13.5px;line-height:1.1;font-family:inherit;cursor:pointer}
.n2-seg button:hover{background:#f4f8ee}
.n2-seg button:disabled{opacity:.5;cursor:not-allowed}
.n2-seg button[aria-pressed=true]{background:var(--soft);border-color:var(--g);color:var(--gd);box-shadow:inset 0 0 0 1px var(--g)}
.n2-field{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:13.5px;line-height:1.4;font-family:inherit;color:var(--ink2);min-width:0}
.n2-field input[type=text],.n2-field input[type=number],.n2-field select,.n2-field textarea{min-height:44px;width:100%;max-width:100%;border:1px solid var(--ln2);border-radius:10px;padding:8px 12px;font-weight:500;font-size:16px;line-height:1.5;font-family:inherit;color:var(--ink2);background:#fff}
.n2-field input[type=range]{width:100%;accent-color:var(--g);min-height:32px;margin:0}
.n2-inline{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}
.n2-inline>.n2-field{flex:1 1 84px}
.n2-grow{flex:1 1 180px!important}
.n2-check{display:inline-flex;align-items:center;gap:4px;max-width:100%}
.n2-check label{display:inline-flex;gap:9px;align-items:center;font-weight:500;font-size:14px;line-height:1.4;font-family:inherit;color:var(--ink2);cursor:pointer;min-height:32px}
.n2-check input{width:20px;height:20px;margin:0;accent-color:var(--g);flex:none}
.n2-group{display:flex;flex-direction:column;gap:7px;font-size:13.5px}
.n2-tip{position:relative;display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;border:1px solid var(--mu);color:var(--mu);font:700 11px/1 Georgia,serif;cursor:help;vertical-align:middle;margin-inline-start:4px;text-transform:none;flex:none}
.n2-tip:hover::after,.n2-tip:focus::after{content:attr(aria-label);position:fixed;z-index:120;inset-inline:max(16px,calc(50% - 210px));bottom:20px;background:var(--ink2);color:#fff;font:500 13.5px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0;padding:10px 14px;border-radius:12px;box-shadow:0 12px 30px rgba(31,42,23,.3);text-align:start}
.n2-panels{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px;align-items:start}
.n2-panel{border:1px solid var(--ln);border-radius:16px;padding:16px;background:var(--paper2);display:flex;flex-direction:column;gap:12px;min-width:0}
.n2-panel-h{font-size:16px;line-height:1.3;margin:0;color:var(--ink2);letter-spacing:-.01em}
.n2-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr));gap:10px}
.n2-stat{border:1px solid var(--ln);border-radius:14px;padding:10px 12px;background:#fff;display:flex;flex-direction:column;gap:1px;min-width:0}
.n2-stat>span{font-weight:700;font-size:12px;line-height:1.4;font-family:inherit;color:var(--mu);overflow-wrap:anywhere}
.n2-stat b{font-weight:800;font-size:clamp(20px,3.4vw,27px);line-height:1.2;font-family:inherit;font-variant-numeric:tabular-nums;color:var(--ink2);overflow-wrap:anywhere}
.n2-stats-sm{grid-template-columns:repeat(auto-fit,minmax(min(100%,100px),1fr))}
.n2-stats-sm b{font-size:19px}
.n2-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.n2-note{font-size:13.5px;line-height:1.6;color:var(--mu);margin:0;overflow-wrap:anywhere}
.n2-msg{font-size:13.5px;line-height:1.5;color:var(--gd);margin:0;min-height:1.5em;overflow-wrap:anywhere}
.n2-share{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.n2-share .n2-msg{min-height:0}
.n2-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;max-height:300px;overflow:auto}
.n2-list li{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;border:1px solid var(--ln);border-radius:12px;background:#fff;padding:8px 10px;font-size:14px}
.n2-list li>span:first-child{display:flex;flex-direction:column;min-width:0;overflow-wrap:anywhere}
.n2-list small{color:var(--mu);font-size:12.5px}
.n2-scroll{overflow:auto;max-width:100%;border:1px solid var(--ln);border-radius:12px;background:#fff}
.n2-grid-table{width:100%;border-collapse:collapse;font-size:13.5px;background:#fff}
.n2-grid-table th,.n2-grid-table td{padding:6px 8px;text-align:start;border-top:1px solid #e6ebdf;vertical-align:middle}
.n2-grid-table thead th{border-top:0;background:#f4f7ee;font-size:12px;color:var(--mu);white-space:nowrap}
.n2-grid-table tbody th{font-weight:600;overflow-wrap:anywhere}
.n2-num{font-variant-numeric:tabular-nums;white-space:nowrap}
.n2-tabs{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--ln)}
.n2-tabs button{min-height:42px;padding:8px 12px;border:0;border-bottom:3px solid transparent;background:none;font-weight:600;font-size:13.5px;line-height:1.2;font-family:inherit;color:var(--mu);cursor:pointer}
.n2-tabs button[aria-selected=true]{color:var(--gd);border-bottom-color:var(--g)}
.n2-plain{border:0;margin:0;padding:0;min-width:0;display:flex;flex-direction:column;gap:12px}
.n2-plain legend{padding:0}
.n2-keys{display:flex;flex-wrap:wrap;gap:8px 16px;list-style:none;padding:0;margin:2px 0 0;font-size:13px;color:var(--mu)}
.n2-keys kbd{font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;background:#fff;border:1px solid var(--ln);border-bottom-width:2px;border-radius:6px;padding:3px 6px;color:var(--ink2)}
.n2-app :is(button,input,select,textarea,summary,.n2-tip):focus-visible,.n2-file:focus-within,.n2-guide :is(a,summary):focus-visible{outline:3px solid #6f93d8;outline-offset:2px}
html.n2-fake-full,html.n2-fake-full body{overflow:hidden}
@media(hover:none){.n2-btn kbd{display:none}}
/* the guide under the tool */
.n2-guide{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;margin:34px auto 0;max-width:1180px}
.n2-toc{border:1px solid var(--ln);border-radius:16px;background:var(--paper2);padding:14px 16px;font-size:14px;align-self:start}
.n2-toc ul{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:2px 14px}
.n2-toc a{display:block;padding:5px 0;color:var(--g);text-decoration:none;line-height:1.45}
.n2-toc a:hover{text-decoration:underline}
.n2-article{min-width:0}
.n2-sec{margin:0 0 28px;scroll-margin-top:90px}
.n2-sec h2{font-size:clamp(20px,2.4vw,25px);letter-spacing:-.02em;line-height:1.25;margin:0 0 10px;color:var(--ink2)}
.n2-sec p,.n2-sec li{font-size:15.5px;line-height:1.75;color:#35412b;overflow-wrap:anywhere}
.n2-sec p{margin:0 0 12px}
.n2-sec ul,.n2-sec ol{margin:0 0 14px;padding-inline-start:22px}
.n2-sec li{margin-bottom:6px}
.n2-sec a{color:var(--g);font-weight:600}
.n2-table-wrap{overflow-x:auto;border:1px solid var(--ln);border-radius:14px;margin:4px 0 16px;background:#fff}
.n2-table{width:100%;border-collapse:collapse;font-size:14.5px;line-height:1.6}
.n2-table th,.n2-table td{padding:9px 12px;text-align:start;border-top:1px solid var(--ln);vertical-align:top;color:#35412b}
.n2-table thead th{border-top:0;background:#f4f7ee;color:var(--ink2);font-size:13.5px}
.n2-table tbody th{font-weight:700;color:var(--ink2);min-width:120px}
.n2-faq details{border:1px solid var(--ln);border-radius:14px;background:#fff;margin-bottom:8px}
.n2-faq summary{cursor:pointer;padding:13px 16px;font-weight:650;font-size:15.5px;line-height:1.4;color:var(--ink2)}
.n2-faq details p{margin:0;padding:0 16px 14px}
@media(min-width:1080px){.n2-guide{grid-template-columns:236px minmax(0,1fr);gap:34px}.n2-toc{position:sticky;top:96px;max-height:calc(100vh - 120px);overflow:auto}.n2-toc ul{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.n2-app *,.n2-app *::before,.n2-app *::after{transition:none!important;animation:none!important}}
`,n=`
.n2w-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
@media(min-width:960px){.n2w-grid{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:22px}}
.n2w-stage{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:0}
.n2w-title{flex:1 1 150px;min-width:0}
.n2w-title input{width:100%;min-height:40px;border:1px solid transparent;border-radius:10px;padding:6px 10px;font-weight:700;font-size:17px;line-height:1.2;font-family:inherit;color:var(--ink2);background:transparent}
.n2w-title input:hover,.n2w-title input:focus{border-color:var(--ln2);background:#fff}
.n2w-box{position:relative;width:min(100%,540px,68vh);min-width:min(100%,260px);aspect-ratio:1;margin:8px auto 0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.n2w-rot{position:absolute;inset:0;will-change:transform;border-radius:50%;box-shadow:0 10px 26px rgba(31,42,23,.14)}
.n2w-rot svg{display:block;width:100%;height:100%;border-radius:50%}
.n2w-rim{fill:#2c5409}
.n2w-slice{stroke:#fff;stroke-width:1}
.n2w-peg{fill:#f4f7ee;stroke:#2c5409;stroke-width:.6}
.n2w-rot text{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-weight:600}
.n2w-pointer{position:absolute;top:-12px;left:calc(50% - 20px);width:40px;height:52px;transform-origin:50% 22%;z-index:2;filter:drop-shadow(0 3px 4px rgba(31,42,23,.3));pointer-events:none}
.n2w-pointer svg{display:block;width:100%;height:100%}
.n2w-pointer path{fill:#1f2a17}.n2w-pointer circle{fill:#fff}
.n2w-hub{position:absolute;top:50%;left:50%;width:19%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:4px solid #2c5409;background:#fff center/cover;color:#2c5409;font-weight:800;font-size:clamp(12px,2.6vw,19px);line-height:1;font-family:inherit;letter-spacing:.04em;cursor:pointer;box-shadow:0 3px 10px rgba(31,42,23,.22);padding:0}
.n2w-hub:hover{background-color:#eef5e4}
.n2w-hub:disabled{cursor:default;color:#56644a}
.n2w-status{margin:6px 0 0;min-height:2.7em;display:grid;place-items:center;text-align:center;font-size:17px;line-height:1.35;font-weight:700;color:var(--gd);overflow-wrap:anywhere}
.n2w-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.n2w-spin{min-height:52px;font-size:16.5px;min-width:min(100%,220px)}
.n2w-stage.is-full{position:fixed;inset:0;z-index:90;background:#fbfcf8;justify-content:center;padding:16px;overflow:auto}
.n2w-stage.is-full .n2w-box{width:min(92vw,72vh)}
.n2w-side{min-width:0;display:flex;flex-direction:column;gap:10px}
.n2w-pane{display:flex;flex-direction:column;gap:12px;min-width:0}
.n2w-pane[hidden]{display:none}
.n2w-text{min-height:230px!important;resize:vertical}
.n2w-restore{border-color:var(--g)}
.n2w-pals{display:flex;flex-wrap:wrap;gap:6px}
.n2w-pals button{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:6px 10px;border-radius:10px;border:1px solid var(--ln);background:#fff;font-weight:600;font-size:13px;line-height:1;font-family:inherit;color:var(--ink2);cursor:pointer}
.n2w-pals button[aria-pressed=true]{border-color:var(--g);box-shadow:inset 0 0 0 1px var(--g)}
.n2w-pals span{display:inline-flex;border-radius:6px;overflow:hidden;border:1px solid var(--ln)}
.n2w-pals i{width:12px;height:18px;display:block}
.n2w-details{max-height:360px}
.n2w-details input[type=checkbox]{width:20px;height:20px;accent-color:var(--g)}
.n2w-details input[type=color]{width:38px;height:34px;padding:2px;border:1px solid var(--ln2);border-radius:8px;background:#fff;cursor:pointer}
.n2w-weight{width:76px;min-height:36px;border:1px solid var(--ln2);border-radius:8px;padding:4px 8px;font-weight:500;font-size:15px;font-family:inherit;color:var(--ink2)}
.n2w-details tr.is-off th{color:var(--mu);text-decoration:line-through}
.n2w-more{white-space:nowrap}
.n2w-results,.n2w-check{max-height:260px}
.n2w-hist{list-style:none;margin:0;padding:0;max-height:220px;overflow:auto;border:1px solid var(--ln);border-radius:12px;background:#fff}
.n2w-hist li{display:flex;justify-content:space-between;gap:10px;padding:7px 10px;font-size:14px;border-top:1px solid #e6ebdf;overflow-wrap:anywhere}
.n2w-hist li:first-child{border-top:0}
.n2w-hist small{color:var(--mu);white-space:nowrap}
.n2w-drawn{list-style:none;margin:0;padding:0;columns:2;font-size:14px;max-height:220px;overflow:auto}
.n2w-drawn li{padding:3px 0;overflow-wrap:anywhere}
.n2w-dialog{border:0;border-radius:22px;padding:0;width:min(92vw,460px);max-width:92vw;background:#fff;color:#1f2a17;box-shadow:0 24px 60px rgba(31,42,23,.35);overflow:visible}
.n2w-dialog::backdrop{background:rgba(31,42,23,.45)}
.n2w-confetti{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:1}
.n2w-win{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:8px;padding:26px 22px;text-align:center;animation:n2w-pop .35s cubic-bezier(.3,1.25,.5,1)}
.n2w-win p{margin:0;color:#56644a;font-size:14.5px;overflow-wrap:anywhere}
.n2w-win img{border-radius:50%;object-fit:cover}
.n2w-dot{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(31,42,23,.2)}
.n2w-name{margin:0;font-size:clamp(26px,7vw,40px);line-height:1.15;letter-spacing:-.02em;color:#2c5409;overflow-wrap:anywhere;max-width:100%}
.n2w-win small{color:#56644a;font-size:13.5px}
.n2w-win .n2-row{justify-content:center;margin-top:8px}
@keyframes n2w-pop{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
`,r=`
.n2k-top{align-items:flex-end;justify-content:flex-start}
.n2k-top .n2-mute{margin-inline-start:auto}
.n2k-limit{flex:1 1 220px;max-width:360px}
.n2k-custom .n2-field{flex:0 1 130px}
.n2k-meter{border:1px solid var(--ln);border-radius:14px;background:var(--soft);padding:12px 14px;display:flex;flex-direction:column;gap:7px}
.n2k-meter p{margin:0}
.n2k-meter>p:first-child{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}
.n2k-used{font-size:clamp(26px,5vw,36px);line-height:1.1;font-weight:800;color:var(--gd)}
.n2k-left{margin-inline-start:auto;font-size:15px;color:var(--gd)}
.n2k-meter.is-near{background:#fdf6e3}.n2k-meter.is-near :is(.n2k-used,.n2k-left){color:var(--amber)}
.n2k-meter.is-full{background:#fdf6e3}
.n2k-meter.is-over{background:#fdf0eb;border-color:#e3b9ab}.n2k-meter.is-over :is(.n2k-used,.n2k-left){color:var(--red)}
.n2k-meter .n2-note{min-height:1.6em}
.n2k-bar{display:block;height:9px;border-radius:999px;background:#dfe6d5;overflow:hidden}
.n2k-bar>span{display:block;height:100%;border-radius:999px;background:var(--g);transition:inline-size .2s ease}
.n2k-bar.is-near>span{background:#b07a08}.n2k-bar.is-full>span{background:#7a5200}.n2k-bar.is-over>span{background:#b4452c}
.n2k-text{width:100%;min-height:210px;border:1px solid var(--ln2);border-radius:14px;padding:14px 16px;font-weight:500;font-size:16.5px;line-height:1.65;font-family:inherit;color:var(--ink2);background:#fff;resize:vertical}
.n2k-text.is-drop{border-color:var(--g);background:var(--soft)}
.n2k-main{grid-template-columns:repeat(auto-fit,minmax(min(100%,135px),1fr))}
.n2k-chars{background:var(--soft)}
.n2k-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11px}
.n2k-list li>span:first-child{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 10px;font-size:13.5px;line-height:1.6}
.n2k-list i{font-style:normal;color:var(--mu)}
.n2k-list .is-over i{color:var(--red);font-weight:700}
.n2k-more summary{cursor:pointer;font-weight:600;font-size:14px;color:var(--gd);padding:6px 0}
.n2k-pick{border:1px solid var(--ln);border-radius:12px;margin:8px 0 0;padding:8px 12px;display:flex;flex-direction:column;background:#fff}
.n2k-pick legend{font-size:12.5px;font-weight:700;color:var(--mu);padding:0 6px}
.n2k-bad{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.n2k-bad li{border:1px solid #e3cfa0;background:#fdf6e3;border-radius:9px;padding:4px 9px;font-size:13px;color:var(--ink2)}
.n2k-bad code{font:700 14px/1 ui-monospace,SFMono-Regular,Menlo,monospace}
.n2k-bad small{color:var(--amber)}
.n2k-dl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,132px),1fr));gap:8px 14px;margin:0}
.n2k-dl div{border-bottom:1px solid #e6ebdf;padding-bottom:5px;min-width:0}
.n2k-dl dt{font-size:12.5px;color:var(--mu)}
.n2k-dl dd{margin:0;font-weight:700;font-size:15.5px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.n2k-count{font-weight:800;font-size:22px;min-height:44px;display:inline-grid;align-items:center;font-variant-numeric:tabular-nums;color:var(--gd)}
.n2k-letters{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.n2k-letters li{display:flex;flex-direction:column;align-items:center;min-width:38px;border:1px solid var(--ln);border-radius:9px;background:#fff;padding:4px 6px;font-size:13px}
.n2k-letters b{font-size:15px}.n2k-letters span{color:var(--mu);font-variant-numeric:tabular-nums}
`,i=`
.n2z{--m0:#5c6458;--m1:#8a6a00;--m2:#3b7a12}
.n2z.is-contrast{--m1:#1f5f9e;--m2:#b24a10}
.n2z-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:18px}
@media(min-width:900px){.n2z-grid{grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:28px}}
.n2z-left{display:flex;flex-direction:column;gap:12px;min-width:0}
.n2z-hint{margin:0;flex:1 1 180px;font-size:14.5px;line-height:1.5;color:var(--mu)}
.n2z-board{display:flex;flex-direction:column;gap:6px;align-items:center}
.n2z-row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr)) 30px;gap:6px;width:100%;max-width:360px;border-radius:12px}
.n2z-tile{aspect-ratio:1;min-height:44px;border:2px solid var(--ln2);border-radius:10px;background:#fff;color:var(--ink2);font-weight:800;font-size:clamp(20px,6vw,28px);line-height:1;font-family:inherit;cursor:pointer;padding:0;transition:background .18s,transform .1s}
.n2z-tile:disabled{cursor:default;color:var(--ink2);opacity:1}
.n2z-tile.has{border-color:#6f7c63}
.n2z-row.is-now .n2z-tile:disabled:not(.has){background:#f8fbf4}
.n2z-tile.m0,.n2z-tile.m1,.n2z-tile.m2{color:#fff;border-color:transparent}
.n2z-tile:not(:disabled):active{transform:scale(.95)}
.m0{background:var(--m0)}.m1{background:var(--m1)}.m2{background:var(--m2)}
.n2z-row.is-bad{outline:3px solid var(--red);outline-offset:3px}
.n2z-x{align-self:center;width:30px;height:40px;border:0;border-radius:8px;background:none;color:var(--mu);font-size:20px;line-height:1;cursor:pointer;padding:0}
.n2z-x:hover:not(:disabled){background:#f3f4ef;color:var(--red)}
.n2z-x:disabled{visibility:hidden}
.n2z-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;list-style:none;margin:0;padding:0;font-size:12.5px;color:var(--mu)}
.n2z-legend li{display:inline-flex;align-items:center;gap:6px}
.n2z-legend i{width:14px;height:14px;border-radius:4px;display:inline-block}
.n2z-keys{display:flex;flex-direction:column;gap:6px;align-items:center;width:100%}
.n2z-keys>div{display:flex;gap:4px;justify-content:center;width:100%;max-width:420px}
.n2z-keys button{flex:1 1 0;min-width:0;max-width:42px;min-height:46px;border:0;border-radius:8px;background:#e7ecdf;color:var(--ink2);font-weight:700;font-size:14.5px;line-height:1;font-family:inherit;cursor:pointer;padding:0;touch-action:manipulation}
.n2z-keys button:hover{filter:brightness(.96)}
.n2z-keys .m0,.n2z-keys .m1,.n2z-keys .m2{color:#fff}
.n2z-keys .m0{background:var(--m0)}.n2z-keys .m1{background:var(--m1)}.n2z-keys .m2{background:var(--m2)}
.n2z-keys .n2z-wide{flex:1.5 1 0;max-width:62px;font-size:13px}
.n2z-right{display:flex;flex-direction:column;gap:12px;min-width:0}
.n2z-status{margin:0;font-size:18px;line-height:1.4;font-weight:750;color:var(--gd);min-height:1.4em}
.n2z-status.is-bad{color:var(--red)}
.n2z-guesses{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:6px;min-height:212px;align-content:start}
.n2z-guesses button{display:flex;flex-direction:column;gap:1px;align-items:flex-start;width:100%;min-height:48px;border:1px solid var(--ln);border-radius:11px;background:#fff;padding:6px 11px;font-family:inherit;color:var(--ink2);cursor:pointer;text-align:start}
.n2z-guesses button:hover{border-color:var(--g)}
.n2z-guesses b{font-size:16px;letter-spacing:.07em}
.n2z-guesses span{font-size:12.5px;line-height:1.4;color:var(--mu)}
.n2z-guesses .is-top button{background:var(--soft);border-color:var(--g)}
.n2z-checks{display:flex;flex-wrap:wrap;gap:2px 18px}
.n2z-words{list-style:none;margin:0;padding:2px;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;height:290px;overflow:auto;align-content:start}
.n2z-words button{display:grid;grid-template-columns:1fr auto;gap:2px 6px;align-items:center;width:100%;min-height:44px;border:1px solid var(--ln);border-radius:10px;background:#fff;padding:5px 9px;font-family:inherit;color:var(--ink2);cursor:pointer;text-align:start}
.n2z-words button:hover{border-color:var(--g);background:#f7fbf2}
.n2z-words b{font-size:15px;letter-spacing:.02em}
.n2z-words small{font-size:11.5px;color:var(--mu);font-variant-numeric:tabular-nums}
.n2z-score{grid-column:1/-1;height:4px;border-radius:9px;background:#e3e9da;overflow:hidden}
.n2z-score i{display:block;height:100%;background:var(--g)}
.n2z-cols{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.n2z-cols>div{display:flex;flex-direction:column;gap:4px;text-align:center}
.n2z-cols span{font-size:12px;color:var(--mu)}
.n2z-cols b{border:1px solid var(--ln);border-radius:9px;background:#fff;padding:4px 2px;font-size:16px;line-height:1.2}
.n2z-cols small{display:block;font-size:11.5px;font-weight:500;color:var(--mu)}
.n2z-dist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
.n2z-dist li{display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:8px;align-items:center;font-size:13.5px}
.n2z-dist i{display:block;height:14px;border-radius:5px;background:var(--g);transition:inline-size .3s ease}
.n2z-dist b{font-variant-numeric:tabular-nums}
.n2z-quick{text-transform:lowercase}
.n2z-legal{border-top:1px solid var(--ln);padding-top:10px}
`,a=e=>e.replace(/\/\*[^*]*\*\//g,``).replace(/\n/g,``),o={base:a(t),"spin-the-wheel":a(n),"character-counter":a(r),"wordle-solver":a(i)},s=e();function c({slug:e}){return(0,s.jsx)(`style`,{dangerouslySetInnerHTML:{__html:o.base+(o[e]||``)}})}export{c as default};