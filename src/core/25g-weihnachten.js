  /* ───────────── Weihnachts-Theme ─────────────
     Läuft automatisch vom 1. Advent (beweglich: vierter Sonntag vor dem 25.12.) bis einschließlich 6. Januar.
     Abschaltbar je Gerät in den Einstellungen (localStorage home-aurora-xmas) oder für alle per YAML `weihnachten: false`. */
  _advent1(y) {
    const xm = new Date(y, 11, 25), w = xm.getDay();
    return new Date(y, 11, 25 - (w || 7) - 21);
  }
  _xmasSeason(d = new Date()) {
    const t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    if (t.getMonth() === 0) return t.getDate() <= 6;
    return t.getMonth() >= 10 && t >= this._advent1(t.getFullYear());
  }
  _xmasPref() { return this._xmPref === '0' || this._xmPref === '1' ? this._xmPref : (this._c?.weihnachten === false ? '0' : 'auto'); }
  _xmasOn() { const p = this._xmasPref(); return p === '1' || (p === 'auto' && this._xmasSeason()); }
  _xmasApply() {
    const on = this._xmasOn();
    if (this._app) this._app.classList.toggle('xmas', on);
    if (this._amb_el) this._amb_el.classList.toggle('xmas', on);
    if (on && this._app) {
      const g = this._app.querySelector('.bg .xg'); if (g && !g.firstChild) g.innerHTML = this._xmasGarland(WALL_UI ? 6 : 3, 14);
      const k = this._app.querySelector('.bg .xk'); if (k && !k.firstChild) k.innerHTML = this._xmasBaubles(WALL_UI ? [[17, 120, 0], [41, 60, 1], [63, 150, 2], [86, 90, 3]] : [[12, 70, 0], [88, 110, 2]]);
    }
    this._app?.classList.toggle('xlit', this._xmasLit());
    return on;
  }
  /* Baum-Lichterkette: folgt dem Schalter der echten Weihnachtsbeleuchtung (xmasLights, Automation „Weihnachtsdeko“).
     Gibt es den Schalter nicht, leuchtet sie immer. */
  _xmasLit() { const e = this._c?.xmasLights, s = e && this._h && this._s(e); return !e || !s || s.state === 'on'; }
  /* Lichterbaum (SVG): angedeuteter Kegel, darum eine Spirale aus warmweißen Lichtern (vorne größer und heller,
     hinten kleiner), oben ein feiner Stern. Die Lichter sind auf drei Gruppen verteilt, damit nur drei Elemente funkeln. */
  _xmasTree(id) {
    let svg = `<svg viewBox="0 0 200 290" aria-hidden="true"><defs><linearGradient id="xtg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5c3a" stop-opacity=".0"/><stop offset=".35" stop-color="#1f5c3a" stop-opacity=".35"/><stop offset="1" stop-color="#0d2e1d" stop-opacity=".55"/></linearGradient>
      <radialGradient id="xtr${id}"><stop offset="0" stop-color="#ffd58a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient></defs>
      <path d="M100,26 L178,252 Q100,268 22,252 Z" fill="url(#xtg${id})"/><path class="xtwi" d="M100,26 L178,252 M100,26 L22,252"/>`;
    const G = ['', '', ''], N = 96, turns = 6.5;
    let back = '', wire = 'M100,34';
    for (let i = 1; i <= N; i++) {
      const t = i / N, r = 6 + 72 * t, a = t * turns * 6.283, x = 100 + r * Math.sin(a), y = 34 + 214 * t + r * .14 * Math.cos(a), z = Math.cos(a);
      wire += ` L${x.toFixed(1)},${y.toFixed(1)}`;
      const rr = (z > 0 ? 1.5 + .9 * z : 1.1 + .3 * (1 + z)).toFixed(2), c = i % 7 === 3 ? '#ffc46b' : '#fff1d0';
      const dot = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(rr * 3.2).toFixed(1)}" class="xth"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr}" fill="${c}" class="xtd"/>`;
      if (z < -.2) back += dot; else G[i % 3] += dot;
    }
    svg += `<path class="xtwi" d="${wire}" style="opacity:.5"/><g class="xtb">${back}</g>` + G.map((g, k) => `<g class="xtl" style="animation-delay:-${k * 1.1}s">${g}</g>`).join('');
    return svg + `<g class="xts"><circle cx="100" cy="24" r="11" fill="url(#xtr${id})" class="xth"/><path d="M100,8 L102.2,21.8 L116,24 L102.2,26.2 L100,40 L97.8,26.2 L84,24 L97.8,21.8 Z"/></g></svg>`;
  }
  /* Kleiner Baum im Dashboard: Wide in der Leiste unter den Reitern, Handy oben rechts im Begrüßungsfeld */
  _xmasMini(where) { return this._xmasOn() ? `<div class="xt xtm ${where}" aria-hidden="true">${this._xmM || (this._xmM = this._xmasTree('m'))}</div>` : ''; }
  /* Hängende Christbaumkugeln: [x in %, Fadenlänge px, Farbe] */
  _xmasBaubles(L) {
    const C = [['#b4232b', '#3f0a0e'], ['#d6a64b', '#4a3210'], ['#cfd6df', '#3b4452'], ['#1f6b4a', '#08261a']];
    return L.map(([x, len, c], i) => `<div class="xb" style="left:${x}%;--l:${len}px;--k1:${C[c][0]};--k2:${C[c][1]};animation-delay:-${i * 1.7}s"><i></i><b></b></div>`).join('');
  }
  /* Lichterkette: s Girlanden-Bögen mit Durchhang sag (px); die Birnen sitzen genau auf der Kurve */
  _xmasGarland(s, sag) {
    const C = ['#fff1d0', '#ffe2a8', '#fff1d0', '#ffc46b', '#fff1d0'], per = 6, y0 = 3, bw = 1000 / s;
    let path = `M0,${y0}`, bulbs = '';
    for (let k = 0; k < s; k++) path += ` Q${(k + .5) * bw},${y0 + 2 * sag} ${(k + 1) * bw},${y0}`;
    for (let k = 0, n = 0; k < s; k++) for (let j = 1; j <= per; j++, n++) {
      const u = j / (per + 1), x = (k + u) / s * 100, y = y0 + 4 * sag * u * (1 - u);
      bulbs += `<i style="left:${x.toFixed(2)}%;top:${(y + 1).toFixed(1)}px;--c:${C[n % C.length]};animation-delay:-${((n * 1.37) % 3.2).toFixed(2)}s"></i>`;
    }
    return `<svg viewBox="0 0 1000 40" preserveAspectRatio="none"><path d="${path}"/></svg>${bulbs}`;
  }
  /* Festtags-Hinweis: Adventssonntage, Countdown bis Heiligabend, Feiertage, Silvester, Neujahr, Dreikönig */
  _xmasMsg(d = new Date()) {
    if (!this._xmasOn()) return '';
    const t = new Date(d.getFullYear(), d.getMonth(), d.getDate()), m = t.getMonth(), day = t.getDate();
    let txt = '', lit = 0;
    if (m === 10 || (m === 11 && day < 24)) {
      const a1 = this._advent1(t.getFullYear()), wk = Math.floor(Math.round((t - a1) / 864e5) / 7);
      lit = Math.max(0, Math.min(4, wk + 1));
      const left = Math.round((new Date(t.getFullYear(), 11, 24) - t) / 864e5);
      if (t < a1) txt = `Noch ${left} Tage bis Heiligabend`;
      else if (t.getDay() === 0) txt = `Schönen ${lit}. Advent`;
      else txt = left === 1 ? 'Morgen ist Heiligabend' : `Noch ${left} Tage bis Heiligabend`;
    } else if (m === 11) {
      txt = day === 24 ? 'Frohe Weihnachten · heute ist Heiligabend' : day <= 26 ? 'Frohe Weihnachten' : day === 31 ? 'Guten Rutsch ins neue Jahr' : 'Schöne Feiertage';
    } else if (m === 0) {
      txt = day === 6 ? 'Heilige Drei Könige' : 'Frohes neues Jahr';
    } else txt = 'Frohe Festtage';
    const cand = lit ? `<span class="xc" aria-hidden="true">${[0, 1, 2, 3].map(i => `<b class="${i < lit ? 'on' : ''}"></b>`).join('')}</span>` : `<span aria-hidden="true">${m === 0 && day < 6 || day === 31 ? '✨' : m === 0 ? '⭐' : '🎄'}</span>`;
    return `<div class="xm">${cand}<span>${txt}</span></div>`;
  }
