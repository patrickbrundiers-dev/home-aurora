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
    if (on && this._app) { const g = this._app.querySelector('.bg .xg'); if (g && !g.firstChild) g.innerHTML = this._xmasGarland(WALL_UI ? 6 : 3, 14); }
    return on;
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
