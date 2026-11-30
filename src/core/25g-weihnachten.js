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
  /* Geschmückter Baum (SVG): drei Ebenen, Stern, Kugeln und eine Lichterkette in vier Bögen */
  _xmasTree(id) {
    const T = [[100, 120, 22, 250], [100, 70, 40, 175], [100, 30, 55, 110]];
    let svg = `<svg viewBox="0 0 200 290" aria-hidden="true"><defs><linearGradient id="xtg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8a4f"/><stop offset="1" stop-color="#0f3d22"/></linearGradient>
      <radialGradient id="xtb${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect x="91" y="246" width="18" height="30" rx="3" fill="#5b3a22"/>`;
    for (const [x, top, l, b] of T) svg += `<path d="M${x},${top} L${200 - l},${b} Q${x},${b + 12} ${l},${b} Z" fill="url(#xtg${id})"/>`;
    const B = [[78, 100, '#ef4444'], [122, 92, '#fbbf24'], [64, 158, '#e5e7eb'], [112, 150, '#ef4444'], [140, 166, '#fbbf24'], [84, 132, '#fbbf24'], [46, 236, '#ef4444'], [92, 210, '#e5e7eb'], [132, 222, '#ef4444'], [158, 240, '#e5e7eb'], [70, 196, '#fbbf24']];
    for (const [x, y, c] of B) svg += `<circle cx="${x}" cy="${y}" r="6.5" fill="${c}"/><circle cx="${x}" cy="${y}" r="6.5" fill="url(#xtb${id})"/>`;
    const C = ['#fde68a', '#f87171', '#86efac', '#93c5fd', '#fbbf24'], S = [[92, 38], [142, 42], [190, 50], [232, 70]];
    let n = 0;
    for (const [y, hw] of S) {
      const x1 = 100 - hw * .92, x2 = 100 + hw * .92, y1 = y - 10, y2 = y + 8, cx = 100, cy = y + 14;
      svg += `<path class="xtwi" d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}"/>`;
      for (let j = 1; j <= 7; j++, n++) {
        const t = j / 8, px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2, py = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
        svg += `<g class="xtl" style="--c:${C[n % C.length]};animation-delay:-${((n * 1.13) % 3).toFixed(2)}s"><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" class="xth"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.3"/></g>`;
      }
    }
    return svg + `<g class="xts"><circle cx="100" cy="27" r="14" class="xth"/><path d="M100,13 L104,23 L115,24 L106.5,31 L109,42 L100,36 L91,42 L93.5,31 L85,24 L96,23 Z"/></g></svg>`;
  }
  /* Kleiner Baum im Dashboard: Wide in der Leiste unter den Reitern, Handy oben rechts im Begrüßungsfeld */
  _xmasMini(where) { return this._xmasOn() ? `<div class="xt xtm ${where}" aria-hidden="true">${this._xmM || (this._xmM = this._xmasTree('m'))}</div>` : ''; }
  /* Hängende Christbaumkugeln: [x in %, Fadenlänge px, Farbe] */
  _xmasBaubles(L) {
    const C = [['#ef4444', '#7f1d1d'], ['#fbbf24', '#92400e'], ['#e5e7eb', '#64748b'], ['#22c55e', '#14532d']];
    return L.map(([x, len, c], i) => `<div class="xb" style="left:${x}%;--l:${len}px;--k1:${C[c][0]};--k2:${C[c][1]};animation-delay:-${i * 1.7}s"><i></i><b></b></div>`).join('');
  }
  /* Lichterkette: s Girlanden-Bögen mit Durchhang sag (px); die Birnen sitzen genau auf der Kurve */
  _xmasGarland(s, sag) {
    const C = ['#f87171', '#fbbf24', '#4ade80', '#93c5fd', '#fde68a'], per = 5, y0 = 3, bw = 1000 / s;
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
