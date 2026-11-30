/* ───────────── Weihnachts-Theme (1. Advent bis 6. Januar) ─────────────
   Nur wirksam, solange .app die Klasse xmas trägt (_xmasApply). Farben bleiben dezent: die Glas-Karten
   und alle Texte behalten ihre Kontraste, nur Hintergrund, Logo, Lichterkette und ein Festtags-Hinweis ändern sich. */
const CSSX = `
.app.xmas[data-tod]{--b1:rgba(220,38,38,.34);--b2:rgba(22,163,74,.36);--b3:rgba(251,191,36,.26);--b4:rgba(190,24,93,.26)}
.app.xmas[data-tod=night]{--bg0:#070b12}.app.xmas[data-tod=dusk]{--bg0:#120a14}.app.xmas[data-tod=day]{--bg0:#0a1420}
.app.xmas.light[data-tod]{--bg0:#f3efe9;--b1:rgba(220,38,38,.14);--b2:rgba(22,163,74,.16);--b3:rgba(251,191,36,.18);--b4:rgba(190,24,93,.1)}
/* Logo wird zur Christbaumkugel */
.app.xmas .logo{background:conic-gradient(from 210deg,#8a6a2f,#f1d58f,#b48a3c,#f1d58f,#8a6a2f);box-shadow:0 0 24px rgba(214,166,75,.35);animation:none}
.app.xmas .logo::before{background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0,rgba(255,255,255,.3) 12%,transparent 26%),radial-gradient(circle at 45% 40%,#b4232b,#3f0a0e 80%);box-shadow:inset -2px -3px 6px rgba(0,0,0,.5)}
/* Lichterkette oben (liegt hinter dem Inhalt) */
.xg{position:absolute;top:0;left:0;right:0;height:40px;pointer-events:none;display:none}
.app.xmas .xg{display:block}
.xg svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.xg path{fill:none;stroke:rgba(var(--wh),.22);stroke-width:1.2;vector-effect:non-scaling-stroke}
.xg i{position:absolute;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--c);box-shadow:0 0 4px 1px var(--c),0 0 12px 3px rgba(255,200,120,.35);opacity:.9;animation:xtw 3.2s ease-in-out infinite alternate}
@keyframes xtw{0%{opacity:.95}100%{opacity:.35}}
.app.xmas.light .xg i{box-shadow:0 0 5px var(--c)}
/* Festtags-Hinweis unter dem Datum */
.xm{display:inline-flex;align-items:center;gap:7px;margin-top:7px;font-size:13px;font-weight:500;color:#fcd34d;letter-spacing:.01em}
.app.light .xm{color:#b45309}
.xm .xc{display:inline-flex;gap:3px;align-items:flex-end}.xm .xc b{width:4px;height:11px;border-radius:2px;background:rgba(var(--wh),.22);position:relative}
.xm .xc b.on{background:#fde68a}.xm .xc b.on::after{content:"";position:absolute;left:0;top:-6px;width:4px;height:5px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#fb923c;box-shadow:0 0 6px #fbbf24}
.app.light .xm .xc b{background:rgba(15,23,42,.18)}.app.light .xm .xc b.on{background:#f59e0b}
/* Bildschirmschoner */
.amb.xmas{background:radial-gradient(70% 55% at 15% 105%,rgba(22,163,74,.2),transparent 70%),radial-gradient(70% 55% at 85% 105%,rgba(220,38,38,.2),transparent 70%),radial-gradient(120% 100% at 50% 0%,#141a2e,#04060c 70%)}
.amb .xg{display:block;height:64px}.amb .xg i{width:5px;height:5px;margin-left:-2.5px;animation-duration:4.5s}
.amb .xm{font-size:clamp(15px,2.2vw,20px);margin-top:0}.amb .xm .xc b{width:5px;height:14px}.amb .xm .xc b.on::after{width:5px}
/* Geschmückter Baum (Leiste/Begrüßungsfeld, groß im Bildschirmschoner) und hängende Kugeln */
.xt,.xk{display:none;position:absolute;pointer-events:none}
.app.xmas .xk,.app.xmas .xt{display:block}
.xtm{position:relative;flex:none}
.xtm.xtmn{width:58px;height:84px;margin:0 auto 10px}
.xtm.xtmh{position:absolute;top:16px;right:16px;width:76px;height:110px;z-index:1}
.app.xmas.light .xtm .xtwi{stroke:rgba(15,23,42,.2)}
.xt svg{width:100%;height:100%;overflow:visible}
.xt .xtwi{fill:none;stroke:rgba(255,236,200,.14);stroke-width:.6}
.xt .xtd{opacity:.35;filter:saturate(.2)}.xt .xth{fill:#ffcf7a;opacity:0}.xt .xtb .xtd{opacity:.2}
.xt .xts path{fill:#8a7a5a}
.app.xlit .xt .xtd,.amb .xt.on .xtd{opacity:1;filter:none}.app.xlit .xt .xtb .xtd,.amb .xt.on .xtb .xtd{opacity:.45}
.app.xlit .xt .xth,.amb .xt.on .xth{opacity:.16}.app.xlit .xt .xtb .xth,.amb .xt.on .xtb .xth{opacity:.06}
.app.xlit .xt .xtl,.amb .xt.on .xtl{animation:xtw 3.4s ease-in-out infinite alternate}
.app.xlit .xt .xts path,.amb .xt.on .xts path{fill:#fff4d6}.app.xlit .xt .xts .xth,.amb .xt.on .xts .xth{opacity:.45}
.xk{inset:0 0 auto 0;height:0}
.xb{position:absolute;top:0;width:22px;margin-left:-11px;transform-origin:50% 0;animation:xsw 7s ease-in-out infinite alternate}
.xb i{display:block;width:1px;height:var(--l);margin:0 auto;background:linear-gradient(rgba(214,166,75,0),rgba(214,166,75,.5))}
.xb b{display:block;position:relative;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0,rgba(255,255,255,.35) 9%,transparent 22%),radial-gradient(circle at 65% 78%,rgba(255,255,255,.18),transparent 35%),radial-gradient(circle at 45% 40%,var(--k1) 0,var(--k2) 78%,#000 100%);opacity:.7;box-shadow:inset -3px -4px 8px rgba(0,0,0,.45),0 8px 20px -8px var(--k1)}
.xb b::before{content:"";position:absolute;left:7px;top:-4px;width:8px;height:5px;border-radius:2px 2px 1px 1px;background:linear-gradient(90deg,#8a6a2f,#f1d58f,#8a6a2f)}
@keyframes xsw{0%{transform:rotate(-4deg)}100%{transform:rotate(4deg)}}
.amb .xt,.amb .xk{display:block}.app .amb .xt{left:1.5vw;right:auto;top:auto;bottom:0;height:min(46vh,370px);aspect-ratio:200/290;opacity:.5}
.amb .xb b{opacity:.85}
`;
