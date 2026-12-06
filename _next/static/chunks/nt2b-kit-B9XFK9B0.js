import{o as e}from"./rolldown-runtime-C5USp2td.js";import{i as t,r as n}from"./framework-BLNFSw2C.js";import{t as r}from"./workspace-i18n-DKt5c8Uo.js";var i=e(t(),1),a=`
.n2{padding:clamp(14px,3vw,24px);display:flex;flex-direction:column;gap:18px;color:#1f2a17;min-width:0}
.n2 h2.n2-h{font-size:17px;line-height:1.35;margin:0;font-weight:700}
.n2 h3{font-size:14px;margin:0 0 6px;font-weight:700;color:#2c3a22}
.n2 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.n2-bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center}
.n2-badge{font-size:12.5px;color:#2c5409;background:#eef5e4;border:1px solid #d5ddcb;border-radius:999px;padding:5px 12px;line-height:1.4}
.n2-sound{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 12px;border-radius:999px;border:1px solid #cfd9c3;background:#fff;color:#2c5409;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.n2-sound[aria-pressed=false]{color:#56644a}
.n2-grid,.n2-two{display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}
@media(min-width:900px){.n2-grid{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)}.n2-two{grid-template-columns:repeat(2,minmax(0,1fr))}}
.n2-stage,.n2-card{border:1px solid #d5ddcb;border-radius:18px;background:#fbfdf8;padding:16px;display:flex;flex-direction:column;gap:12px;position:relative;min-width:0}
.n2-card{background:#fff}
.n2-panel{border:1px solid #d5ddcb;border-radius:18px;background:#fff;padding:14px 16px;display:flex;flex-direction:column;gap:12px;min-width:0;margin:0}
.n2-panel>legend{font-weight:700;font-size:15px;padding:0 6px}
.n2-field{display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:600;position:relative;min-width:0;border:0;padding:0;margin:0}
.n2-field>legend{font-size:13.5px;font-weight:600;padding:0;margin:0 0 6px;display:flex;align-items:center}
.n2-label{display:flex;align-items:center}
.n2-field select,.n2-field input[type=number],.n2-field input[type=text]{min-height:44px;border:1px solid #cfd9c3;border-radius:10px;padding:8px 12px;font:inherit;font-size:16px;font-weight:400;background:#fff;color:#1f2a17;max-width:100%;width:100%;box-sizing:border-box}
.n2 input[type=range]{accent-color:#3b6e12;width:100%;min-height:32px;margin:0}
.n2-seg,.n2-chips{display:flex;flex-wrap:wrap;gap:6px}
.n2-seg label,.n2-chip{position:relative;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 13px;border:1px solid #cfd9c3;border-radius:999px;font:inherit;font-weight:600;font-size:13px;cursor:pointer;background:#fff;color:#1f2a17;transition:background .15s,border-color .15s}
.n2-seg label.on,.n2-chip.on{background:#eef5e4;border-color:#3b6e12;color:#2c5409}
.n2-chip:hover{border-color:#8db86a;background:#f4f9ee}
.n2-seg input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.n2-seg label:has(input:focus-visible){outline:3px solid rgba(59,110,18,.45);outline-offset:2px}
.n2-field:disabled{opacity:.6}
.n2-check{display:flex;align-items:center;position:relative;font-size:13.5px;font-weight:600}
.n2-check label{display:flex;align-items:center;gap:8px;min-height:36px;cursor:pointer}
.n2-check input{width:18px;height:18px;accent-color:#3b6e12;margin:0;flex-shrink:0}
.n2-info{display:inline-flex}
.n2-info>button{width:24px;height:24px;border-radius:50%;border:1px solid #b9c8a8;background:#fff;color:#2c5409;font-size:12px;font-weight:700;line-height:1;cursor:help;padding:0;margin-inline-start:6px;flex-shrink:0}
.n2-tip{display:none;position:absolute;inset-inline:0;top:100%;margin-top:4px;z-index:20;background:#1f2a17;color:#fff;font-size:12.5px;font-weight:400;line-height:1.55;padding:8px 11px;border-radius:10px;box-shadow:0 6px 18px rgba(31,42,23,.18);text-align:start}
.n2-info:hover>.n2-tip,.n2-info:focus-within>.n2-tip,.n2-info[data-open]>.n2-tip{display:block}
.n2-btn{min-height:44px;padding:9px 16px;border-radius:12px;border:1px solid #cfd9c3;background:#fff;color:#1f2a17;font:inherit;font-weight:600;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:background .15s,border-color .15s,transform .15s;text-decoration:none}
.n2-btn:hover:not(:disabled){border-color:#8db86a;background:#f4f9ee}
.n2-btn:active:not(:disabled){transform:scale(.98)}
.n2-btn:disabled{opacity:.5;cursor:default}
.n2-btn[aria-pressed=true]{background:#eef5e4;border-color:#3b6e12;color:#2c5409}
.n2-primary{background:#3b6e12;border-color:#3b6e12;color:#fff}
.n2-primary:hover:not(:disabled){background:#2c5409;border-color:#2c5409;color:#fff}
.n2-go{min-height:52px;font-size:16px;padding:10px 24px}
.n2-go.on{background:#fff;color:#a1261b;border-color:#e3a39c}
.n2-go.on:hover:not(:disabled){background:#fdf3f1;color:#a1261b;border-color:#a1261b}
.n2-rec i{width:12px;height:12px;border-radius:50%;background:#c62828;flex-shrink:0}
.n2-rec.on{color:#8c1d18;border-color:#e3a39c;background:#fdf3f1}
.n2-rec.on i{animation:n2-blink 1s ease-in-out infinite}
.n2-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.n2-status{font-size:13.5px;color:#56644a;min-height:3em;margin:0;line-height:1.5}
.n2-say-box{min-height:122px}
@media(min-width:620px){.n2-say-box{min-height:88px}}
.n2-error{color:#8c1d18;background:#fdecea;border-radius:12px;padding:11px 14px;font-size:13.5px;margin:0;line-height:1.55}
.n2-error b{display:block}
.n2-link{background:none;border:0;padding:0;font:inherit;font-weight:600;color:#2c5409;text-decoration:underline;text-underline-offset:2px;cursor:pointer;min-height:24px}
.n2-error .n2-link{color:#8c1d18}
.n2-sub{font-size:13px;color:#56644a;margin:0;line-height:1.55}
.n2-sub a,.n2-src a{color:#2c5409;font-weight:600}
.n2-privacy{font-size:13px;color:#2c3a22;background:#f4f9ee;border-radius:12px;padding:10px 14px;margin:0;line-height:1.6}
.n2-keys{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:#56644a}
.n2 kbd{display:inline-block;min-width:24px;padding:1px 7px;border:1px solid #cfd9c3;border-bottom-width:2px;border-radius:6px;background:#fff;font:600 12px/1.6 system-ui,sans-serif;color:#1f2a17;text-align:center}
.n2-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:0}
.n2-facts>div{background:#f4f9ee;border-radius:12px;padding:8px 10px;min-width:0;position:relative}
.n2-facts dt{font-size:12px;color:#56644a;font-weight:600;display:flex;align-items:center}
.n2-facts dd{margin:2px 0 0;font-size:15px;font-weight:700;font-variant-numeric:tabular-nums;min-height:1.4em;line-height:1.4;overflow-wrap:anywhere}
.n2-facts .n2-long{grid-column:1/-1}
.n2-facts .n2-long dd{font-size:14px}
.n2-dot{width:12px;height:12px;border-radius:50%;background:#c9d3bd;display:inline-block;flex-shrink:0}
.n2-dot.live{background:#3b8a12}
.n2-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px;font-size:12.5px;color:#56644a}
@media(min-width:620px){.n2-steps{grid-template-columns:repeat(4,minmax(0,1fr))}}
.n2-steps li{display:flex;gap:7px;align-items:center;line-height:1.35}
.n2-steps li::before{content:"";width:18px;height:18px;border-radius:50%;border:2px solid #c9d3bd;box-sizing:border-box;flex-shrink:0;transition:background .25s,border-color .25s}
.n2-steps li.yes{color:#2c5409;font-weight:600}
.n2-steps li.yes::before{content:"\\2713";background:#3b6e12;border-color:#3b6e12;color:#fff;font-size:11px;line-height:14px;text-align:center;font-weight:800;animation:n2-pop .35s ease}
.n2-table{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
.n2-tablewrap{overflow:auto;border:1px solid #e6eddc;border-radius:12px}
.n2-table th,.n2-table td{padding:8px 10px;text-align:start;border-bottom:1px solid #eef3e6}
.n2-table th{background:#f4f9ee;font-weight:700;color:#2c3a22}
.n2-table tr:last-child td{border-bottom:0}
.n2-ok{color:#2c5409;font-weight:700}
.n2-no{color:#8c1d18;font-weight:600}
.n2-warn{color:#7a4b00;font-weight:700}
.n2-fix-cols{display:grid;gap:14px 22px;grid-template-columns:minmax(0,1fr)}
@media(min-width:900px){.n2-fix-cols{grid-template-columns:minmax(0,1fr) minmax(0,1.4fr)}}
.n2-fix details{border:1px solid #e6eddc;border-radius:12px;margin-bottom:8px;background:#fff}
.n2-fix summary,.n2-more summary{padding:11px 14px;font-size:14px;font-weight:600;cursor:pointer;line-height:1.4}
.n2-fix details[open] summary{color:#2c5409}
.n2-fix ol{margin:0;padding:0 18px 12px;padding-inline-start:32px;font-size:13.5px;line-height:1.6;color:#2c3a22}
.n2-fix li+li{margin-top:6px}
.n2-mine{font-size:11.5px;font-weight:700;color:#2c5409;background:#eef5e4;border-radius:999px;padding:2px 9px;margin-inline-start:8px;white-space:nowrap}
.n2-more{border:1px solid #e6eddc;border-radius:14px;background:#fff}
.n2-more>div{padding:2px 14px 14px;display:flex;flex-direction:column;gap:12px}
.n2-verdict{border-radius:14px;padding:12px 14px;background:#eef5e4;display:flex;flex-direction:column;gap:4px;animation:n2-in .35s ease both}
.n2-verdict b{font-size:18px;color:#2c5409}
.n2-verdict p{margin:0;font-size:13.5px;line-height:1.55}
.n2-verdict{min-height:112px;box-sizing:border-box}.n2-verdict.none{background:#f4f9ee;animation:none}.n2-verdict.none b{color:#56644a}
.n2-verdict.warn{background:#fff6e5}.n2-verdict.warn b{color:#7a4b00}
.n2-verdict.bad{background:#fdecea}.n2-verdict.bad b{color:#8c1d18}
.n2-foot{display:flex;flex-direction:column;gap:10px}
/* mic test */
.n2-level{display:flex;flex-wrap:wrap;gap:4px 16px;align-items:baseline}
.n2-level output{font-size:clamp(44px,11vw,64px);font-weight:800;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.02em;min-width:3.1ch;display:inline-block}
.n2-level small{font-size:15px;font-weight:700;color:#3b6e12}
.n2-zone{font-size:15px;font-weight:700;color:#56644a;min-width:9em}
.n2-zone.good{color:#2c5409}.n2-zone.loud,.n2-zone.quiet{color:#7a4b00}.n2-zone.clip{color:#a1261b}
.n2-clip{font-size:12px;font-weight:700;border-radius:999px;padding:3px 10px;border:1px solid #d5ddcb;color:#56644a;background:#fff;margin-inline-start:auto}
.n2-clip.on{background:#a1261b;border-color:#a1261b;color:#fff}
.n2-meter{position:relative;height:18px;border-radius:999px;background:#e6eddc;overflow:hidden}
.n2-meter.thin{height:9px}
.n2-meter i{position:absolute;inset:0;transform:scaleX(0);transform-origin:left center;background:#3b6e12}
[dir=rtl] .n2-meter i,[dir=rtl] .n2-prog i{transform-origin:right center}
.n2-meter.quiet i{background:#b7922f}.n2-meter.loud i{background:#b7791f}.n2-meter.clip i{background:#b3261e}
.n2-meter b{position:absolute;top:0;bottom:0;width:3px;background:#1f2a17;inset-inline-start:0}
.n2-ticks{position:relative;height:15px;font-size:11px;color:#56644a;margin-top:3px}
.n2-ticks span{position:absolute;transform:translateX(-50%)}
[dir=rtl] .n2-ticks span{transform:translateX(50%)}
.n2-ticks span:first-child,[dir=rtl] .n2-ticks span:first-child{transform:none}
.n2-ticks span:last-child{transform:translateX(-100%)}
[dir=rtl] .n2-ticks span:last-child{transform:translateX(100%)}
.n2-lr{display:grid;grid-template-columns:auto 1fr;gap:4px 8px;align-items:center;font-size:12px;font-weight:700;color:#56644a}
.n2-wave,.n2-spec,.n2-take-wave{width:100%;display:block;border-radius:12px;background:#fff;border:1px solid #e6eddc;box-sizing:border-box}
.n2-wave{height:104px}.n2-spec{height:104px}.n2-take-wave{height:84px;cursor:pointer}
.n2-cap{font-size:12px;color:#56644a;margin:0}
.n2-prog{height:8px;border-radius:999px;background:#e6eddc;overflow:hidden}
.n2-prog i{display:block;height:100%;width:100%;background:#3b6e12;transform-origin:left center;transform:scaleX(0);transition:transform .1s linear}
.n2-say{font-size:15px;font-weight:700;min-height:1.5em;margin:0}
/* webcam test */
.n2-view{position:relative;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#1b2416;width:100%}
.n2-view video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}
.n2-view.mirror video{transform:scaleX(-1)}
.n2-view svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.n2-view .n2-idle{position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;color:#eef5e4;text-align:center;padding:16px;font-size:14px;line-height:1.5}
.n2-hud{position:absolute;inset-block-start:10px;inset-inline-start:10px;background:rgba(20,28,14,.78);color:#fff;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;border-radius:999px;padding:5px 12px}
.n2-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.n2-flash.go{animation:n2-flash .35s ease-out}
.n2-view:fullscreen{border-radius:0;aspect-ratio:auto;width:100vw;height:100vh}
.n2-hist{width:100%;height:76px;display:block;border-radius:10px;background:#f4f9ee}
.n2-checks{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}
.n2-checks>div{border:1px solid #e6eddc;border-radius:12px;padding:10px 12px;min-height:108px;min-width:0}
.n2-checks h3{display:flex;gap:8px;align-items:center;margin:0 0 4px}
.n2-checks p{margin:0;font-size:13px;line-height:1.5;color:#56644a}
.n2-checks b{font-size:15px;display:block;color:#1f2a17}
.n2-checks .good b{color:#2c5409}.n2-checks .warn b{color:#7a4b00}.n2-checks .bad b{color:#a1261b}
.n2-sw{width:16px;height:16px;border-radius:5px;border:1px solid #cfd9c3;display:inline-block;vertical-align:-3px;margin-inline-end:6px}
.n2-shots{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;list-style:none;margin:0;padding:0}
.n2-shots li{border:1px solid #e6eddc;border-radius:12px;overflow:hidden;background:#fff;animation:n2-in .3s ease both}
.n2-shots img{width:100%;aspect-ratio:16/9;object-fit:contain;background:#1b2416;display:block}
.n2-shots div{display:flex;gap:6px;padding:8px;align-items:center;justify-content:space-between;font-size:12px;color:#56644a}
/* white noise */
.n2-player{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 16px;align-items:center}
.n2-play{width:84px;height:84px;border-radius:50%;border:0;background:#3b6e12;color:#fff;display:grid;place-items:center;cursor:pointer;transition:background .2s,transform .2s;padding:0}
.n2-play:hover{background:#2c5409;transform:scale(1.03)}
.n2-play svg{width:34px;height:34px}
.n2-now{font-size:16px;font-weight:700;margin:0;line-height:1.35;overflow-wrap:anywhere}
.n2-count{font-size:13.5px;color:#56644a;margin:2px 0 0;min-height:1.5em;font-variant-numeric:tabular-nums}
.n2-vol{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;font-size:13.5px;font-weight:600}
.n2-vol output{min-width:2.8em;text-align:end;font-variant-numeric:tabular-nums}
.n2-mixer{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
.n2-tile{border:1px solid #d5ddcb;border-radius:16px;background:#fff;padding:12px 14px;display:flex;flex-direction:column;gap:6px;min-width:0;transition:border-color .2s,background .2s}
.n2-tile.on{border-color:#3b6e12;background:#f4f9ee}
.n2-tile-head{display:flex;align-items:center;gap:8px}
.n2-tile-head button{flex:1;min-width:0;display:flex;align-items:center;gap:9px;background:none;border:0;padding:4px 0;min-height:40px;font:inherit;font-weight:700;font-size:15px;color:#1f2a17;cursor:pointer;text-align:start}
.n2-tog{width:38px;height:22px;border-radius:999px;background:#c9d3bd;position:relative;flex-shrink:0;transition:background .2s}
.n2-tog::after{content:"";position:absolute;width:16px;height:16px;border-radius:50%;background:#fff;inset-block-start:3px;inset-inline-start:3px;transition:inset-inline-start .2s}
.n2-tile.on .n2-tog{background:#3b6e12}
.n2-tile.on .n2-tog::after{inset-inline-start:19px}
.n2-tile p{margin:0;font-size:12.5px;line-height:1.45;color:#56644a;min-height:2.9em}
.n2-swatch{width:14px;height:14px;border-radius:4px;border:1px solid #b9c8a8;flex-shrink:0}
.n2-eq{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:4px 18px}
.n2-eq label{display:grid;grid-template-columns:54px minmax(0,1fr) 44px;gap:8px;align-items:center;font-size:12.5px;font-weight:600}
.n2-eq output{text-align:end;font-variant-numeric:tabular-nums}
.n2-saved{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.n2-saved li{display:flex;gap:8px;align-items:center;border:1px solid #e6eddc;border-radius:12px;padding:6px 8px;min-width:0}
.n2-saved button:first-child{flex:1;min-width:0;text-align:start;background:none;border:0;font:inherit;padding:4px 6px;cursor:pointer;min-height:40px;color:inherit}
.n2-saved b{display:block;font-size:14px;overflow-wrap:anywhere}
.n2-saved span{font-size:12.5px;color:#56644a}
.n2-icon{min-width:40px;min-height:40px;border-radius:10px;border:1px solid #dfe6d5;background:#fff;cursor:pointer;font-size:16px;color:#8c1d18;flex-shrink:0}
.n2-src{font-size:13px;line-height:1.6;margin:0;padding-inline-start:20px;color:#2c3a22}
.n2-src li+li{margin-top:5px}
@keyframes n2-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes n2-blink{50%{opacity:.3}}
@keyframes n2-pop{from{transform:scale(.5)}to{transform:none}}
@keyframes n2-flash{from{opacity:.85}to{opacity:0}}
@media (prefers-reduced-motion:reduce){.n2,.n2 *{animation:none!important;transition:none!important}}
`;function o(e,t=0){return/iPhone|iPad|iPod/i.test(e)||/Macintosh/i.test(e)&&t>1?`ios`:/Android/i.test(e)?`android`:/CrOS/i.test(e)?`chromeos`:/Windows/i.test(e)?`windows`:/Macintosh|Mac OS X/i.test(e)?`mac`:/Linux|X11/i.test(e)?`linux`:``}function s(e){return/Firefox|FxiOS/i.test(e)?`firefox`:/Edg|CriOS|Chrome|Chromium/i.test(e)?`chrome`:/Safari/i.test(e)?`safari`:``}var c=[{id:`windows`,name:`Windows 11 and 10`,steps:[`Open Settings > Privacy & security > Microphone (Windows 10: Privacy > Microphone). Turn on "Microphone access", "Let apps access your microphone" and "Let desktop apps access your microphone".`,`Open Settings > System > Sound. Under Input, choose your microphone and raise the input volume to about 80.`,`In the microphone's properties make sure it is allowed and not muted, then use "Test your microphone" to see if Windows itself hears you.`,`Look for a mute key with a microphone sign (often F4, F8 or Fn plus a key) and for a mute switch on the headset or its cable.`,`Still silent? In Device Manager, under "Audio inputs and outputs", right-click the microphone and choose Enable, or Uninstall device and restart.`]},{id:`mac`,name:`Mac (macOS)`,steps:[`Open System Settings > Privacy & Security > Microphone and switch on your browser. Quit the browser (Cmd + Q) and open it again: the change counts only after a restart of the browser.`,`Open System Settings > Sound > Input, choose the microphone and move the input volume up. The level bars there should move when you speak.`,`With the lid of a MacBook closed, its built-in microphone is off: open the lid or use a headset.`,`If a Bluetooth headset sounds muffled or silent, choose the Mac's own microphone as input.`]},{id:`android`,name:`Android phone or tablet`,steps:[`Open Settings > Apps > your browser (for example Chrome) > Permissions > Microphone and choose "Allow only while using the app".`,`Swipe down twice from the top and check the "Mic access" tile: if it is off, no app can hear you.`,`In Chrome, tap the sign at the left of the address, then Permissions, and switch Microphone on.`,`Close calls, voice assistants and recorders, take off a thick case that covers the small hole at the bottom edge, and disconnect a Bluetooth headset you are not wearing.`]},{id:`ios`,name:`iPhone and iPad`,steps:[`In Safari, tap the page menu in the address bar, then Website Settings > Microphone > Allow.`,`Check Settings > Apps > Safari > Microphone (iOS 17 and older: Settings > Safari > Microphone) and choose Ask or Allow.`,`With Chrome, Edge or Firefox: Settings > Apps > that browser > Microphone must be on.`,`End phone and FaceTime calls, disconnect Bluetooth earphones you are not wearing, and clean the microphone hole next to the charging port with a dry, soft brush.`]},{id:`chromeos`,name:`Chromebook`,steps:[`Open Settings > Privacy and security > Privacy controls and turn on Microphone access.`,`Click the time, then the arrow next to the volume slider: choose the microphone and raise its level.`,`Some Chromebooks have a microphone key or a hardware switch: press it once and test again.`]},{id:`linux`,name:`Linux`,steps:[`Open Settings > Sound > Input (GNOME) or the Audio page (KDE), choose the microphone and raise its volume.`,`Install and open "PulseAudio Volume Control" (pavucontrol): on Input Devices the microphone must not be muted, and Recording shows your browser while this test runs.`,`A browser installed as a Snap or Flatpak needs the audio-record permission.`]}],l=[{id:`windows`,name:`Windows 11 and 10`,steps:[`Open Settings > Privacy & security > Camera (Windows 10: Privacy > Camera). Turn on "Camera access", "Let apps access your camera" and "Let desktop apps access your camera".`,`On Windows 11 open Settings > Bluetooth & devices > Cameras, choose the camera and make sure it is not disabled.`,`Slide the privacy shutter open and look for a camera key (often F8 or F10 with a camera sign) or a switch on the side of the laptop.`,`Close Teams, Zoom, Discord, OBS and the Camera app: many cameras can be used by one program at a time.`,`Still nothing? In Device Manager, under Cameras, enable the device or choose Uninstall device and restart. Try another USB port, without a hub.`]},{id:`mac`,name:`Mac (macOS)`,steps:[`Open System Settings > Privacy & Security > Camera and switch on your browser, then quit it (Cmd + Q) and open it again.`,`Quit other video apps. If the green light stays off, restart the Mac: that also restarts the camera service.`,`To use an iPhone as the camera, keep it near, locked and signed in with the same Apple account, then pick it in the camera list.`]},{id:`android`,name:`Android phone or tablet`,steps:[`Open Settings > Apps > your browser > Permissions > Camera and choose "Allow only while using the app".`,`Swipe down twice from the top and check the "Camera access" tile: if it is off, every camera is black.`,`In Chrome, tap the sign at the left of the address, then Permissions, and switch Camera on.`,`Close other camera apps and wipe both lenses. Pick "back" or "front" in the camera list to switch.`]},{id:`ios`,name:`iPhone and iPad`,steps:[`In Safari, tap the page menu in the address bar, then Website Settings > Camera > Allow.`,`Check Settings > Apps > Safari > Camera (iOS 17 and older: Settings > Safari > Camera) and choose Ask or Allow.`,`With Chrome, Edge or Firefox: Settings > Apps > that browser > Camera must be on.`,`If Screen Time limits the camera, allow it under Content & Privacy Restrictions > Allowed Apps.`]},{id:`chromeos`,name:`Chromebook`,steps:[`Open Settings > Privacy and security > Privacy controls and turn on Camera access.`,`Open the privacy shutter, or press the camera key if your Chromebook has one.`,`Close Meet and the Camera app, then start the test again.`]},{id:`linux`,name:`Linux`,steps:[`In a terminal, "ls /dev/video*" should list at least one device. If not, the camera is not detected: try another USB port.`,`A browser installed as a Snap or Flatpak needs the camera permission, and your user may have to be in the "video" group.`,`Close Cheese, OBS and other programs: usually only one program can use a camera at a time.`]}],u=e=>{let t=e[0].toUpperCase()+e.slice(1);return[{id:`chrome`,name:`Chrome and Edge`,steps:[`Click the sign at the left of the address, set ${t} to Allow and reload the page.`,`Blocked everywhere? Open Settings > Privacy and security > Site settings > ${t} and choose "Sites can ask to use your ${e}". The same page shows which ${e} the browser uses by default.`]},{id:`firefox`,name:`Firefox`,steps:[`Click the crossed-out ${e} sign next to the address, remove "Blocked", reload and choose Allow.`,`Or open Settings > Privacy & Security > Permissions > ${t} > Settings and change the entry for asaandesk.com.`]},{id:`safari`,name:`Safari on a Mac`,steps:[`Choose Safari > Settings > Websites > ${t} and set asaandesk.com to Allow, then reload.`,`If a small ${e} sign in the address bar shows it as muted, click it to switch it back on.`]}]},d=n();function f(e,t){try{let n=window.localStorage.getItem(e);return n==null?t:JSON.parse(n)}catch{return t}}function p(e,t){try{return window.localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}var m=()=>new(window.AudioContext||window.webkitAudioContext),h={start:[[587,80],[880,120]],stop:[[880,80],[587,120]],tick:[[1320,30]],done:[[784,90],[988,90],[1319,180]],pop:[[660,55]]},g=null;function _(e,t=.08){try{g||=m();let n=g;n.state===`suspended`&&n.resume();let r=n.currentTime+.01,i=0,a=(e,t,a,o)=>{let s=n.createOscillator(),c=n.createGain(),l=t/1e3;s.type=a,s.frequency.value=e,c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(o,r+.006),c.gain.exponentialRampToValueAtTime(1e-4,r+l),s.connect(c).connect(n.destination),s.start(r),s.stop(r+l+.02),r+=l+.03,i+=t+30};if(e===`shutter`)a(1900,22,`square`,t*.5),a(1200,34,`square`,t*.4);else for(let[n,r]of h[e])a(n,r,`sine`,t);return new Promise(e=>setTimeout(e,i+20))}catch{return Promise.resolve()}}var v=`asaandesk-tool-sound`;function y(){let[e,t]=(0,i.useState)(!1),n=(0,i.useRef)(!1);return(0,i.useEffect)(()=>{let e=f(v,`on`)===`off`;n.current=e,t(e)},[]),{muted:e,toggle:(0,i.useCallback)(()=>{let e=!n.current;n.current=e,p(v,e?`off`:`on`),t(e),e||_(`pop`)},[]),cue:(0,i.useCallback)(e=>n.current?Promise.resolve():_(e),[])}}function b({muted:e,toggle:t,hint:n=``}){let i=r();return(0,d.jsxs)(`button`,{type:`button`,className:`n2-sound`,"aria-pressed":!e,onClick:t,title:i(`Sound effects`)+n,children:[(0,d.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,"aria-hidden":`true`,children:[(0,d.jsx)(`path`,{d:`M4 9h4l5-4v14l-5-4H4z`,fill:`currentColor`}),e?(0,d.jsx)(`path`,{d:`M16 9l5 6M21 9l-5 6`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`}):(0,d.jsx)(`path`,{d:`M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12`,stroke:`currentColor`,strokeWidth:`2`,fill:`none`,strokeLinecap:`round`})]}),(0,d.jsx)(`span`,{children:i(e?`Sounds off`:`Sounds on`)})]})}function x({label:e,children:t}){let n=r(),[a,o]=(0,i.useState)(!1),s=(0,i.useId)();return(0,d.jsxs)(`span`,{className:`n2-info`,"data-open":a||void 0,children:[(0,d.jsx)(`button`,{type:`button`,"aria-label":n(`About {label}`,{label:n(e)}),"aria-describedby":s,"aria-expanded":a,onClick:e=>{e.preventDefault(),e.stopPropagation(),o(e=>!e)},onKeyDown:e=>{e.key===`Escape`&&o(!1)},onBlur:()=>o(!1),children:`?`}),(0,d.jsx)(`span`,{role:`tooltip`,id:s,className:`n2-tip`,children:typeof t==`string`?n(t):t})]})}function S({label:e,value:t,options:n,onChange:a,info:o,disabled:s}){let c=r(),l=(0,i.useId)();return(0,d.jsxs)(`fieldset`,{className:`n2-field`,disabled:s,children:[(0,d.jsxs)(`legend`,{children:[c(e),o&&(0,d.jsx)(x,{label:e,children:o})]}),(0,d.jsx)(`div`,{className:`n2-seg`,children:n.map(([e,n])=>(0,d.jsxs)(`label`,{className:e===t?`on`:void 0,children:[(0,d.jsx)(`input`,{type:`radio`,name:l,value:e,checked:e===t,onChange:()=>a(e)}),c(n)]},e))})]})}function C({label:e,checked:t,onChange:n,info:i}){let a=r();return(0,d.jsxs)(`div`,{className:`n2-check`,children:[(0,d.jsxs)(`label`,{children:[(0,d.jsx)(`input`,{type:`checkbox`,checked:t,onChange:e=>n(e.target.checked)}),a(e)]}),i&&(0,d.jsx)(x,{label:e,children:i})]})}function w({list:e}){let t=r();return(0,d.jsx)(`ul`,{className:`n2-keys`,"aria-label":t(`Keyboard shortcuts`),children:e.map(([e,n])=>(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`kbd`,{children:e}),` `,t(n)]},e))})}function T({k:e,v:t,info:n}){let i=r();return(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(`dt`,{children:[i(e),n&&(0,d.jsx)(x,{label:e,children:n})]}),(0,d.jsx)(`dd`,{children:typeof t==`string`?i(t):t})]})}function E(){return(0,d.jsx)(`style`,{href:`asaandesk-nt2b`,precedence:`medium`,children:a})}function D(e){let t=e.target;return e.ctrlKey||e.metaKey||e.altKey||e.repeat&&!e.key.startsWith(`Arrow`)||t&&t.tagName===`INPUT`&&e.key.startsWith(`Arrow`)||t&&(/^(TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable||t.tagName===`INPUT`&&!/^(checkbox|radio)$/.test(t.type))||e.key===` `&&t&&/^(BUTTON|SUMMARY|A|INPUT|AUDIO|VIDEO)$/.test(t.tagName)?``:e.key===` `?`space`:e.key.toLowerCase()}function O(e){let t=(0,i.useRef)(e);t.current=e,(0,i.useEffect)(()=>{let e=e=>{let n=D(e);n&&t.current(n)&&e.preventDefault()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[])}function k({title:e,intro:t,os:n,browsers:a,id:c}){let l=r(),[u,f]=(0,i.useState)({os:``,browser:``});(0,i.useEffect)(()=>{f({os:o(navigator.userAgent,navigator.maxTouchPoints),browser:s(navigator.userAgent)})},[]);let p=(e,t)=>e.map(e=>(0,d.jsxs)(`details`,{"data-fix":e.id,children:[(0,d.jsxs)(`summary`,{children:[l(e.name),e.id===t&&(0,d.jsx)(`span`,{className:`n2-mine`,children:l(`your device`)})]}),(0,d.jsx)(`ol`,{children:e.steps.map(e=>(0,d.jsx)(`li`,{children:l(e)},e))})]},e.id));return(0,d.jsxs)(`section`,{className:`n2-card n2-fix`,id:c,"data-os":u.os,children:[(0,d.jsx)(`h2`,{className:`n2-h`,children:l(e)}),(0,d.jsx)(`p`,{className:`n2-sub`,children:l(t)}),(0,d.jsxs)(`div`,{className:`n2-fix-cols`,children:[(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`h3`,{children:l(`1. In the browser`)}),p(a,u.browser)]}),(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`h3`,{children:l(`2. On your device`)}),p(n,u.os)]})]})]})}function A(e){let t=document.getElementById(e);if(!t)return;let n=t.querySelector(`details[data-fix="${t.dataset.os||``}"]`)||t.querySelector(`details`);n&&(n.open=!0);let r=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;(n||t).scrollIntoView({behavior:r?`auto`:`smooth`,block:`center`}),n?.querySelector(`summary`)?.focus({preventScroll:!0})}async function j(e,t){try{return(await navigator.mediaDevices.enumerateDevices()).filter(t=>t.kind===e&&t.deviceId).map((e,n)=>({id:e.deviceId,label:e.label||`${t} ${n+1}`,fallback:!e.label,fallbackNumber:e.label?void 0:n+1}))}catch{return[]}}function M(){return navigator.mediaDevices&&typeof navigator.mediaDevices.getUserMedia==`function`?null:{name:window.isSecureContext?`NoSupport`:`NoHttps`}}function N(e){let t=Math.min(2,window.devicePixelRatio||1),n=Math.max(1,Math.round(e.clientWidth*t)),r=Math.max(1,Math.round(e.clientHeight*t));return(e.width!==n||e.height!==r)&&(e.width=n,e.height=r),{g:e.getContext(`2d`),w:n,h:r,dpr:t}}function P(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),4e3)}async function F(e,t,n){try{let r=new File([e],t,{type:e.type}),i=navigator;if(typeof i.share==`function`&&i.canShare?.({files:[r]}))return await i.share({files:[r],title:n}),`shared`}catch(e){if(e?.name===`AbortError`)return`cancelled`}return P(e,t),`downloaded`}var I=(e,t=`image/png`,n)=>new Promise((r,i)=>e.toBlob(e=>e?r(e):i(Error(`No picture`)),t,n));function L(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}var R=`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;function z(e,t,n,r){let i=document.createElement(`canvas`);i.width=1200,i.height=630;let a=i.getContext(`2d`),o=(e,t,n,r,i,o,s)=>{let c=i;a.fillStyle=s;do a.font=`${o} ${c}px ${R}`,c-=2;while(a.measureText(e).width>r&&c>14);a.fillText(e,t,n)};a.fillStyle=`#f4f9ee`,a.fillRect(0,0,1200,630),a.fillStyle=`#ffffff`,L(a,40,40,1120,550,28),a.fill(),a.strokeStyle=`#d5ddcb`,a.lineWidth=2,L(a,40,40,1120,550,28),a.stroke(),o(e,88,112,1024,30,600,`#3b6e12`),o(t,88,206,1024,64,750,`#1f2a17`);let s=Math.max(1,n.length),c=(1024-(s-1)*20)/s;return n.forEach(([e,t],n)=>{let r=88+n*(c+20);a.fillStyle=`#eef5e4`,L(a,r,262,c,150,20),a.fill(),o(e,r+22,308,c-44,22,600,`#56644a`),o(t,r+22,374,c-44,46,750,`#2c5409`)}),o(r,88,480,1024,24,500,`#56644a`),o(`asaandesk.com`,88,552,600,24,700,`#2c5409`),i}var B=e=>{try{return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}catch{return``}};export{l as C,O as S,u as T,A as _,w as a,F as b,x as c,N as d,j as f,M as g,m as h,k as i,I as l,p as m,b as n,E as o,f as p,T as r,C as s,S as t,B as u,z as v,c as w,y as x,P as y};