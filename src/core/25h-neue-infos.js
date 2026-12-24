
  /* ───────────── pz52: Neue Infos – NINA-Warnungen, Backup, Filter, Family Link ohne Sperre (Nele), Entfernung per Proximity ───────────── */

  /* NINA (Integration „NINA“): je Warnplatz N gibt es sensor.<region>_uberschrift_N, _schweregrad_N, _absender_N, _betroffene_regionen_N und
     _weitere_informationen_url_N. Aktiv ist eine Warnung, solange ihre Überschrift einen Wert hat (sonst „nicht verfügbar“).
     YAML: nina: { match: '<Teil der Entitäts-ID>' } oder nina: false */
  _ninaC() { const c = this._c.nina; return c === false ? null : { match: 'delbruck_stadt_paderborn', ...(DEFAULTS.nina || {}), ...(c || {}) }; }
  _ninaHead(k) { const C = this._ninaC(); return !!C && k.startsWith('sensor.') && k.includes('_uberschrift_') && k.includes(C.match); }
  _nina() {
    const C = this._ninaC(); if (!C || !this._h) return [];
    const SV = { extreme: 0, severe: 1, moderate: 2, minor: 3 }, seen = new Set(), out = [];
    for (const e of this._xIds()) {
      const m = /^sensor\.(.+)_uberschrift_(\d+)$/.exec(e); if (!m || !this._ninaHead(e)) continue;
      const head = this._val(e); if (!okv(head) || !String(head).trim()) continue;
      const b = 'sensor.' + m[1] + '_', n = m[2], v = x => { const s = this._val(b + x + '_' + n); return okv(s) ? String(s) : ''; };
      const from = v('absender'), key = head + '|' + from; if (seen.has(key)) continue; seen.add(key);
      const sev = v('schweregrad').toLowerCase();
      out.push({ e, n: +n, head: String(head), title: this._ninaTitle(head), sev, rank: SV[sev] ?? 4, from, fromShort: /deutscher wetterdienst/i.test(from) ? 'DWD' : from, reg: v('betroffene_regionen'), url: /^https?:\/\//.test(v('weitere_informationen_url')) ? v('weitere_informationen_url') : '' });
    }
    return out.sort((a, b) => a.rank - b.rank || a.n - b.n);
  }
  /* „Amtliche WARNUNG vor DAUERREGEN“ → „Warnung vor Dauerregen“ */
  _ninaTitle(h) { return String(h).replace(/^amtliche\s+/i, '').replace(/[A-ZÄÖÜ]{3,}/g, w => w[0] + w.slice(1).toLowerCase()).replace(/^./, x => x.toUpperCase()); }
  _ninaSev(sev) { return { extreme: ['Extreme Gefahr', 'bad'], severe: ['Hohe Gefahr', 'bad'], moderate: ['Gefahr', 'warn'], minor: ['Geringe Gefahr', 'info'] }[sev] || ['Hinweis', 'info']; }
  _ninaAlerts() {
    const N = this._nina(); if (!N.length) return [];
    /* Die DWD-Warnstufe zeigt Aurora schon selbst: Warnungen des DWD aus NINA dann nicht doppelt */
    const dwd = (this._num(this._c.alerts.now) || 0) > 0, L = N.filter(w => !(dwd && w.fromShort === 'DWD'));
    if (!L.length) return [];
    const w = L[0], cls = this._ninaSev(w.sev)[1];
    return [{ id: 'nina', crit: w.sev === 'extreme' || w.sev === 'severe', cls, icon: 'alert', text: w.title, sub: (w.fromShort || 'NINA') + (L.length > 1 ? ` · +${L.length - 1}` : ''), act: 'nina' }];
  }
  _sNina() {
    const N = this._nina();
    const card = w => { const [t, cls] = this._ninaSev(w.sev); return `<div class="nina ${cls}"><div class="ninah">${ic('alert', 18)}<b>${esc(w.title)}</b></div>
      <div class="vchips"><span class="vchip ${cls === 'bad' ? 'bad' : ''}">${esc(t)}</span>${w.from ? `<span class="vchip">${esc(w.from)}</span>` : ''}</div>
      ${w.reg ? `<p class="ninar">Betroffen: ${esc(w.reg.length > 220 ? w.reg.slice(0, 220).replace(/,[^,]*$/, '') + ' …' : w.reg)}</p>` : ''}
      ${w.url ? `<a class="ninal" href="${esc(w.url)}" target="_blank" rel="noopener">Mehr Infos ${ic('chevron', 14)}</a>` : ''}</div>`; };
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('alert', 24)}</div><div><h2>Warnungen</h2><p>${N.length ? N.length + (N.length === 1 ? ' aktive Warnung' : ' aktive Warnungen') : 'Keine aktive Warnung'} · NINA</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      ${N.length ? N.map(card).join('') : '<div class="empty">✨ Für eure Region liegt gerade keine Warnung vor</div>'}
      <div class="card-note">Quelle: Warn-App NINA des Bundes (Bevölkerungsschutz, Wetterdienst, Hochwasser, Polizei). Die Warnung verschwindet, sobald sie aufgehoben ist.</div>`;
  }

  /* Backup: eingebaute Backup-Integration von Home Assistant, dazu der Backup-Schutz von HA Housekeeper. YAML backup: { … } oder false */
  _bkC() { const c = this._c.backup; return c === false ? null : { ...(DEFAULTS.backup || {}), ...(c || {}) }; }
  _backup() {
    const C = this._bkC(); if (!C || !this._s(C.last)) return null;
    const t = x => { const d = Date.parse(this._val(x) || ''); return isNaN(d) ? null : d; };
    const last = t(C.last), next = t(C.next), att = t(C.attempt), st = this._val(C.state), size = this._num(C.size), G = C.guard && this._s(C.guard);
    const age = last != null ? Date.now() - last : null, running = /create|receive|restore/.test(st || '');
    const failed = !running && att != null && (last == null || att - last > 36e5) && Date.now() - att < 3 * 864e5;
    const old = age == null || age > (C.maxHours || 50) * 36e5;
    const guardBad = G && okv(G.state) && G.state !== 'ok';
    const lvl = failed ? 'bad' : old || guardBad ? 'warn' : 'ok';
    const txt = running ? 'Backup läuft gerade' : failed ? 'Letztes Backup fehlgeschlagen' : old ? 'Backup zu alt' : 'Backup aktuell';
    return { C, last, next, att, st, size, age, running, failed, old, G, guardBad, lvl, txt };
  }
  _bkWhen(ms) {
    if (ms == null) return '–';
    const d = new Date(ms), t0 = new Date(); t0.setHours(0, 0, 0, 0); const n = Math.round((new Date(ms).setHours(0, 0, 0, 0) - t0) / 864e5);
    const day = n === 0 ? 'heute' : n === -1 ? 'gestern' : n === 1 ? 'morgen' : d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
    return day + ' ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  }
  _bkAlerts() {
    const B = this._backup(); if (!B || B.lvl === 'ok' || B.running) return [];
    return [{ id: 'backup', cls: B.lvl, icon: 'shield', text: B.txt, sub: B.last != null ? 'zuletzt ' + this._bkWhen(B.last) : 'noch keins', act: 'sys' }];
  }
  _bkSection() {
    const B = this._backup(); if (!B) return '';
    const col = B.lvl === 'bad' ? '#fb7185' : B.lvl === 'warn' ? '#fbbf24' : '#34d399', ga = B.G?.attributes || {};
    const sz = B.size != null ? (B.size >= 1000 ? de(B.size / 1024, 1) + ' GB' : de(B.size, 0) + ' MB') : '';
    const row = (ico, t, s, m, c, e) => `<div class="vr ${e ? 'tap' : ''}" ${e ? `data-act="more" data-e="${esc(e)}"` : ''}><div class="ico" style="${c ? `color:${c};background:${c}22` : ''}">${ic(ico, 19)}</div><div><div class="t">${esc(t)}</div>${s ? `<div class="s">${esc(s)}</div>` : ''}</div>${m ? `<div class="m">${esc(m)}</div>` : ''}</div>`;
    const guard = B.G && okv(B.G.state) ? row('shield', 'Backup-Schutz (Housekeeper)', [ga.external_copy === true ? 'Kopie außer Haus vorhanden' : ga.external_copy === false ? 'keine Kopie außer Haus' : '', ga.encrypted === true ? 'verschlüsselt' : ''].filter(Boolean).join(' · '), B.G.state === 'ok' ? 'ok' : B.G.state, B.guardBad ? '#fbbf24' : '#34d399', B.C.guard) : '';
    return `<div class="lab2">BACKUP</div>${row(B.running ? 'refresh' : B.lvl === 'ok' ? 'check' : 'alert', B.txt, 'Letztes erfolgreiches: ' + this._bkWhen(B.last) + (sz ? ' · ' + sz : ''), B.age != null ? 'vor ' + this._agoTxt(B.age) : '', col, B.C.last)}${B.next != null ? row('clock', 'Nächstes automatisches Backup', this._bkWhen(B.next), '', '', B.C.next) : ''}${guard}`;
  }

  /* Filter (Luftreiniger, Luftentfeuchter): pct = Restlebensdauer in %, flag = binary_sensor „muss gereinigt werden“, reset = Knopf zum Zurücksetzen */
  _filters() {
    return [].concat(this._c.filters || []).filter(f => f && (this._s(f.pct) || this._s(f.flag))).map(f => {
      const pct = f.pct ? this._num(f.pct) : null, flag = f.flag && this._val(f.flag) === 'on', low = f.low ?? 10;
      const due = flag || (pct != null && pct <= low), soon = !due && pct != null && pct <= (f.soon ?? 25);
      const can = !!(f.reset && dom(f.reset) === 'button' && this._s(f.reset) && this._val(f.reset) !== 'unavailable');
      return { f, name: f.name || this._name(f.pct || f.flag), pct, flag, due, soon, can, what: f.flag && !f.pct ? 'reinigen' : 'wechseln' };
    });
  }
  _fltAlerts() { return this._filters().filter(x => x.due).map(x => ({ id: 'flt-' + (x.f.pct || x.f.flag), cls: 'warn', icon: 'filter', text: `${x.name}: Filter ${x.what}`, sub: x.pct != null ? de(x.pct, 0) + ' % übrig' : '', act: 'sys' })); }
  _fltSection() {
    const F = this._filters(); if (!F.length) return '';
    return `<div class="lab2">FILTER · ${F.length}</div>${F.map(x => { const col = x.due ? '#fbbf24' : x.soon ? '#fcd34d' : '#34d399', arm = this._fltArm && this._fltArm.e === x.f.reset && Date.now() - this._fltArm.t < 5000;
      return `<div class="vr"><div class="ico" style="color:${col};background:${col}22">${ic('filter', 19)}</div><div><div class="t">${esc(x.name)}</div><div class="s">${x.due ? 'Filter ' + x.what : x.soon ? 'Filter bald ' + x.what : 'Filter in Ordnung'}${x.pct != null ? ' · ' + de(x.pct, 0) + ' % übrig' : ''}</div>${x.pct != null ? `<div class="fltb"><u style="width:${clamp(x.pct, 0, 100)}%;background:${col}"></u></div>` : ''}</div>${x.can && (x.due || x.soon) ? `<button class="vbt${arm ? ' on' : ''}" data-act="fltreset" data-e="${esc(x.f.reset)}">${arm ? 'Wirklich?' : 'Gewechselt'}</button>` : ''}</div>`; }).join('')}<div class="card-note">„Gewechselt“ setzt die Filteranzeige am Gerät zurück. Zweimal tippen, damit es nicht aus Versehen passiert.</div>`;
  }
  _fltReset(e) {
    if (this._fltArm && this._fltArm.e === e && Date.now() - this._fltArm.t < 5000) { this._fltArm = null; this._h.callService('button', 'press', { entity_id: e }); this._toast('Filteranzeige zurückgesetzt ✓'); }
    else { this._fltArm = { e, t: Date.now() }; clearTimeout(this._fltT); this._fltT = setTimeout(() => { this._fltArm = null; if (this._sheet?.t === 'sys') this._renderSheet(); }, 5100); }
    if (this._sheet?.t === 'sys') this._renderSheet();
  }

  /* Family Link ohne Sperr-Schalter (z. B. Nele): nur anzeigen – Bildschirmzeit heute, Tageslimit, Webfilter. Ändern geht in der Family-Link-App,
     weil das Dashboard am Wandtablet ohne PIN-Prüfung in Home Assistant keine Limits verstellen soll. */
  _flKids() { return [].concat(this._c.familylink || []).filter(k => k && this._s(k.used)); }
  _flInfo(k) {
    const a = this._s(k.used).attributes || {}, used = this._num(k.used), u = String(this._attr(k.used, 'unit_of_measurement') || '');
    const min = used == null ? null : /h/i.test(u) && !/min/i.test(u) ? used * 60 : /s$/.test(u) && !/min/i.test(u) ? used / 60 : used;
    const wd = (new Date().getDay() + 6) % 7, le = (k.limits || [])[wd], lim = le ? this._num(le) : null, on = !k.limitOn || this._val(k.limitOn) === 'on';
    const flt = k.filter && okv(this._val(k.filter)) ? this._val(k.filter) : '', apps = a.app_count;
    return { min: min != null ? Math.round(min) : null, lim: on && lim != null ? Math.round(lim) : null, on, flt, apps, days: (k.limits || []).map(e => this._num(e)) };
  }
  _hm(m) { return m == null ? '–' : m < 60 ? m + ' Min.' : Math.floor(m / 60) + ' Std.' + (m % 60 ? ' ' + (m % 60) + ' Min.' : ''); }
  _flRows() {
    return this._flKids().map((k, i) => { const I = this._flInfo(k), over = I.lim != null && I.min != null && I.min >= I.lim;
      return `<button class="xr kid" data-act="flk" data-i="${i}"><div class="ico">${ic('phone', 19)}</div><div><div class="t">${esc(k.title || (k.name + 's Handy'))}</div><div class="s">${I.min != null ? this._hm(I.min) + ' heute' : 'Bildschirmzeit unbekannt'}${I.lim != null ? ' · Limit ' + this._hm(I.lim) : I.on ? '' : ' · ohne Limit'}</div></div><span class="kdot ${over ? 'lk' : 'ok'}"></span></button>`; });
  }
  _sFl() {
    const k = this._flKids()[this._sheet.i || 0];
    if (!k) return `<div class="grab"></div><div class="sh"><div class="ico">${ic('phone', 24)}</div><div><h2>Handy</h2><p>Nicht verfügbar</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div><div class="empty">Family Link liefert gerade keine Daten.</div>`;
    const I = this._flInfo(k), ttl = k.title || (k.name + 's Handy'), pct = I.lim ? clamp(I.min / I.lim * 100, 0, 100) : null, over = pct != null && pct >= 100;
    const D = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], wd = (new Date().getDay() + 6) % 7, FL = { allow_all: 'Alles', block_mature: 'Jugendschutz', try_to_block_mature: 'Jugendschutz', only_approved: 'Nur erlaubte' };
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('phone', 24)}</div><div><h2>${esc(ttl)}</h2><p>Google Family Link · nur Anzeige</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="vst ${over ? 'hot' : 'live'}"><div class="vsi">${ic('clock', 26)}</div><div class="vsx"><div class="vkick">BILDSCHIRMZEIT HEUTE</div><div class="vh1">${this._hm(I.min)}</div><div class="vh2">${I.lim != null ? (over ? 'Tageslimit erreicht' : 'noch ' + this._hm(Math.max(0, I.lim - (I.min || 0))) + ' bis zum Limit') : I.on ? 'Kein Limit für heute' : 'Tageslimit ausgeschaltet'}</div>${pct != null ? `<div class="fltb"><u style="width:${pct}%;background:${over ? '#fb7185' : '#34d399'}"></u></div>` : ''}</div></div>
      <div class="dg kdg">${this._tile(I.lim != null ? this._hm(I.lim) : 'Aus', 'Tageslimit heute', 'gauge')}${this._tile(I.flt ? esc(FL[I.flt] || I.flt.replace(/_/g, ' ')) : '–', 'Webfilter', 'shield')}${I.apps != null ? this._tile(String(I.apps), 'Apps heute', 'grid') : ''}</div>
      ${I.days.some(x => x != null) ? `<div class="lab2">TAGESLIMIT PRO WOCHENTAG</div><div class="fld">${I.days.map((m, i) => `<div class="${i === wd ? 'td' : ''}"><b>${D[i]}</b><span>${m != null ? (m >= 60 ? de(m / 60, m % 60 ? 1 : 0) + ' h' : m + "'") : '–'}</span></div>`).join('')}</div>` : ''}
      <div class="card-note">Limits und Webfilter änderst du in der Family-Link-App. Das Dashboard zeigt sie nur an, damit am Wandtablet niemand ohne PIN etwas verstellt.</div>`;
  }

  /* Entfernung: Proximity-Integration („Home Entfernung von <Name>“, „Home Bewegung von <Name>“) hat Vorrang vor der eigenen GPS-Rechnung */
  _prox(e) {
    const C = this._c.proximity; if (C === false || !this._h) return null;
    const zone = (C && C.zone) || 'home', nm = String(this._attr(e, 'friendly_name') || '').split(/\s+/)[0], slug = nm.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '_');
    const map = (C && C.map && C.map[e]) || slug; if (!map) return null;
    const de_ = `sensor.${zone}_entfernung_von_${map}`, mv = `sensor.${zone}_bewegung_von_${map}`;
    const d = this._num(de_); if (d == null) return null;
    const u = String(this._attr(de_, 'unit_of_measurement') || 'm'), km = u === 'km' ? d : u === 'mi' ? d * 1.609 : d / 1000;
    const m = this._val(mv), dir = m === 'towards' ? 'näher' : m === 'away_from' ? 'weiter' : m === 'stationary' ? 'steht' : '';
    return { km, dir };
  }
