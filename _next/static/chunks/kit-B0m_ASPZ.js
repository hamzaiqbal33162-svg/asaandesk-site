import{o as e}from"./rolldown-runtime-C5USp2td.js";import{i as t,r as n}from"./framework-BLNFSw2C.js";import{t as r}from"./workspace-i18n-DKt5c8Uo.js";var i=null;function a(){if(!i||i.state===`closed`){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{i=new e({latencyHint:`interactive`})}catch{return null}s(`playback`)}return i.state!==`running`&&i.resume().catch(()=>{}),i}var o=()=>i;function s(e){try{let t=navigator.audioSession;t&&(t.type=e)}catch{}}var c=e=>Math.min(.5,Math.max(0,e.outputLatency||e.baseLatency||0)),l=null;function u(e){if(l&&l.sampleRate===e.sampleRate)return l;let t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;return l=t,t}function d(e,t){let n=e.createBuffer(1,t.length,e.sampleRate);return n.getChannelData(0).set(t),n}function f(e,t=[659.26,880],n=.16){let r=e.currentTime+.02;t.forEach((t,i)=>{let a=e.createOscillator(),o=e.createGain(),s=r+i*.11;a.type=`sine`,a.frequency.value=t,o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(n,s+.012),o.gain.exponentialRampToValueAtTime(1e-4,s+.42),a.connect(o).connect(e.destination),a.start(s),a.stop(s+.45)})}var p=e(t(),1),m=`
.n3-app{--g:#3b6e12;--gd:#2c5409;--soft:#eef5e4;--line:#d5ddcb;--ink:#1f2a17;--mut:#56644a;--paper:#fbfdf8;--red:#8f3420;padding:clamp(12px,3vw,24px);display:flex;flex-direction:column;gap:18px;color:var(--ink);min-width:0;border-color:var(--line)}
.n3-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;margin:-1px;padding:0;border:0}
.n3-stage{position:relative;border:1px solid var(--line);border-radius:18px;background:var(--paper);padding:clamp(10px,2.4vw,20px);display:flex;flex-direction:column;gap:14px;min-width:0}
.n3-stage.n3-full{border:0;border-radius:0;overflow:auto;justify-content:center;padding:clamp(14px,4vw,48px)}
.n3-fake-full .n3-stage.n3-full{position:fixed;inset:0;z-index:999}
.n3-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
.n3-bar-end{display:flex;flex-wrap:wrap;gap:8px;margin-inline-start:auto}
.n3-btn,.n3-chip,.n3-round,.n3-play,.n3-x{font:inherit;color:var(--ink);background:#fff;border:1px solid var(--line);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px}
.n3-btn{min-height:44px;padding:9px 16px;border-radius:12px;font-size:15px;font-weight:600;line-height:1.2;transition:background .15s,transform .12s}
.n3-btn:hover,.n3-chip:hover,.n3-round:hover,.n3-play:hover{background:#f3f8ec}
.n3-btn:active,.n3-round:active{transform:translateY(1px)}
.n3-primary{background:var(--g);border-color:var(--g);color:#fff;box-shadow:0 6px 14px -8px rgba(44,84,9,.6)}
.n3-primary:hover{background:var(--gd)}
.n3-btn.is-on{background:#fff;border:2px solid var(--gd);color:var(--gd)}
.n3-btn:disabled,.n3-chip:disabled,.n3-stepper button:disabled{opacity:.5;cursor:not-allowed}
.n3-btn kbd,.n3-chip kbd{font:600 11px/1 ui-monospace,Menlo,monospace;border:1px solid currentColor;border-radius:5px;padding:3px 5px;opacity:.75}
.n3-chip{min-height:40px;padding:6px 12px;border-radius:999px;font-size:13px;font-weight:600;line-height:1.1}
.n3-chip[aria-pressed=true],.n3-chip.on{background:var(--soft);border-color:var(--g);color:var(--gd)}
.n3-chip b{font-variant-numeric:tabular-nums;color:var(--gd)}
.n3-mute[aria-checked=false]{color:var(--mut)}
.n3-app :is(button,input,select,summary,.n3-tip):focus-visible{outline:3px solid #3b6e12;outline-offset:2px;box-shadow:none}
.n3-row,.n3-inline,.n3-chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.n3-inline{font-size:14px;line-height:2}
.n3-msg{font-size:13px;color:var(--mut);min-height:20px}
.n3-hint{font-size:12.5px;color:var(--mut);margin:0;line-height:1.5}
.n3-note{font-size:13.5px;line-height:1.6;color:#3f4b36;margin:0}
.n3-panels{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:start}
.n3-panel{border:1px solid var(--line);border-radius:18px;background:#fff;padding:16px;display:flex;flex-direction:column;gap:13px;min-width:0}
.n3-app .n3-h{font-size:17px;line-height:1.3;margin:0;letter-spacing:-.01em}
.n3-h3{font-size:15px;margin:6px 0 0}
.n3-field{position:relative;display:flex;flex-direction:column;gap:6px;min-width:0}
.n3-label{font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:6px}
.n3-check{flex-direction:row;align-items:center;gap:6px}
.n3-check label{display:flex;align-items:center;gap:9px;font-size:14px;font-weight:600;min-height:40px;cursor:pointer}
.n3-check input{width:20px;height:20px;accent-color:var(--g);flex:none}
.n3-tip{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;border:1px solid #9db385;color:var(--gd);font-size:12px;font-weight:700;cursor:help;flex:none;background:#fff}
.n3-tip:is(:hover,:focus)::after{content:attr(data-tip);position:absolute;inset-inline:0;top:100%;margin-top:4px;z-index:20;background:#24321a;color:#fff;font-size:13px;font-weight:500;line-height:1.5;padding:10px 12px;border-radius:10px;white-space:normal;text-align:start}
.n3-select,.n3-text{font:inherit;font-size:15px;min-height:44px;width:100%;min-width:0;border:1px solid #c3cfb5;border-radius:11px;background:#fff;color:var(--ink);padding:8px 11px}
.n3-text{flex:1 1 150px}
.n3-seg{display:flex;flex-wrap:wrap;gap:4px;background:var(--soft);border-radius:12px;padding:4px}
.n3-seg button{flex:1 1 auto;min-height:40px;border:0;border-radius:9px;background:none;font:inherit;font-size:13.5px;font-weight:600;color:var(--ink);padding:6px 10px;cursor:pointer}
.n3-seg button[aria-checked=true]{background:#fff;color:var(--gd);box-shadow:0 1px 3px rgba(44,84,9,.25)}
.n3-stepper{display:inline-flex;align-items:center;border:1px solid #c3cfb5;border-radius:11px;background:#fff;overflow:hidden;vertical-align:middle}
.n3-stepper button{width:38px;min-height:42px;border:0;background:none;font:inherit;font-size:18px;color:var(--gd);cursor:pointer}
.n3-stepper button:hover{background:var(--soft)}
.n3-stepper input{width:52px;border:0;text-align:center;font:inherit;font-weight:700;font-size:15px;min-height:42px;background:none;color:var(--ink);padding:0}
.n3-stepper output{min-width:58px;text-align:center;font-weight:700;font-size:14px}
.n3-unit{font-size:13px;color:var(--mut);padding-inline-end:4px}
.n3-range{display:flex;align-items:center;gap:10px}
.n3-range input,.n3-slider{accent-color:var(--g);flex:1;width:100%;min-width:0;min-height:36px;margin:0;cursor:pointer}
.n3-range output{min-width:46px;text-align:end;font-weight:700;font-size:14px;font-variant-numeric:tabular-nums}
.n3-wide{grid-column:1/-1}
.n3-sub{display:flex;flex-direction:column;gap:9px;border-inline-start:3px solid var(--line);padding-inline-start:12px}
.n3-sub.is-off{opacity:.72}
.n3-table-wrap{overflow-x:auto;max-width:100%}
.n3-table{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}
.n3-table th,.n3-table td{text-align:start;padding:7px 8px;border-bottom:1px solid #e6ecdd}
.n3-table thead th{font-size:12.5px;color:var(--mut)}
.n3-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.n3-stats div{background:var(--soft);border-radius:12px;padding:9px 12px;display:flex;flex-direction:column}
.n3-stats span{font-size:12.5px;color:var(--mut)}
.n3-stats b{font-size:18px;font-variant-numeric:tabular-nums}
.n3-week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;height:92px;align-items:end}
.n3-week div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:100%}
.n3-week i{display:block;width:100%;max-width:26px;background:#8db86a;border-radius:5px 5px 2px 2px}
.n3-week div:last-child i{background:var(--g)}
.n3-week span{font-size:12px;color:var(--mut);height:16px}
.n3-sessions,.n3-favs{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:14px}
.n3-favs{flex-direction:row;flex-wrap:wrap}
.n3-favs li{display:inline-flex;align-items:center}
.n3-sessions small{color:var(--mut)}
.n3-log{min-height:230px}
.n3-x{width:36px;height:36px;border:0;border-radius:50%;background:none;font-size:18px;color:var(--mut)}
.n3-x:hover{background:#f6e9e5;color:var(--red)}
.n3-keys{border-top:1px solid var(--line);padding-top:14px;font-size:13.5px}
.n3-keys ul{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px 16px;color:#3f4b36}
.n3-keys kbd{font:600 12px/1 ui-monospace,Menlo,monospace;border:1px solid #c3cfb5;border-bottom-width:2px;border-radius:6px;padding:4px 7px;background:#fff;color:var(--ink)}
.n3-readout{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;font-size:13.5px;color:var(--mut)}
.n3-readout b{color:var(--ink);font-variant-numeric:tabular-nums}
.n3-state{font-weight:700;color:var(--gd);min-width:96px}
.n3-state.is-quiet{color:#7a4a12}
.n3-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.n3-go{min-height:58px;min-width:min(100%,220px);font-size:19px;font-weight:700;border-radius:16px}
/* metronome */
.n3-lights{display:grid;gap:clamp(3px,1vw,10px);min-height:64px;align-items:center;max-width:760px;width:100%;margin-inline:auto}
.n3-light{position:relative;border:0;background:none;padding:0;min-height:60px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--mut);font-family:inherit;font-weight:600;min-width:0}
.n3-light i{display:block;width:min(38px,86%);aspect-ratio:1;border-radius:50%;border:3px solid #a9bd92;background:#fff;transition:transform .09s,background .09s}
.n3-light span{font-size:12px;line-height:1}
.n3-light.lv2 i{border-color:#5f8a36;background:#e3efd2}
.n3-light.lv3 i{border-color:var(--gd);background:#c4dea3}
.n3-light.lv0 i{border-style:dashed;opacity:.65}
.n3-light.on i{background:var(--g);border-color:var(--gd);transform:scale(1.12)}
.n3-light.on.lv3 i{background:var(--gd)}
.n3-light.on.quiet i{background:#fff;border-color:#7a4a12;border-style:dashed}
.n3-face{display:flex;align-items:center;justify-content:center;gap:clamp(6px,3vw,36px)}
.n3-arm{width:clamp(64px,15vw,128px);height:auto;flex:none;overflow:visible}
.n3-arm-box{fill:#eef5e4;stroke:#bfd0a9;stroke-width:2}
.n3-arm-line,.n3-arm-rod{stroke:#2c5409;stroke-width:3;stroke-linecap:round;fill:none}
.n3-arm-weight,.n3-arm-dot{fill:#3b6e12}
.n3-arm-g{transform-origin:60px 112px;will-change:transform}
.n3-tempo{flex:0 1 460px;min-width:0;text-align:center}
.n3-bpm-row{display:flex;align-items:center;justify-content:center;gap:clamp(3px,1.4vw,10px)}
.n3-round{width:46px;height:46px;border-radius:50%;font-size:20px;font-weight:700;color:var(--gd);flex:none;padding:0}
.n3-round.n3-small{width:42px;height:42px;font-size:14px}
.n3-bpm{display:flex;flex-direction:column;align-items:center;min-width:0}
.n3-bpm input{width:min(3.1ch,150px);font-size:clamp(46px,11vw,84px);line-height:1;font-weight:800;letter-spacing:-.03em;text-align:center;border:0;background:none;color:var(--gd);padding:0;font-family:inherit;font-variant-numeric:tabular-nums;border-radius:12px;min-height:60px}
.n3-bpm span{font-size:12.5px;font-weight:700;color:var(--mut);letter-spacing:.12em}
.n3-mark{margin:4px 0 2px;font-size:15px;min-height:24px;color:var(--mut)}
.n3-mark b{color:var(--ink);font-size:18px}
.n3-slider-ends{display:flex;justify-content:space-between;font-size:12px;color:var(--mut);margin-top:-6px}
.n3-tap{min-height:58px;min-width:150px;flex-direction:column;gap:2px;border-radius:16px;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.n3-tap small{font-size:12px;font-weight:500;color:var(--mut);min-height:15px;font-variant-numeric:tabular-nums}
.n3-flash{position:absolute;inset:0;border-radius:inherit;background:#cde5ae;opacity:0;pointer-events:none}
@keyframes n3-flash{from{opacity:.75}to{opacity:0}}
.n3-flash.go{animation:n3-flash .22s ease-out}
.n3-stage>*:not(.n3-flash){position:relative}
.n3-full .n3-bpm input{font-size:clamp(80px,20vw,200px);width:3.1ch;min-height:0}
/* tuner */
.n3-pick{display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:600;color:var(--mut);flex:1 1 190px;max-width:320px;min-width:0}
.n3-tuner .n3-bar-end{align-self:flex-end}
.n3-meter{display:flex;flex-direction:column;align-items:center;position:relative}
.n3-gauge{width:min(100%,440px);height:auto;overflow:visible}
.n3-gauge text{font-size:11px;fill:#56644a;font-weight:600}
.n3-arc{fill:none;stroke:#d5ddcb;stroke-width:9;stroke-linecap:round}
.n3-arc-ok{fill:none;stroke:#8db86a;stroke-width:9}
.n3-tick{stroke:#8a987b;stroke-width:1.5}
.n3-needle{transform-origin:160px 172px;transition:transform .12s linear}
.n3-needle.is-still{transition:none}
.n3-needle path{fill:#56644a}
.n3-hub{fill:#1f2a17}
.n3-meter.is-in .n3-needle path{fill:#3b6e12}
.n3-meter.is-in .n3-arc-ok{stroke:#3b6e12}
.n3-meter:is(.is-low,.is-high) .n3-needle path{fill:#8f3420}
.n3-meter.is-held :is(.n3-note,.n3-needle){opacity:.5}
.n3-meter .n3-note{font-size:clamp(64px,15vw,104px);font-weight:800;line-height:1;letter-spacing:-.04em;min-height:1em;margin-top:-6px;color:var(--ink)}
.n3-meter .n3-note sub{font-size:.32em;font-weight:700;letter-spacing:0;color:var(--mut);vertical-align:baseline}
.n3-meter.is-in .n3-note b{color:var(--g)}
.n3-advice{font-size:17px;font-weight:700;margin:4px 0 8px;min-height:50px;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.4}
.n3-meter.is-in .n3-advice{color:var(--g)}
.n3-meter:is(.is-low,.is-high) .n3-advice{color:var(--red)}
.n3-nums{display:flex;flex-wrap:wrap;gap:4px 22px;justify-content:center;font-size:13.5px;color:var(--mut)}
.n3-nums b{color:var(--ink);font-variant-numeric:tabular-nums;display:inline-block;min-width:66px}
.n3-level{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mut);max-width:420px;width:100%;margin-inline:auto}
.n3-level i{flex:1;height:8px;border-radius:5px;background:#e6ecdd;overflow:hidden}
.n3-level em{display:block;height:100%;width:0;background:#3b6e12;border-radius:5px;transition:width .08s linear}
.n3-level .is-low em{background:#a9bd92}
.n3-problem{margin:0;background:#fbf0ec;border:1px solid #e3c4ba;color:#6f2716;border-radius:12px;padding:12px 14px;font-size:14.5px;line-height:1.6}
.n3-strings-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;font-size:14px;color:var(--mut);min-height:42px}
.n3-strings-head b{color:var(--ink);margin-inline-start:auto}
.n3-strings{display:grid;gap:clamp(4px,1.2vw,10px);grid-template-columns:repeat(var(--n,6),minmax(0,1fr))}
.n3-string{display:flex;flex-direction:column;gap:5px;min-width:0}
.n3-string-b{position:relative;font:inherit;border:1px solid var(--line);border-radius:14px;background:#fff;padding:8px 2px 7px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;color:var(--ink);min-height:92px;min-width:0}
.n3-string-b small{font-size:12px;color:var(--mut)}
.n3-string-b b{font-size:clamp(19px,4.8vw,26px);line-height:1.1}
.n3-string-b sub{font-size:.5em;color:var(--mut);vertical-align:baseline}
.n3-wire{display:block;width:78%;background:#9aa78b;border-radius:3px}
.n3-string-b>span{font-size:12px;color:var(--mut);font-variant-numeric:tabular-nums}
.n3-string-b em{position:absolute;inset-block-start:5px;inset-inline-end:6px;font-style:normal;font-weight:800;color:var(--g);opacity:0}
.n3-string.on .n3-string-b{border-color:var(--gd);box-shadow:0 0 0 2px var(--gd)}
.n3-string.on .n3-wire{background:var(--g)}
.n3-string.done .n3-string-b{background:#e3efd2}
.n3-string.done em{opacity:1}
.n3-string.locked .n3-string-b{border-style:dashed}
.n3-play{min-height:40px;border-radius:11px;font-size:16px;color:var(--gd)}
.n3-play[aria-pressed=true]{background:var(--g);color:#fff;border-color:var(--g)}
.n3-done{margin:0;min-height:24px;font-weight:700;color:var(--g);font-size:14.5px;line-height:1.6}
.n3-pipe-b{justify-content:center;border-radius:12px;min-height:48px;font-size:16px}
.n3-pipe{display:flex;flex-direction:column;gap:8px}
.n3-trail{font-size:12px;color:var(--mut);display:flex;flex-direction:column;gap:4px}
.n3-trail canvas{display:block;width:100%;height:64px;border-radius:10px;background:#f1f5ea}
.n3-private{text-align:center}
.n3-custom{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;font-size:13px;color:var(--mut)}
.n3-custom label{display:flex;flex-direction:column;gap:4px}
@keyframes n3-ring{25%{transform:translateY(-1.5px)}75%{transform:translateY(1.5px)}}
/* piano */
.np-octs{flex:0 0 auto}
.np-stage .n3-pick:first-child{max-width:220px}
.np-info{display:flex;align-items:center;gap:12px;background:var(--soft);border-radius:12px;padding:8px 14px;min-height:56px;min-width:0}
.np-chord{font-size:24px;font-weight:800;color:var(--gd);min-width:64px;line-height:1.1}
.np-held{flex:1;font-size:14px;line-height:1.4;min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.np-pedal{font-size:12px;font-weight:700;color:var(--mut);border:1px solid #c3cfb5;border-radius:999px;padding:4px 10px;background:#fff}
.np-pedal.on{background:var(--g);color:#fff;border-color:var(--g)}
.np-board{display:flex;flex-wrap:wrap-reverse;background:#2a3122;border-radius:12px;padding:8px 6px 6px;row-gap:8px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.np-oct{position:relative;flex:1 1 200px;height:clamp(150px,22vw,230px);min-width:0}
.np-k{position:absolute;top:0;margin:0;padding:0;border:0;font:inherit;cursor:pointer;touch-action:none;overflow:visible}
.np-w{height:100%;background:#fdfdfb;border-inline-end:1px solid #b9c1ae;border-radius:0 0 7px 7px;color:#3f4b36;z-index:1;box-shadow:inset 0 -5px 0 #e1e5d8}
.np-b{height:62%;background:#20261a;border-radius:0 0 5px 5px;color:#fff;z-index:2;box-shadow:inset 0 -5px 0 #3d4633}
.np-k span{position:absolute;inset-inline:0;bottom:12px;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:clamp(11px,1.25vw,13px);line-height:1.1;pointer-events:none}
.np-b span{bottom:9px;font-size:clamp(9px,1vw,11px)}
.np-k b{font-weight:700}
.np-k em{font-style:normal;font-weight:600;color:#46533b}
.np-b em{color:#cde5ae}
.np-k i{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
.np-w.mk i{background:#e3efd2}.np-w.rt i{background:#c4dea3}
.np-b.mk i{background:#4d6d2c}.np-b.rt i{background:#6f9b42}
.np-w:is([data-down],[data-play]){background:#b7d695;box-shadow:inset 0 -2px 0 #8db86a}
.np-b:is([data-down],[data-play]){background:#3b6e12;box-shadow:inset 0 -2px 0 #2c5409}
.np-w:is([data-down],[data-play],[data-hit],[data-bad]) em{color:#1f2a17}.np-b:is([data-down],[data-play]) em{color:#fff}
.np-k:is([data-down],[data-play]) i{background:none}
.np-w[data-next]{box-shadow:inset 0 0 0 4px #3b6e12}.np-b[data-next]{box-shadow:inset 0 0 0 3px #a6d36f}
.np-k[data-bad]{background:#d9937f}
.np-k[data-hit=perfect]{background:#8db86a}
.n3-app .np-k:focus-visible{z-index:3;outline-color:#8db86a}
@media(max-width:719px){.np-auto{display:none}.np-oct{height:158px;flex-basis:236px}}
@media(min-width:720px){.np-turn{display:none}}
@media(orientation:landscape) and (max-height:520px){.np-oct{height:min(46vh,190px);flex-basis:150px}.np-auto{display:block}.np-turn{display:none}}
.np-turn{font-size:12.5px;color:var(--mut);margin:0;text-align:center}
.np-board.is-full .np-oct{height:clamp(170px,40vh,420px)}
.np-lane{display:block;width:100%;height:190px;border-radius:12px;background:#f1f5ea}
.np-recbtn i{width:13px;height:13px;border-radius:50%;background:#a8341c}
.np-recbtn.is-on i{border-radius:2px}
.np-time{font-size:13.5px;color:var(--mut);min-width:112px}
.np-time b{color:var(--ink);font-variant-numeric:tabular-nums;font-size:16px}
.np-learn{grid-column:1/-1}
.np-songs{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(min(100%,190px),1fr));max-height:248px;overflow:auto;padding:3px;align-content:start}
.np-song{font:inherit;text-align:start;border:1px solid var(--line);background:#fff;border-radius:12px;padding:9px 12px;cursor:pointer;display:flex;flex-direction:column;gap:3px;color:var(--ink);min-height:58px}
.np-song b{font-size:14px;line-height:1.3}
.np-song small{font-size:12.5px;color:var(--mut)}
.np-song span{color:#7a4a12;letter-spacing:.06em}
.np-song[aria-pressed=true]{border-color:var(--g);background:var(--soft)}
.np-song:disabled{cursor:not-allowed}
.np-lesson{display:flex;flex-direction:column;gap:12px;min-width:0}
.np-two{display:flex;flex-wrap:wrap;gap:8px 22px;align-items:flex-end}
.np-two>.n3-field{flex:1 1 170px}
.np-progress{font-size:14px;font-weight:600;color:var(--gd);font-variant-numeric:tabular-nums}
.np-ribbon{list-style:none;margin:0;padding:0;display:flex;gap:6px;overflow:hidden;min-height:62px}
.np-ribbon li{flex:0 0 56px;border:1px solid var(--line);border-radius:10px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 2px;gap:2px}
.np-ribbon li.now{background:var(--g);border-color:var(--g);color:#fff}
.np-ribbon b{font-size:16px}
.np-ribbon sub{font-size:.65em;vertical-align:baseline}
.np-ribbon em{font-style:normal;font-size:12.5px;color:var(--mut)}
.np-ribbon .now em{color:#e3efd2}
.np-result{background:var(--soft);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:5px}
.np-result p{margin:0}
.np-result b{font-size:30px;color:var(--gd)}
.np-result em{font-style:normal;font-weight:700;color:#7a4a12}
.np-stars{font-size:30px;line-height:1;color:#7a4a12;letter-spacing:.08em}
.np-recs li{display:flex;align-items:center;gap:8px}
.np-recs .n3-text{min-width:0;flex:1 1 90px}
/* page text */
.n3-page .crumbs{margin-bottom:14px}
.n3-page .tool-badges{margin:12px 0 18px}
.n3-guide{display:grid;gap:28px;margin:42px 0;grid-template-columns:minmax(0,1fr)}
@media(min-width:980px){.n3-guide{grid-template-columns:230px minmax(0,1fr)}.n3-toc{position:sticky;top:90px;align-self:start}}
.n3-toc{border:1px solid #d5ddcb;border-radius:16px;background:#fff;padding:16px 18px;font-size:14px}
.n3-toc ul{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:2px}
.n3-toc a{color:#2c5409;text-decoration:none;display:block;padding:5px 0;line-height:1.4}
.n3-toc a:hover{text-decoration:underline}
.n3-article{background:#fff;border:1px solid #d5ddcb;border-radius:18px;padding:clamp(18px,3.4vw,38px);min-width:0;color:#1f2a17;overflow-wrap:break-word}
.n3-article h2{font-size:clamp(21px,2.6vw,27px);line-height:1.25;letter-spacing:-.02em;margin:38px 0 12px;scroll-margin-top:90px}
.n3-article section:first-child h2{margin-top:0}
.n3-article h3{font-size:18px;margin:22px 0 6px}
.n3-article :is(p,li){font-size:16px;line-height:1.75;color:#2f3a27}
.n3-article p{margin:0 0 12px;max-width:76ch}
.n3-article :is(ol,ul){margin:0 0 14px;padding-inline-start:24px;max-width:76ch}
.n3-article li{margin-bottom:7px}
.n3-article a{color:#2c5409;font-weight:600;text-underline-offset:2px}
.n3-article .n3-table-wrap{border:1px solid #d5ddcb;border-radius:14px;margin:0 0 16px}
.n3-article .n3-table{font-size:15px}
.n3-article .n3-table :is(th,td){padding:9px 12px}
.n3-article .n3-table thead th{background:#eef5e4;color:#1f2a17}
.n3-article details{border-top:1px solid #d5ddcb;padding:4px 0}
.n3-article summary{cursor:pointer;font-weight:700;font-size:16px;line-height:1.5;padding:11px 0}
@media(prefers-reduced-motion:no-preference){.n3-string.on .n3-wire{animation:n3-ring .09s linear infinite}}
@media(prefers-reduced-motion:reduce){.n3-light i,.n3-btn,.n3-level em,.n3-needle{transition:none}.n3-light.on i{transform:none}.n3-flash.go{animation:none}.n3-arm-g{transform:none!important}}
@media(max-width:520px){.n3-round.n3-small{display:none}.n3-arm{display:none}.n3-round{width:52px;height:52px}.n3-go{flex:1 1 100%}.n3-tap{flex:1 1 100%}.n3-pick{flex:1 1 100%;max-width:none}.n3-bar-end{width:100%;justify-content:space-between;margin:0}.np-octs{flex:0 1 auto}.np-stage .n3-pick:first-child{max-width:none}.n3-stage{gap:10px}}
`,h=n();function g(){return(0,h.jsx)(`style`,{href:`asaandesk-nt3a`,precedence:`medium`,children:m})}function _(e){let t=(0,p.useRef)(e);return(0,p.useEffect)(()=>{t.current=e}),t}function v(e){try{let t=window.localStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}}function y(e,t){try{t===null?window.localStorage.removeItem(e):window.localStorage.setItem(e,JSON.stringify(t))}catch{}}var b=`ad-n3-muted`;function x(e){let[t,n]=(0,p.useState)(!1);return(0,p.useEffect)(()=>{n(v(b+`-`+e)===!0)},[e]),[t,(0,p.useCallback)(()=>n(t=>(y(b+`-`+e,!t),!t)),[e])]}function S({muted:e,onToggle:t,hint:n}){let i=r();return(0,h.jsxs)(`button`,{type:`button`,className:`n3-chip n3-mute`,role:`switch`,"aria-checked":!e,onClick:t,title:i(n),children:[(0,h.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,"aria-hidden":`true`,children:[(0,h.jsx)(`path`,{d:`M4 9h4l5-4v14l-5-4H4z`,fill:`currentColor`}),e?(0,h.jsx)(`path`,{d:`M16 9l5 6M21 9l-5 6`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`}):(0,h.jsx)(`path`,{d:`M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12`,stroke:`currentColor`,strokeWidth:`2`,fill:`none`,strokeLinecap:`round`})]}),(0,h.jsx)(`span`,{children:i(e?`Sound off`:`Sound on`)})]})}function C(){let[e,t]=(0,p.useState)(!1);return(0,p.useEffect)(()=>{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`);if(!e)return;t(e.matches);let n=()=>t(e.matches);return e.addEventListener?.(`change`,n),()=>e.removeEventListener?.(`change`,n)},[]),e}function w(e){let t=e;return!t||!t.tagName||t.tagName===`INPUT`&&/^(checkbox|radio|button)$/.test(t.type)?!1:/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable}function T(e,t=[]){let n=_({map:e,repeat:t});(0,p.useEffect)(()=>{let e=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented||w(e.target))return;let t=e.key.length===1?e.key.toLowerCase():e.key,r=(e.shiftKey&&e.key.length>1?`Shift+`:``)+t,i=e.target?.tagName;if((t===` `||t===`Enter`)&&(i===`BUTTON`||i===`A`||i===`SUMMARY`))return;let a=n.current.map[r];a&&(e.preventDefault(),!(e.repeat&&!n.current.repeat.includes(r))&&a(e))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[n])}function E({items:e}){let t=r();return(0,h.jsxs)(`div`,{className:`n3-keys`,children:[(0,h.jsx)(`b`,{children:t(`Keyboard`)}),(0,h.jsx)(`ul`,{children:e.map(([e,n])=>(0,h.jsxs)(`li`,{children:[(0,h.jsx)(`kbd`,{children:e}),` `,t(n)]},e))})]})}function D(e){let[t,n]=(0,p.useState)(!1),[r,i]=(0,p.useState)(!1);(0,p.useEffect)(()=>{let t=()=>n(!!document.fullscreenElement&&document.fullscreenElement===e.current);return document.addEventListener(`fullscreenchange`,t),()=>document.removeEventListener(`fullscreenchange`,t)},[e]),(0,p.useEffect)(()=>{if(!r)return;document.documentElement.classList.add(`n3-fake-full`);let e=e=>{e.key===`Escape`&&i(!1)};return window.addEventListener(`keydown`,e),()=>{document.documentElement.classList.remove(`n3-fake-full`),window.removeEventListener(`keydown`,e)}},[r]);let a=(0,p.useCallback)(()=>{let t=e.current;if(t){if(r){i(!1);return}if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});return}t.requestFullscreen?t.requestFullscreen().catch(()=>i(!0)):i(!0)}},[e,r]);return[t||r,a]}function O(e){let[t,n]=(0,p.useState)(!1);return(0,p.useEffect)(()=>{let t=navigator.wakeLock;if(!e||!t)return;let r=null,i=!1,a=()=>{document.visibilityState===`visible`&&!i&&t.request(`screen`).then(e=>{i?e.release().catch(()=>{}):(r=e,n(!0))}).catch(()=>n(!1))};return a(),document.addEventListener(`visibilitychange`,a),()=>{i=!0,document.removeEventListener(`visibilitychange`,a),r?.release().catch(()=>{}),n(!1)}},[e]),t}function k(e,t){let n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),4e3)}async function A(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}function j(e){let t=document.createElement(`canvas`);t.width=1200,t.height=630;let n=t.getContext(`2d`),r=(e,t)=>`${e} ${t}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;n.fillStyle=`#eef5e4`,n.fillRect(0,0,1200,630),n.fillStyle=`#ffffff`,n.beginPath(),n.roundRect?.(50,50,1100,530,30),n.fill(),n.fillStyle=`#3b6e12`,n.beginPath(),n.roundRect?.(50,50,14,530,7),n.fill(),n.fillStyle=`#56644a`,n.font=r(600,30),n.fillText(e.kicker,110,138),n.fillStyle=`#2c5409`,n.font=r(800,e.big.length>14?92:132),n.fillText(e.big,106,290,1e3);let i=356;e.sub&&(n.fillStyle=`#1f2a17`,n.font=r(600,38),n.fillText(e.sub,110,i,1e3),i+=62),n.fillStyle=`#3f4b36`,n.font=r(500,31);for(let t of e.lines.slice(0,3))n.fillText(t,110,i,1e3),i+=48;return n.fillStyle=`#3b6e12`,n.font=r(700,28),n.fillText(`AsaanDesk`,110,545),n.fillStyle=`#56644a`,n.font=r(500,26),n.textAlign=`right`,n.fillText(e.foot,1110,545),t}var M=e=>new Promise(t=>e.toBlob(t,`image/png`));function N({make:e,name:t,text:n}){let i=r(),[a,o]=(0,p.useState)(``),s=async()=>{let t=e();return t?M(j(t)):(o(i(`Nothing to share yet.`)),null)};return(0,h.jsxs)(`div`,{className:`n3-row n3-share`,children:[(0,h.jsx)(`button`,{type:`button`,className:`n3-btn`,onClick:async()=>{let e=await s();e&&(k(t,e),o(i(`Saved: {name}`,{name:t})))},children:i(`Save result image`)}),(0,h.jsx)(`button`,{type:`button`,className:`n3-btn`,onClick:async()=>{let e=await s();if(!e)return;let r=new File([e],t,{type:`image/png`});if(typeof navigator.share!=`function`){k(t,e),o(i(`This browser cannot share, so the image was saved: {name}`,{name:t}));return}try{navigator.canShare?.({files:[r]})?await navigator.share({files:[r],title:n,text:n}):await navigator.share({title:n,text:n,url:location.href}),o(``)}catch{}},children:i(`Share`)}),(0,h.jsx)(`span`,{className:`n3-msg`,role:`status`,children:a})]})}function P({text:e}){let t=r()(e);return(0,h.jsx)(`span`,{className:`n3-tip`,tabIndex:0,role:`note`,"aria-label":t,"data-tip":t,children:`?`})}function F({label:e,tip:t,children:n,wide:i}){let a=r()(e);return(0,h.jsxs)(`div`,{className:`n3-field`+(i?` n3-wide`:``),role:`group`,"aria-label":a,children:[(0,h.jsxs)(`span`,{className:`n3-label`,children:[a,t&&(0,h.jsx)(P,{text:t})]}),n]})}function I({label:e,value:t,onChange:n,options:i,id:a}){let o=r();return(0,h.jsx)(`select`,{className:`n3-select`,"aria-label":o(e),id:a,value:t,onChange:e=>n(e.target.value),children:i.map(([e,t])=>(0,h.jsx)(`option`,{value:e,children:o(t)},e))})}function L({label:e,value:t,onChange:n,options:i}){let a=r(),o=e=>{n(i[(i.findIndex(([e])=>e===t)+e+i.length)%i.length][0])};return(0,h.jsx)(`div`,{className:`n3-seg`,role:`radiogroup`,"aria-label":a(e),onKeyDown:e=>{let t=e.key===`ArrowRight`||e.key===`ArrowDown`?1:e.key===`ArrowLeft`||e.key===`ArrowUp`?-1:0;if(!t)return;e.preventDefault(),e.stopPropagation(),o(t);let n=e.currentTarget;requestAnimationFrame(()=>n.querySelector(`[aria-checked=true]`)?.focus())},children:i.map(([e,r])=>(0,h.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":t===e,tabIndex:t===e?0:-1,onClick:()=>n(e),children:a(r)},e))})}function R({label:e,value:t,min:n,max:i,step:a=1,unit:o,onChange:s}){let c=r(),l=c(e),[u,d]=(0,p.useState)(null),f=e=>s(Math.min(i,Math.max(n,Number.isFinite(e)?e:t)));return(0,h.jsxs)(`span`,{className:`n3-stepper`,children:[(0,h.jsx)(`button`,{type:`button`,"aria-label":c(`Less: {label}`,{label:l}),disabled:t<=n,onClick:()=>f(t-a),children:`−`}),(0,h.jsx)(`input`,{type:`text`,inputMode:`decimal`,"aria-label":l,value:u??String(t),onChange:e=>d(e.target.value),onBlur:()=>{u!==null&&(f(parseFloat(u.replace(`,`,`.`))),d(null))},onKeyDown:e=>{e.key===`Enter`&&e.target.blur()}}),o&&(0,h.jsx)(`span`,{className:`n3-unit`,children:c(o)}),(0,h.jsx)(`button`,{type:`button`,"aria-label":c(`More: {label}`,{label:l}),disabled:t>=i,onClick:()=>f(t+a),children:`+`})]})}function z({checked:e,onChange:t,label:n,tip:i}){let a=r();return(0,h.jsxs)(`div`,{className:`n3-field n3-check`,children:[(0,h.jsxs)(`label`,{children:[(0,h.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,a(n)]}),i&&(0,h.jsx)(P,{text:i})]})}function B({label:e,value:t,min:n,max:i,step:a,onChange:o,text:s}){let c=r(),l=c(e),u=c(s);return(0,h.jsxs)(`span`,{className:`n3-range`,children:[(0,h.jsx)(`input`,{type:`range`,"aria-label":l,"aria-valuetext":u,min:n,max:i,step:a,value:t,onChange:e=>o(Number(e.target.value))}),(0,h.jsx)(`output`,{children:u})]})}function V({title:e,children:t,className:n=``}){let i=r()(e);return(0,h.jsxs)(`section`,{className:`n3-panel `+n,"aria-label":i,children:[(0,h.jsx)(`h2`,{className:`n3-h`,children:i}),t]})}export{a as C,u as D,c as E,s as O,O as S,o as T,D as _,B as a,x as b,N as c,R as d,A as f,y as g,v as h,V as i,d as k,g as l,w as m,F as n,L as o,k as p,S as r,I as s,z as t,E as u,T as v,f as w,C as x,_ as y};