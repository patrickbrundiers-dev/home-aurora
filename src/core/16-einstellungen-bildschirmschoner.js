  /* ───────────── v5: Einstellungen ───────────── */
  _setRow() { return `<button class="xr" data-act="settings"><div class="ico">${ic('cog', 19)}</div><div><div class="t">Darstellung &amp; Modi</div><div class="s">${{ dark: 'Dunkel', light: 'Hell', auto: 'Automatisch' }[this._themePref || this._c.theme] || 'Dunkel'}${WALL_UI && this._ambMin() ? ' · Ambient nach ' + this._ambMin() + ' Min.' : ''}</div></div></button>`; }
  _ambRow() { if (!WALL_UI) return ''; return `<button class="xr" data-act="ambient"><div class="ico">${ic('expand', 19)}</div><div><div class="t">Wandtablet-Modus</div><div class="s">Uhr &amp; Überblick, tippen zum Beenden</div></div></button>`; }
  _sSet() {
    const th = this._themePref || this._c.theme || 'dark', am = String(this._ambMin());
    const seg = (act, cur, items) => `<div class="seg wide">${items.map(x => `<button class="${cur === x[0] ? 'on' : ''}" data-act="${act}" data-m="${x[0]}">${x[1]}</button>`).join('')}</div>`;
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('cog', 24)}</div><div><h2>Darstellung &amp; Modi</h2><p>Home Aurora v5.2 · Build pz49</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="lab2">DESIGN</div>${seg('theme', th, [['dark', 'Dunkel'], ['light', 'Hell'], ['auto', 'Automatisch']])}
      <div class="card-note">„Automatisch“ folgt dem Dunkel-/Hellmodus deines Home-Assistant-Profils. Die Auswahl gilt nur für dieses Gerät.</div>
      ${WALL_UI ? `      <div class="lab2">WANDTABLET-MODUS</div>
      <button class="xr" style="width:100%" data-act="ambient"><div class="ico">${ic('expand', 19)}</div><div><div class="t">Jetzt starten</div><div class="s">Große Uhr, Wetter, nächster Termin · Bildschirm bleibt an</div></div></button>
      <div class="card-note" style="margin-top:12px">Automatisch starten nach Inaktivität</div>${seg('ambafter', am, [['0', 'Aus'], ['2', '2 Min'], ['5', '5 Min'], ['10', '10 Min'], ['30', '30 Min']])}
      <div class="card-note" style="margin-top:12px">Nachts automatisch${this._nightCfg() ? ` (${this._nightCfg().from}–${this._nightCfg().to} Uhr, nach ${this._nightCfg().after} Min)` : ''}</div>${seg('ambnight', this._nightCfg() ? '1' : '0', [['1', 'An'], ['0', 'Aus']])}
      ` : ''}
      <div class="lab2">WEIHNACHTEN</div>${seg('xmas', this._xmasPref(), [['auto', 'Automatisch'], ['1', 'Immer an'], ['0', 'Aus']])}
      <div class="card-note">Automatisch vom 1. Advent bis Heilige Drei Könige (6. Januar)${this._xmasSeason() ? ', also gerade' : ''}: Lichterkette, leiser Schneefall, festliche Farben und Advents-Countdown. Gilt nur für dieses Gerät.</div>
      ${this._fullySet()}${this._tabletSet()}
      ${this._pzSum().T.length ? `<div class="lab2">PUTZPLAN</div>${seg('pzshow', this._pzOn() ? '1' : '0', [['1', 'Sichtbar'], ['0', 'Ausgeblendet']])}
      <div class="card-note">Ausgeblendet verschwinden die Karte „Heute putzen“${WALL_UI ? ' und der Reiter in der Leiste' : ' und der Eintrag im Alltag'}. Die Aufgaben in Home Assistant bleiben unverändert. Gilt nur für dieses Gerät.</div>
      ${this._pzOn() ? `<div class="card-note" style="margin-top:12px">Beim Antippen öffnen als</div>${seg('pzview', this._pzView() ? '1' : '0', [['1', 'Eigene Ansicht'], ['0', 'Fenster']])}
      <div class="card-note">Eigene Seite mit „Zurück“ oder Fenster über der Startseite. Gilt nur für dieses Gerät.</div>` : ''}` : ''}
      ${this._shopOk() || this._rcpOk() ? `<div class="lab2">EINKAUFSLISTE &amp; REZEPTE</div>${seg('shopshow', this._shopOn() ? '1' : '0', [['1', 'Sichtbar'], ['0', 'Ausgeblendet']])}
      <div class="card-note">Ausgeblendet verschwindet der Eintrag „Einkaufsliste“ im Alltag. Die Listen in Home Assistant bleiben unverändert. Gilt nur für dieses Gerät.</div>` : ''}
      ${this._choOk() ? `<div class="lab2">AUFGABEN &amp; PUNKTE</div>${seg('choshow', this._choOn() ? '1' : '0', [['1', 'Sichtbar'], ['0', 'Ausgeblendet']])}
      <div class="card-note">Ausgeblendet verschwinden der Eintrag „Aufgaben &amp; Punkte“${WALL_UI ? ', der Knopf oben' : ''} und der Hinweis im Bildschirmschoner. ChoreOps in Home Assistant bleibt unverändert. Gilt nur für dieses Gerät.</div>` : ''}
      <div class="lab2">SCHNELLAKTIONEN</div>
      <button class="xr" style="width:100%" data-act="qedit"><div class="ico">${ic('sparkle', 19)}</div><div><div class="t">Schnellaktionen bearbeiten</div><div class="s">Szenen &amp; Skripte hinzufügen, sortieren, neue Szene speichern</div></div></button>
      <div class="lab2">SCHNELLZUGRIFF</div>
      <div class="ex two"><button class="xr" data-act="sys"><div class="ico">${ic('wrench', 19)}</div><div><div class="t">Systemstatus</div></div></button><button class="xr" data-act="power"><div class="ico">${ic('bolt', 19)}</div><div><div class="t">Strom</div></div></button><button class="xr" data-act="sched"><div class="ico">${ic('clock', 19)}</div><div><div class="t">Heizungsplan</div></div></button><button class="xr" data-act="bat"><div class="ico">${ic('battery', 19)}</div><div><div class="t">Batterien</div></div></button><button class="xr" data-act="persons"><div class="ico">${ic('user', 19)}</div><div><div class="t">Wer ist da?</div></div></button><button class="xr" data-act="vent"><div class="ico">${ic('wind', 19)}</div><div><div class="t">Lüften</div></div></button></div>`;
  }

  /* ───────────── v5: Ambient / Wandtablet ───────────── */
  _ambMin() { const v = this._ambPref != null ? parseInt(this._ambPref, 10) : NaN; return isNaN(v) ? (parseInt(this._c?.ambient_after, 10) || 0) : v; }
  _nightCfg() {
    const p = this._nightPref, c = this._c?.ambient_night;
    if (p === '0') return null;
    if (p === '1') return { from: '23:00', to: '06:00', after: 1, ...(c || {}) };
    return c ? { from: '23:00', to: '06:00', after: 1, ...c } : null;
  }
  _inNight() {
    const n = this._nightCfg(); if (!n) return null;
    const hm = s => { const [h, m] = String(s).split(':').map(Number); return (h || 0) * 60 + (m || 0); }, d = new Date(), t = d.getHours() * 60 + d.getMinutes(), a = hm(n.from), b = hm(n.to);
    return (a <= b ? (t >= a && t < b) : (t >= a || t < b)) ? n : null;
  }
  _ambOn() {
    if (!WALL_UI) return;
    if (this._amb || !this._amb_el) return;
    this._amb = true; this._ambClk = ''; this._amb_el.classList.add('show'); this._ambRender(true); this._fullyApply();
    // Dashboard dahinter ist verdeckt: Partikel, Radar und CSS-Animationen anhalten (spart Tablet-Leistung und Wärme).
    this._app.classList.add('ambon'); this._fxStop(); this._rdr?.pause();
    try { navigator.wakeLock?.request('screen').then(l => { this._wl = l; }).catch(() => {}); } catch (e) { /* optional */ }
  }
  _ambOff(home) {
    if (!this._amb) return;
    this._amb = false; this._ambBy = null; this._lastAct = Date.now(); this._amb_el?.classList.remove('show'); this._fullyApply();
    this._app?.classList.remove('ambon'); if (this.isConnected) this._fxStart();
    if (home && this._built) { this._swallow = Date.now() + 800; this._v = 'home'; this._closeSheet(); this._enter = true; this._counted = false; }
    if (this._built && this.isConnected) { this._sig = ''; this._render(); }
    try { this._wl?.release(); } catch (e) { /* optional */ } this._wl = null;
  }
  /* Bildschirmschoner: Tageswerte, Regen, Wind, Sonne und ein Streifen mit den nächsten Stunden und morgen */
  _ambWx(w) {
    const fc = this._fc, d0 = fc?.daily?.[0], P = [], ok = v => v != null && isFinite(v);
    if (d0 && ok(d0.temperature) && ok(d0.templow)) P.push(`Heute ${de(d0.templow, 0)}° bis ${de(d0.temperature, 0)}°`);
    const now = Date.now(), H = (fc?.hourly || []).filter(x => { const t = Date.parse(x.datetime); return t > now - 36e5 && t < now + 13 * 36e5; });
    const wet = x => (x.precipitation || 0) >= 0.3 || ((x.precipitation_probability || 0) >= 60 && /rain|pour|snow|hail/.test(x.condition || ''));
    const snow = x => /snow/.test(x.condition || ''), hh = x => new Date(x.datetime).getHours() + ' Uhr', soon = H.filter(x => Date.parse(x.datetime) < now + 6 * 36e5);
    const nowWet = (w.rain || 0) > 0 || /rain|pour|hail/.test(w.cond || '');
    let r = '';
    if (nowWet) { const dry = soon.find(x => Date.parse(x.datetime) > now && !wet(x)); r = 'Regnet gerade' + (dry ? ' · trocken ab ' + hh(dry) : ''); }
    else { const n = soon.find(x => Date.parse(x.datetime) + 36e5 > now && wet(x)); if (n) r = (snow(n) ? 'Schnee' : 'Regen') + (Date.parse(n.datetime) <= now ? ' möglich' : ' ab ' + hh(n)); }
    if (ok(w.wind) && w.wind >= 25) P.push(`Wind ${de(w.wind, 0)} ${esc(w.windU)}`);
    const sun = this._s(this._c.sun)?.attributes;
    if (sun && sun.next_rising && sun.next_setting) { const up = this._val(this._c.sun) === 'above_horizon', t = up ? sun.next_setting : sun.next_rising; if (!isNaN(Date.parse(t))) P.push(`${up ? 'Sonnenuntergang' : 'Sonnenaufgang'} ${hhmm(t)}`); }
    const line = P.length || r ? `<div class="ambx">${P.map(x => `<span>${x}</span>`).join('<i></i>')}${r ? `${P.length ? '<i></i>' : ''}<b>${ic('drop', 15)}${esc(r)}</b>` : ''}</div>` : '';
    // alle 2 Stunden ab der nächsten vollen Stunde, dazu „Morgen“ aus der Tagesvorhersage
    const S = H.filter(x => Date.parse(x.datetime) > now).filter((_, i) => i % 2 === 1).slice(0, 5).filter(x => ok(x.temperature));
    const rain = x => (x.precipitation || 0) >= 0.1 ? `${de(x.precipitation, x.precipitation < 10 ? 1 : 0)} mm` : (x.precipitation_probability || 0) >= 30 ? `${de(x.precipitation_probability, 0)} %` : '';
    const cell = (lab, cond, t, sub) => `<div class="ambf"><div class="ambfl">${lab}</div>${wx(cond, 34)}<div class="ambft">${t}</div><div class="ambfs">${sub || '&nbsp;'}</div></div>`;
    let strip = S.map(x => cell(hh(x), x.condition || 'cloudy', de(x.temperature, 0) + '°', rain(x))).join('');
    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1); const tk = tomorrow.toDateString();
    const d1 = (fc?.daily || []).find(x => new Date(x.datetime).toDateString() === tk);
    if (d1 && ok(d1.temperature)) strip += `<i class="ambfd"></i>` + cell('Morgen', d1.condition || 'cloudy', `${ok(d1.templow) ? de(d1.templow, 0) + '° / ' : ''}${de(d1.temperature, 0)}°`, rain(d1));
    return line + (strip ? `<div class="ambfx">${strip}</div>` : '');
  }
  /* pz45: Bad besetzt – Zustand aus stats.bath, Beginn = letzte Änderung dieses Sensors.
     Status-Sensor der Integration Badezimmer Presence liefert Schlüssel (free, toilet, shower …), angezeigt wird die
     übersetzte Form; der alte Template-Sensor mit deutschem Text („Frei“) funktioniert weiter. */
  _bathState() { const e = this._c.stats.bath, s = e && this._s(e); if (!s || !okv(s.state)) return null; let txt = s.state; try { if (this._h && this._h.formatEntityState) txt = this._h.formatEntityState(s) || s.state; } catch (_) {} const t = Date.parse(s.last_changed); return { txt, free: s.state === 'free' || s.state === 'Frei', t: isNaN(t) ? null : t }; }
  _bathP() {
    const p = this._c.bath?.presence; if (!p) return null;
    const x = id => (this._s(id) ? id : null);
    const G = [['dusche', 'Dusche', 'drop'], ['wc', 'WC', 'toilet'], ['nutzung', 'Alle Besuche', 'door']].filter(g => this._s(`sensor.${p}_${g[0]}_anzahl_heute`)).map(([k, n, i]) => ({ k, n, i }));
    return { p, G, lid: x(`binary_sensor.${p}_klodeckel_zu_lange_offen`), man: x(`switch.${p}_belegt_manuell`), rel: x(`button.${p}_freigeben`) };
  }
  _bathNow() { const b = this._bathState(); return b && !b.free ? { st: b.txt, t: b.t } : null; }
  _bathT() { return this._bathNow()?.t || 0; }
  _sinceMin(t) { if (!t) return ''; const m = Math.max(0, Math.floor((Date.now() - t) / 6e4)); return m < 1 ? 'gerade eben' : m < 60 ? `seit ${m} Min.` : `seit ${Math.floor(m / 60)} Std. ${m % 60} Min.`; }
  _bathSub(busy) { const t = busy && this._bathT(); return t ? `<span class="bsn" data-t="${t}">${this._sinceMin(t)}</span>` : 'Status'; }
  /* pz45: Morgen-Überblick im Bildschirmschoner (Vorgabe 05:30–09:30, YAML morning: { from, to, shift, extra } oder morning: false):
     Dienst laut Dienstplan-Kalender, Schule je Kinderhandy (Family Link), weitere Kinder über einen Zeitplan (schedule.*), offene Aufgaben */
  _mornC() { const m = this._c.morning; if (m === false) return null; return { from: '05:30', to: '09:30', ...(DEFAULTS.morning || {}), ...(m || {}) }; }
  _ambMorning() {
    const M = this._mornC(); if (!M) return '';
    const hm = s => { const [h, m] = String(s).split(':').map(Number); return (h || 0) * 60 + (m || 0); }, d = new Date(), t = d.getHours() * 60 + d.getMinutes();
    if (!(t >= hm(M.from) && t < hm(M.to)) && !this._mornForce) return '';
    const C = [], cell = (icon, name, txt, tone) => C.push(`<div class="ambmc${tone ? ' ' + tone : ''}">${ic(icon, 20)}<div><b>${esc(name)}</b><span>${txt}</span></div></div>`);
    const today = new Date(); today.setHours(0, 0, 0, 0); const tom = +today + 864e5;
    for (const sh of [].concat(M.shift || [])) {
      if (!sh || !sh.cal || !this._s(sh.cal)) continue;
      const a = this._s(sh.cal).attributes || {};
      const ev = (this._cal?.evs || []).filter(x => x.cal === sh.cal && +x.s < tom && +x.e > +today).sort((x, y) => x.s - y.s)[0];
      let tx = '';
      if (ev) tx = esc(ev.title) + (ev.allDay ? '' : ` · ${hhmm(ev.s)}–${hhmm(ev.e)}`);
      else if (a.today_shift_name || a.today_shift) tx = esc(a.today_shift_name || a.today_shift);
      else if (this._cal) tx = 'Heute frei';
      if (tx) cell('cal', sh.name || 'Dienst', tx, ev || a.today_shift ? 'on' : '');
    }
    for (const k of this._kids()) {
      const S = this._kidSchool(k); if (!S.has && S.st === 'none') continue;
      cell(S.st === 'soon' || S.st === 'run' ? 'backpack' : 'sun', k.name, esc(S.st === 'soon' || S.st === 'run' ? S.title + (S.sub ? ' · ' + S.sub : '') : S.st === 'none' ? 'Heute keine Schule' : S.title), S.st === 'soon' ? 'on' : '');
    }
    /* Zeitplan = Zeiten zuhause (Heizung): morgens an bis zum Losgehen, dann aus bis zur Rückkehr. next_event zeigt den nächsten Wechsel. */
    for (const x of [].concat(M.extra || [])) {
      const s = x && x.schedule && this._s(x.schedule); if (!s) continue;
      const ne = Date.parse(s.attributes?.next_event || ''), lab = x.label || 'Schule', at = x.at || (/garten/i.test(lab) ? 'Im Kindergarten' : 'In der Schule');
      const isT = !isNaN(ne) && ne < tom, on = s.state === 'on', noon = new Date(); noon.setHours(11, 0, 0, 0);
      if (on && isT && ne < +noon) cell('backpack', x.name || this._name(x.schedule), `${esc(lab)} · los um ${hhmm(ne)} Uhr`, 'on');
      else if (!on && isT && ne <= +noon) cell('backpack', x.name || this._name(x.schedule), `Heute ${esc(lab)}`, '');
      else if (!on && isT) cell('backpack', x.name || this._name(x.schedule), `${esc(at)} · zurück ${hhmm(ne)} Uhr`, '');
      else cell('sun', x.name || this._name(x.schedule), `Heute kein${/e$/.test(lab) ? 'e' : ''} ${esc(lab)}`, '');
    }
    if (this._choOn() && this._choOk()) { const U = this._choSum().U.filter(u => u.T.length); if (U.length) cell('star', 'Aufgaben heute', U.map(u => `${esc(u.name)} ${u.open || '✓'}`).join(' · ')); }
    return C.length ? `<div class="ambm"><div class="ambmh">${ic('sun', 15)} Guten Morgen · heute</div><div class="ambmg">${C.join('')}</div></div>` : '';
  }
  /* Bildschirmschoner: Hinweise als ruhige Chips; Warnungen zuerst und in Gelb */
  _ambChips() {
    const C = [], chip = (icon, txt, warn) => C.push(`<div class="ambn${warn ? ' warn' : ''}">${ic(icon, 18)}<span>${txt}</span></div>`);
    let AL = []; try { AL = this._alerts(); } catch (e) { AL = []; }
    AL.filter(a => (a.crit || a.id === 'warn' || a.cls === 'bad') && a.id !== 'open' && a.id !== 'waste').slice(0, 2).forEach(a => chip(a.icon, esc(a.text) + (a.sub && !a.tmr ? ` <small>${esc(a.sub)}</small>` : ''), true));
    const open = this._openRooms(); if (open.length) chip('window', `${open.length} Fenster offen`, true);
    const WL = this._waste(), wasteTx = /tonne|müll|abfall|gelber sack|gelbe sack|restmüll|biomüll|sperrmüll|papier|altpapier/i;
    if (this._cal) { const { list } = this._calList(), skipW = !!(WL && WL[0] && WL[0].days <= 1), n = list.find(x => x.e > new Date() && !(skipW && wasteTx.test(x.title || ''))); if (n) chip('cal', `${n.allDay ? this._dayName(n.s) : n.s.toLocaleString('de-DE', { weekday: 'short', hour: '2-digit', minute: '2-digit' })} · ${esc(n.title)}`); }
    if (WL && WL[0] && WL[0].days <= 1) { const nx = WL.filter(x => x.days === WL[0].days); chip('trash', `${this._dayTxt(WL[0])} · ${esc(nx.map(x => x.name).join(' + '))}`); }
    if (this._pzOn()) { const T = this._pzSum().T, due = T.filter(t => !t.today && (t.st === 'overdue' || (t.st === 'due_soon' && t.until === 0))).length; if (due) chip('broom', `Heute putzen · ${due} ${due === 1 ? 'Aufgabe' : 'Aufgaben'}`); }
    if (this._shopOn() && this._shopOk()) { const n = parseInt(this._val(this._shopC().list), 10) || 0; if (n) chip('cart', `Einkaufsliste · ${n} ${n === 1 ? 'Sache' : 'Sachen'}`); }
    { const b = this._bathNow(); if (b) chip('bath', `Bad besetzt · ${esc(b.st)} ${esc(this._sinceMin(b.t))}`); }
    if (this._choOn() && this._choOk()) { const S = this._choSum(); if (S.wait) chip('star', `${S.wait} ${S.wait === 1 ? 'wartet' : 'warten'} auf OK`); else if (S.open) chip('star', `Kinder-Aufgaben · ${S.open} offen`); }
    const lights = this._lightsOn().length; if (lights) chip('bulb', `${lights} ${lights === 1 ? 'Licht' : 'Lichter'} an`);
    /* höchstens 5 Chips (Wichtiges steht vorn), der Rest als Zähler – sonst reicht die Höhe am Wandtablet nicht */
    return C.length > 5 ? C.slice(0, 4).join('') + `<div class="ambn more"><span>+ ${C.length - 4} weitere</span></div>` : C.join('');
  }
  _ambRender(first) {
    if (!this._amb || !this._amb_el || !this._h) return;
    this._loadFc();
    const w = this._wxNow();
    const temps = this._c.rooms.map(r => this._room(r).temp).filter(t => t != null), avg = temps.length ? temps.reduce((a, b) => a + b, 0) / temps.length : null;
    const pe = this._persons();
    if (first || !this._ambDrift || Date.now() - this._ambDrift > 6e4) { this._ambDrift = Date.now(); this._ambDx = Math.round((Math.random() - .5) * 60); this._ambDy = Math.round((Math.random() - .5) * 50); }
    const xm = this._xmasApply();
    this._morph(this._amb_el, `${xm ? `<div class="xg">${this._xmGar || (this._xmGar = this._xmasGarland(5, 18))}</div><div class="xk">${this._xmK || (this._xmK = this._xmasBaubles([[9, 110, 0], [93, 150, 1]]))}</div><div class="xt${this._xmasLit() ? ' on' : ''}">${this._xmT || (this._xmT = this._xmasTree('a'))}</div>` : ''}<div class="ambin" style="transform:translate(${this._ambDx}px,${this._ambDy}px)"><div class="ambc big">${this._clockStr()}</div>
      <div class="ambd">${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div>${xm ? this._xmasMsg() : ''}
      <div class="ambr"><div class="ambw">${wx(w.cond, 64)}<div><div class="ambt big">${de(w.temp)}<small>°C</small></div><div class="ambs">${COND[w.cond] || w.cond}</div></div></div>
      ${avg != null ? `<div class="ambw"><div class="ico">${ic('home', 34)}</div><div><div class="ambt big">${de(avg)}<small>°C</small></div><div class="ambs">innen Ø</div></div></div>` : ''}</div>
      ${this._ambWx(w)}${this._ambMorning()}<div class="ambl">${this._ambChips()}</div>
      <div class="pp ambp">${pe}</div><div class="ambh">Tippen zum Beenden</div></div>`);
    this._ambFit();
  }
  /* Bildschirmschoner an die Höhe anpassen, damit unten nichts abgeschnitten wird: erst Uhr kleiner und Abstände enger (af1),
     dann Hinweis „Tippen zum Beenden“ weg und Vorhersage kompakter (af2), zuletzt alles gleichmäßig verkleinern. Rand für das Wandern (±25 px) und die Weihnachts-Lichterkette oben bleibt frei. */
  _ambFit() {
    const a = this._amb_el, inn = a && a.querySelector('.ambin'); if (!inn) return;
    const H = (a.clientHeight || innerHeight) - (a.querySelector('.xg') ? 120 : 64); if (!(H > 0)) return;
    a.classList.remove('af1', 'af2'); inn.style.zoom = '';
    if (inn.offsetHeight <= H) return;
    a.classList.add('af1'); if (inn.offsetHeight <= H) return;
    a.classList.add('af2'); const h = inn.offsetHeight;
    if (h > H) inn.style.zoom = Math.max(.7, H / h).toFixed(3);
  }
