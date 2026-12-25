/*! Home Aurora Wide v5.3 (Querformat) · basiert auf Home Aurora v5.0 — lokale Custom Card für Home Assistant (keine Cloud, keine externen Abhängigkeiten) */
(() => {
'use strict';
const WALL_UI = true; // Wandtablet-/Ambient-Modus: nur in der Querformat-Version (Build setzt true)
if (customElements.get('home-aurora-wide')) return;

/* ───────────── Konfiguration (alles per Karten-YAML überschreibbar) ───────────── */
let WH = '255,255,255', FG = '#fff';
const DEFAULTS = {
  persons: ['person.home_sweet_home', 'person.jenny', 'person.leonie'],
  weather: 'weather.forecast_home',
  weatherCompact: 'weather.lippstadt_boekenfoer',
  trend: 'sensor.kachelmannwetter_14_tage_trend',
  outdoor: { temp: 'sensor.hp2550a_pro_v1_9_3_outdoor_temperature', hum: 'sensor.hp2550a_pro_v1_9_3_humidity', wind: 'sensor.hp2550a_pro_v1_9_3_wind_speed', rain: 'sensor.hp2550a_pro_v1_9_3_rain_rate' },
  sun: 'sun.sun',
  radar: 'camera.precipitation',
  stats: { open: 'sensor.offene_turen_fenster_zahler', vent: 'sensor.luften_ubersicht_raume_mit_luftungsbedarf', ventRoom: 'sensor.luften_ubersicht_dringendster_raum', bath: 'sensor.badezimmer_presence_status' },
  extras: { waste: 'sensor.abfallkalender', fuel: 'sensor.tankstelle_gunstigster_preis', fuelName: 'sensor.tankstelle_gunstigste', kids: 'input_boolean.kindersicherung_tv', winter: 'binary_sensor.wintermodus' },
  stationWeather: 'weather.kachelmannwetter',
  station: {
    name: 'Wetterstation Zuhause',
    temp: 'sensor.hp2550a_pro_v1_9_3_outdoor_temperature', hum: 'sensor.hp2550a_pro_v1_9_3_humidity', feels: 'sensor.hp2550a_pro_v1_9_3_feels_like_temperature', dew: 'sensor.hp2550a_pro_v1_9_3_dewpoint', windchill: 'sensor.hp2550a_pro_v1_9_3_windchill',
    humidex: 'sensor.draussen_humidex', humidexL: 'sensor.draussen_humidex_gefuhlt', heat: 'sensor.draussen_hitzeindex', simmer: 'sensor.draussen_sommer_simmer_index', simmerL: 'sensor.draussen_sommer_simmer_gefuhlt', thom: 'sensor.draussen_thoms_discomfort_gefuhlt',
    dewL: 'sensor.draussen_taupunkt_gefuhlt', frost: 'sensor.draussen_frostpunkt', frostRisk: 'sensor.draussen_frostgefahr', absHum: 'sensor.draussen_absolute_luftfeuchtigkeit', enthalpy: 'sensor.draussen_enthalpie_feuchter_luft',
    press: 'sensor.hp2550a_pro_v1_9_3_relative_pressure', vpd: 'sensor.hp2550a_pro_v1_9_3_vapour_pressure_deficit',
    speed: 'sensor.hp2550a_pro_v1_9_3_wind_speed', gust: 'sensor.hp2550a_pro_v1_9_3_wind_gust', maxGust: 'sensor.hp2550a_pro_v1_9_3_max_daily_gust', dir: 'sensor.hp2550a_pro_v1_9_3_wind_direction', dir10: 'sensor.hp2550a_pro_v1_9_3_wind_direction_10m_avg',
    rainRate: 'sensor.hp2550a_pro_v1_9_3_rain_rate', rainEvent: 'sensor.hp2550a_pro_v1_9_3_event_rain', rainHour: 'sensor.hp2550a_pro_v1_9_3_hourly_rain', dayRain: 'sensor.hp2550a_pro_v1_9_3_daily_rain', rainWeek: 'sensor.hp2550a_pro_v1_9_3_weekly_rain', rainMonth: 'sensor.hp2550a_pro_v1_9_3_monthly_rain', rainYear: 'sensor.hp2550a_pro_v1_9_3_yearly_rain',
    uv: 'sensor.hp2550a_pro_v1_9_3_uv_index', solar: 'sensor.hp2550a_pro_v1_9_3_solar_radiation', lux: 'sensor.hp2550a_pro_v1_9_3_solar_lux',
    strikes: 'sensor.hp2550a_pro_v1_9_3_lightning_strikes', lastStrike: 'sensor.hp2550a_pro_v1_9_3_last_lightning_strike', strikeDist: 'sensor.hp2550a_pro_v1_9_3_lightning_strike_distance',
    innen: { exclude: ['bad'], extra: [] },
    indoor: [['sensor.hp2550a_pro_v1_9_3_indoor_temperature', 'sensor.hp2550a_pro_v1_9_3_indoor_humidity', 'sensor.hp2550a_pro_v1_9_3_indoor_dewpoint'], ['sensor.hp2550a_pro_v1_9_3_temperature_2', 'sensor.hp2550a_pro_v1_9_3_humidity_2', 'sensor.hp2550a_pro_v1_9_3_dewpoint_2']],
    batteryPct: ['sensor.hp2550a_pro_v1_9_3_wh57_battery'], batteryBin: ['binary_sensor.hp2550a_pro_v1_9_3_wh65_battery', 'binary_sensor.hp2550a_pro_v1_9_3_wh25_battery', 'binary_sensor.hp2550a_pro_v1_9_3_battery_2'],
  },
  // pz45: Aufgaben & Punkte aus ChoreOps (Reihenfolge/Auswahl der Personen; leer = alle) und Morgen-Überblick im Bildschirmschoner
  chores: { users: ['Leonie', 'Nele', 'Lisa'] },
  morning: { from: '05:30', to: '09:30', shift: [{ name: 'Jenny', cal: 'calendar.dienstplan_jenny_dienstplan' }], extra: [{ name: 'Nele', schedule: 'schedule.nele_schultag', label: 'Schule' }, { name: 'Lisa', schedule: 'schedule.lisa_schultag', label: 'Kindergarten' }] },
  kidScript: 'script.kinderhandy_aktion',
  kidphones: [{ name: 'Leonie', title: 'Leonies Handy', lock: 'switch.redmi', b15: 'button.redmi_15min', b30: 'button.redmi_30min', b60: 'button.redmi_60min', reset: 'button.redmi_reset_bonus', ring: 'button.redmi_ring', used: 'sensor.redmi_daily_screen_time', bonus: 'sensor.redmi_active_bonus', next: 'sensor.redmi_next_restriction', limit: 'sensor.redmi_daily_limit', bed: 'binary_sensor.redmi_bedtime_active', school: 'binary_sensor.redmi_school_time_active', reached: 'binary_sensor.redmi_daily_limit_reached', schoolFree: 'input_boolean.leonie_schule_heute_frei', schoolWin: 'input_text.leonie_schulzeit_original_heute' }],
  // pz52: Neue Infos. nina.match = Teil der Entitäts-ID der NINA-Sensoren; backup = eingebaute Backup-Integration + HA Housekeeper;
  // filters = Filteranzeigen (pct = Restlebensdauer %, flag = „reinigen“-Sensor, reset = Knopf); familylink = Kinder ohne Sperr-Schalter (nur Anzeige);
  // proximity.zone = Präfix der Proximity-Sensoren (sensor.<zone>_entfernung_von_<vorname>)
  nina: { match: 'delbruck_stadt_paderborn' },
  backup: { last: 'sensor.backup_last_successful_automatic_backup', next: 'sensor.backup_next_scheduled_automatic_backup', attempt: 'sensor.backup_last_attempted_automatic_backup', state: 'sensor.backup_backup_manager_state', size: 'sensor.backup_grosse_des_letzten_erfolgreichen_automatischen_backups', guard: 'sensor.ha_housekeeper_backup_schutz', maxHours: 50 },
  filters: [
    { name: 'Luftreiniger Schlafzimmer', pct: 'sensor.core_200s_series_restlebensdauer_des_filters', reset: 'button.schlafzimmer_core_200s_series_filter_zurucksetzen' },
    { name: 'Luftentfeuchter Wintergarten', flag: 'binary_sensor.wintergarten_luftentfeuchter_filterreinigung' },
  ],
  familylink: [{ name: 'Nele', title: 'Neles Handy', used: 'sensor.nele_family_link_nele_daily_screen_time', limitOn: 'switch.nele_family_link_nele_daily_limit', filter: 'select.nele_family_link_nele_web_filter', limits: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map(d => `number.nele_family_link_${d}_limit`) }],
  proximity: { zone: 'home' },
  unlock: { entity: 'input_boolean.tablet_entsperrt', pin: 'input_text.tablet_pin', code: '' },
  alerts: { now: 'sensor.stadt_delbruck_aktuelle_warnstufe', pre: 'sensor.stadt_delbruck_vorwarnstufe', washer: { name: 'Waschmaschine', state: 'sensor.waschmaschine_zustand', pct: 'sensor.waschmaschine_fortschritt', left: 'sensor.waschmaschine_verbleibende_zeit', unload: 'button.badezimmer_waschmaschine_als_entladen_markieren' } },
  calendars: [
    ['calendar.dienstplan_jenny_dienstplan', 'Dienstplan', '#f472b6'], ['calendar.familie', 'Familie', '#5eead4'], ['calendar.huck0992_googlemail_com', 'Patrick', '#818cf8'],
    ['calendar.patrick_brundiers_gmail_com', 'Patrick privat', '#38bdf8'], ['calendar.geburtstage_2', 'Geburtstage', '#fbbf24'], ['calendar.landkreis_paderborn_mymuell_app', 'Müll', '#a3a3a3'], ['calendar.feiertage_in_deutschland', 'Feiertage', '#fb923c'],
  ],
  calendarDays: 14,
  // Radio: Sender in der To-do-Liste list (im Dashboard bearbeitbar); stations nur, solange die Liste leer ist. player = Vorauswahl aus music.speakers; hsp = Reiter Hörspiele
  radio: {
    list: 'todo.radiosender', player: 'Wohnzimmer',
    stations: [
      { name: 'WDR 2', genre: 'Pop & Informationen' }, { name: '1LIVE', genre: 'Pop · Urban · Neue Musik' }, { name: 'SWR3', genre: 'Pop & Rock' },
      { name: 'WDR 4', genre: 'Kulthits' }, { name: 'NDR 2', genre: 'Pop' }, { name: 'Deutschlandfunk', genre: 'Nachrichten & Kultur' },
      { name: 'RADIO BOB!', genre: 'Rock', cmd: 'spiele RADIO BOB' }, { name: 'Radio Bollerwagen', genre: 'Partyhits & Schlager' }, { name: 'ANTENNE BAYERN', genre: 'Pop & Hits' },
    ],
    // Hörspiele (Reiter auf der Radioseite): Alexa spielt sie von Deezer, Befehl ohne cmd = „spiele das neueste Album von ‹Name› auf Deezer“ (nur „‹Name› Hörspiel“ findet bei Deezer oft Film-Lieder); Filme brauchen den Albumnamen. Tippen öffnet die Folgenliste von Deezer (dz = Künstlername dort, leer = name); cmd gilt nur, wenn Deezer nicht erreichbar ist
    // Reiter Deezer: Suche im Deezer-Katalog, Alexa spielt den Treffer (Deezer in der Alexa-App verknüpfen); favorites = feste Kacheln mit Alexa-Befehl
    dz: {
      favorites: [
        { name: 'Mein Flow', genre: 'Deezer Flow', emoji: '🌊', cmd: 'spiele meinen Flow auf Deezer' },
        { name: 'Lieblingssongs', genre: 'Deine Favoriten', emoji: '💜', cmd: 'spiele meine Lieblingssongs auf Deezer' },
      ],
    },
    hsp: {
      list: 'todo.horspiele', script: 'script.aurora_hoerspiel', // script: spielt eine Folge Kapitel für Kapitel ab Kapitel 1 (siehe README); fehlt es, startet Alexa das Album wie bisher
      items: [
        { name: 'Peppa Wutz', genre: 'ab 3', emoji: '🐷', cat: 'Kleinkinder', dz: 'Peppa Pig Hörspiele', cmd: 'spiele das Album Peppa Wutz Folge 1 auf Deezer' },
        { name: 'PAW Patrol', genre: 'ab 3', emoji: '🐶', cat: 'Kleinkinder', dz: 'PAW Patrol' },
        { name: 'Der kleine Drache Kokosnuss', genre: 'ab 3', emoji: '🐉', cat: 'Kleinkinder', dz: 'Der kleine Drache Kokosnuss' },
        { name: 'Der kleine Rabe Socke', genre: 'ab 3', emoji: '🐦', cat: 'Kleinkinder', dz: 'Der kleine Rabe Socke' },
        { name: 'Benjamin Blümchen', genre: 'ab 3', emoji: '🐘', cat: 'Kleinkinder', dz: 'Benjamin Blümchen' },
        { name: 'Conni', genre: 'ab 3', emoji: '👧', cat: 'Kleinkinder', dz: 'Conni' },
        { name: 'Feuerwehrmann Sam', genre: 'ab 3', emoji: '🚒', cat: 'Kleinkinder', dz: 'Feuerwehrmann Sam' },
        { name: 'Pettersson und Findus', genre: 'ab 3', emoji: '🐓', cat: 'Klassiker', dz: 'Pettersson und Findus' },
        { name: 'Pumuckl', genre: 'ab 4', emoji: '👻', cat: 'Klassiker', dz: 'Meister Eder und sein Pumuckl' },
        { name: 'Die Eiskönigin', genre: 'ab 4', emoji: '❄️', cat: 'Fantasy & Märchen', dz: 'Die Eiskönigin', cmd: 'spiele das Album Die Eiskönigin Völlig unverfroren Das Original-Hörspiel zum Film auf Deezer' },
        { name: 'Bibi Blocksberg', genre: 'ab 5', emoji: '🧹', cat: 'Fantasy & Märchen', dz: 'Bibi Blocksberg', cmd: 'spiele das Album Bibi Blocksberg Folge 1 auf Deezer' },
        { name: 'Lillifee', genre: 'ab 4', emoji: '🧚', cat: 'Fantasy & Märchen', dz: 'Lillifee' },
        { name: 'Das Sams', genre: 'ab 6', emoji: '🎩', cat: 'Fantasy & Märchen', dz: 'Das Sams' },
        { name: 'Bibi & Tina', genre: 'ab 6', emoji: '🐴', cat: 'Abenteuer', dz: 'Bibi & Tina' },
        { name: 'Hanni und Nanni', genre: 'ab 8', emoji: '🎀', cat: 'Abenteuer', dz: 'Hanni und Nanni' },
        { name: 'Die Schule der magischen Tiere', genre: 'ab 8', emoji: '🦉', cat: 'Abenteuer', dz: 'Die Schule der magischen Tiere' },
        { name: 'Der König der Löwen', genre: 'ab 4', emoji: '🦁', cat: 'Abenteuer', dz: 'Der König der Löwen', cmd: 'spiele das Album Der König der Löwen Das Original-Hörspiel zum Film auf Deezer' },
        { name: 'Die drei ??? Kids', genre: 'ab 7', emoji: '🔍', cat: 'Krimi', dz: 'Die drei ??? Kids', cmd: 'spiele Die drei Fragezeichen Kids auf Deezer' },
        { name: 'TKKG', genre: 'ab 8', emoji: '🕵️', cat: 'Krimi', dz: 'TKKG' },
      ],
    },
  },
  theme: 'dark', ambient_after: 0, radarUrl: '',
  // Weihnachts-Theme: die Lichterkette am Baum im Hintergrund leuchtet, solange dieser Schalter an ist (Automation „Weihnachtsdeko“)
  xmasLights: 'switch.weihnachtsbeleuchtung',
  quick: [['builtin:goodnight', 'Gute Nacht', 'moon'], ['scene.wohnzimmer_wohnzimmer_tv_schauen', 'TV schauen', 'tv'], ['scene.wohnzimmer_gemutlich', 'Gemütlich', 'sofa'], ['scene.wohnzimmer_normal', 'Normal', 'bulb'], ['scene.wohnzimmer_essenszeit', 'Essenszeit', 'cook'], ['script.essen', 'Essen', 'cook']],
  // Einkaufsliste & Rezepte (HA-To-do-Listen); quick = Schnellknöpfe zum Eintragen
  shopping: { list: 'todo.einkaufsliste', recipes: 'todo.rezepte', quick: ['Milch', 'Brot', 'Eier', 'Butter', 'Käse', 'Obst', 'Gemüse', 'Kaffee', 'Toilettenpapier'] },
  music: {
    all: { name: 'Überall', media: 'media_player.uberall', notify: 'notify.uberall_durchsagen' },
    speakers: [
      { name: 'Wohnzimmer', icon: 'sofa', media: ['media_player.wohnzimmer', 'media_player.wohnzimmer_wohnzimmer'], notify: 'notify.wohnzimmer_durchsagen' },
      { name: 'Küche', icon: 'cook', media: ['media_player.jenny_patrick', 'media_player.kuche_jenny_patrick'], notify: 'notify.jenny_patrick_durchsagen' },
      { name: 'Nele', icon: 'heart', media: ['media_player.kinderzimmer', 'media_player.nele_nele_alexa'], notify: 'notify.kinderzimmer_durchsagen' },
      { name: 'Leonie', icon: 'star', media: ['media_player.leonie_leonie_alexa'], notify: 'notify.badezimmer_durchsagen' },
      { name: 'Lisa', icon: 'sparkle', media: ['media_player.patricks_echo_dot'], notify: 'notify.patricks_echo_dot_durchsagen' },
    ],
    phrases: ['Essen ist fertig!', 'Bitte Zähne putzen.', 'Ab ins Bett, gute Nacht!', 'Wir fahren gleich los.'],
  },
  wasteNames: { biomuell: ['Biotonne', '#a3e635'], papier: ['Papiertonne', '#60a5fa'], gelbe_tonne: ['Gelbe Tonne', '#facc15'], restmuell: ['Restmüll', '#94a3b8'], schadstoffe: ['Schadstoffmobil', '#fb923c'] },
  critical: ['light', 'climate', 'lock', 'cover', 'alarm_control_panel', 'vacuum', 'fan'],
  ignore: ['music_assistant', 'p2s_'],
  power: {
    priceEntity: 'input_number.strompreis',
    price: null,
    pv: { now: 'sensor.power_production_now', today: 'sensor.energy_production_today', tomorrow: 'sensor.energy_production_tomorrow', remaining: 'sensor.energy_production_today_remaining' },
    devices: [
      ['sensor.lichterkette_wintergarten_leistung', 'sensor.lichterkette_wintergarten_energie_gesamt', '3D-Drucker', 'printer'],
      ['sensor.kuche_kuhlschrank_leistung', 'sensor.kuche_kuhlschrank_energie_gesamt', 'Kühlschrank', 'plug'],
      ['sensor.lsc_power_plug_eu_incl_power_meter_leistung', 'sensor.lsc_power_plug_eu_incl_power_meter_energie_gesamt', 'Kühlschrank Wintergarten', 'plug'],
      ['sensor.lsc_power_plug_eu_incl_power_meter_2_leistung', 'sensor.lsc_power_plug_eu_incl_power_meter_2_energie_gesamt', 'Spülmaschine', 'plug'],
      ['sensor.lsc_power_plug_eu_incl_power_meter_3_leistung', 'sensor.lsc_power_plug_eu_incl_power_meter_3_energie_gesamt', 'Trockner', 'plug'],
      ['sensor.badezimmer_waschmaschine_leistung', 'sensor.badezimmer_waschmaschine_energie_gesamt', 'Waschmaschine', 'plug'],
      ['sensor.kuche_kuche_kochfeld_leistung', 'sensor.kuche_kuche_kochfeld_energie', 'Küche Kochfeld', 'cook'],
      ['sensor.wohnzimmer_sofa_indirekt_leistung', 'sensor.wohnzimmer_sofa_indirekt_energie', 'Sofa indirekt', 'bulb'],
      ['sensor.wohnzimmer_wohnzimmer_sofa_sofa_licht_leistung', 'sensor.wohnzimmer_wohnzimmer_sofa_sofa_licht_energie', 'Sofa Ecke Licht', 'bulb'],
      ['sensor.flur_vorne_flur_vorne_kleines_licht_leistung', 'sensor.flur_vorne_flur_vorne_kleines_licht_energie', 'Flur vorne Licht', 'bulb'],
      ['sensor.steckdose_flur_hinten_power', 'sensor.steckdose_flur_hinten_energy', 'Steckdose Flur hinten', 'plug'],
    ],
  },
  plant: { entity: 'input_datetime.zuletzt_gegossen', name: 'Pflanzen', days: 7 },
  printer: {
    name: 'Bambu Lab P2S', prefix: 'sensor.p2s_22e8bj610701482_',
    camera: 'camera.p2s_22e8bj610701482_kamera', light: 'light.p2s_22e8bj610701482_druckraumbeleuchtung', power: 'switch.wintergarten_3d_drucker_steckdose_1',
    online: 'binary_sensor.p2s_22e8bj610701482_online', door: 'binary_sensor.p2s_22e8bj610701482_gehausetur', error: 'binary_sensor.p2s_22e8bj610701482_druckfehler', hms: 'binary_sensor.p2s_22e8bj610701482_hms_fehler',
    energyJob: 'sensor.3d_druck_energie_aktueller_job', energyTotal: 'sensor.3d_druck_energie_gesamt', energyYear: 'sensor.3d_drucker_strom_jahr', cost: 'sensor.3d_druck_kosten_aktueller_druck', filamentCost: 'sensor.3d_druck_filamentkosten_aktueller_job',
    powerW: 'sensor.lichterkette_wintergarten_leistung', volt: 'sensor.lichterkette_wintergarten_spannung',
  },
  batteryLow: 20,
  bath: {
    room: 'bad',
    // Integration „Badezimmer Presence“: Präfix ihrer Entitäten. Daraus kommen Statistik (Dusche | WC | Gesamt),
    // Warnung „Klodeckel zu lange offen“, Schalter „belegt (manuell)“ und Knopf „Freigeben“. Ohne Präfix gilt `stats`.
    presence: 'badezimmer_presence',
    stats: [
      ['sensor.badezimmer_presence_dusche_anzahl_heute', 'Duschen heute', ''], ['sensor.badezimmer_presence_dusche_minuten_heute', 'Minuten heute', 'min'],
      ['sensor.badezimmer_presence_dusche_anzahl_woche', 'Diese Woche', ''], ['sensor.badezimmer_presence_dusche_minuten_woche', 'Minuten Woche', 'min'],
      ['sensor.badezimmer_presence_dusche_anzahl_monat', 'Dieser Monat', ''], ['sensor.badezimmer_presence_dusche_minuten_monat', 'Minuten Monat', 'min'],
      ['sensor.badezimmer_presence_dusche_durchschnitt_heute', 'Ø Dauer heute', 'min'], ['sensor.badezimmer_presence_dusche_anzahl', 'Gesamt', ''],
    ],
  },
  // Wandtablet (Fully Kiosk über die Home-Assistant-Integration): Helligkeit und die Automation „Helligkeit nach Tageszeit“
  tablet: { name: 'Wandtablet', brightness: 'number.tab_a9_von_patrick_bildschirmhelligkeit', auto: 'automation.wandtablet_helligkeit_nach_tageszeit', battery: 'sensor.tab_a9_von_patrick_batterie', plugged: 'binary_sensor.tab_a9_von_patrick_eingesteckt' },
  rooms: [
    { id: 'wohnzimmer', name: 'Wohnzimmer', icon: 'sofa', temp: 'sensor.0x00158d008b860ecb_temperature', hum: 'sensor.0x00158d008b860ecb_humidity', climate: 'climate.wohnzimmer_esstisch', climate_more: ['climate.wohnzimmer_hinter_sofa', 'climate.wohnzimmer_wintergarten'], heat: { status: 'sensor.wohnzimmer_heizung_status', switch: 'switch.wohnzimmer_heizung_regelung_aktiv' }, window: ['binary_sensor.fenster_wohnzimmer'], lights: ['light.wohnzimmer_sofa', 'light.sofa_indirekt', 'light.bilderleiste', 'light.flur_vorne_1'], media: ['media_player.wohnzimmer_google_tv', ['media_player.wohnzimmer', 'media_player.wohnzimmer_wohnzimmer']] },
    { id: 'kueche', name: 'Küche', icon: 'cook', temp: 'sensor.kuche_temperatur_temperature', hum: 'sensor.kuche_temperatur_humidity', window: ['binary_sensor.balkontur_contact'], lights: ['light.kuche_kochfeld', 'light.lsc_smart_led_strip_rgbcctic_5m'], media: [['media_player.jenny_patrick', 'media_player.kuche_jenny_patrick']] },
    { id: 'schlafzimmer', name: 'Schlafzimmer', icon: 'bed', temp: 'sensor.schlafzimmer_temperatur_temperature', hum: 'sensor.schlafzimmer_temperatur_humidity', climate: 'climate.schlafzimmer', window: ['binary_sensor.fenster_schlafzimmer'], lights: ['light.bett_patrick', 'light.schlafzimmer_patrick_nachtlicht'], media: ['media_player.fernseher_im_schlafzimmer', 'media_player.fernseher_im_schlafzimmer_2'] },
    { id: 'leonie', name: 'Leonie', icon: 'star', temp: 'sensor.leonie_temp_temperature', hum: 'sensor.leonie_temp_humidity', climate: 'climate.leonie_hz', window: ['binary_sensor.leonie_leonie_fenster'], lights: ['light.leonie_bett_licht'], media: ['media_player.leonie_leonie_alexa'] },
    { id: 'nele', name: 'Nele', icon: 'heart', temp: 'sensor.nele_temperatur_temperature', hum: 'sensor.nele_temperatur_humidity', climate: 'climate.kleines_kinderzimmer', window: ['binary_sensor.lisa_fenster_contact'], media: [['media_player.kinderzimmer', 'media_player.nele_nele_alexa']] },
    { id: 'lisa', name: 'Lisa', icon: 'sparkle', temp: 'sensor.lisa_temperatur_temperature_2', hum: 'sensor.lisa_temperatur_humidity_2', climate: 'climate.gr_kinderzimmer_1_hz', climate_more: ['climate.gr_kinderzimmer_2_hz'], window: ['binary_sensor.fenster_grosses_kinderzimmer'], media: ['media_player.patricks_echo_dot'] },
    { id: 'bad', name: 'Bad', icon: 'bath', temp: 'sensor.0x00158d008b862b8b_temperature', hum: 'sensor.badezimmer_luftfeuchtigkeit', climate: 'climate.grosses_badezimmer_v', climate_more: ['climate.grosses_badezimmer_h'], window: ['binary_sensor.fenster_bad_gr'], lights: ['light.badezimmer_licht_schalter_1', 'light.flur_vorne_2'] },
    { id: 'flur', name: 'Flur', icon: 'door', temp: 'sensor.flur_vorne_temperature', hum: 'sensor.flur_vorne_humidity', lights: ['light.flur_vorne_flur_vorne_kleines_licht', 'light.steckdose_flur_hinten'] },
    { id: 'wintergarten', name: 'Wintergarten', icon: 'flower', temp: 'sensor.hp2550a_pro_v1_9_3_temperature_2', hum: 'sensor.hp2550a_pro_v1_9_3_humidity_2', window: ['binary_sensor.tur_wintergarten_contact'] },
    { id: 'kleines_bad', name: 'Kleines Bad', icon: 'shower', temp: 'sensor.hp2550a_pro_v1_9_3_indoor_temperature', hum: 'sensor.hp2550a_pro_v1_9_3_indoor_humidity' },
    { id: 'treppenhaus', name: 'Treppenhaus', icon: 'shoe', temp: 'sensor.treppenhaus_temperature', hum: 'sensor.treppenhaus_humidity' },
  ],
};

const ENUM = {
  very_comfortable: 'Sehr angenehm', comfortable: 'Angenehm', dry: 'Trocken', ok_but_humid: 'Okay, aber feucht', somewhat_uncomfortable: 'Etwas unangenehm', quite_uncomfortable: 'Ziemlich unangenehm', extremely_uncomfortable: 'Sehr unangenehm', severely_high: 'Extrem hoch',
  noticable_discomfort: 'Spürbares Unbehagen', evident_discomfort: 'Deutliches Unbehagen', great_discomfort: 'Großes Unbehagen', dangerous_discomfort: 'Gefährlich', heat_stroke: 'Hitzschlaggefahr',
  no_risk: 'Kein Risiko', unlikely: 'Unwahrscheinlich', probable: 'Wahrscheinlich', high: 'Hoch',
  cool: 'Kühl', slightly_cool: 'Leicht kühl', slightly_warm: 'Leicht warm', increased_discomfort: 'Erhöhtes Unbehagen', caution_heat_stress: 'Vorsicht, Hitzestress', danger_heat_stress: 'Gefahr, Hitzestress', extreme_danger: 'Extreme Gefahr',
  no_discomfort: 'Kein Unbehagen', less_than_half: 'Weniger als die Hälfte', more_than_half: 'Mehr als die Hälfte', most: 'Die meisten', everyone: 'Alle', dangerous: 'Gefährlich',
};
const TABS = [['home', 'Zuhause', 'home'], ['rooms', 'Räume', 'grid'], ['climate', 'Klima', 'thermo'], ['bath', 'Bad', 'bath'], ['weather', 'Wetter', 'cloudsun'], ['printer', 'Drucker', 'printer'], ['radio', 'Radio', 'radio']];

/* ───────────── Icons (eigene Strich-Icons, 24er Raster) ───────────── */
const ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  thermo: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  bath: '<path d="M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 21l-1 1M17 21l1 1"/>',
  cloudsun: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1M2 8h1M3.7 3.7l.7.7M12.3 3.7l-.7.7"/><path d="M8 20h9a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.4 3.4 0 0 0 8 20z"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M4 12h16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  wind: '<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  rain: '<path d="M7 15a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.6 1.5A3.4 3.4 0 0 1 17 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M4 21h16"/><circle cx="14.5" cy="12.5" r=".8" fill="currentColor"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-7 0-3-2-5-3.5-7-.3 2-1.5 3-2.5 3 0-3-1.5-6-4-8 0 4-4 6-4 12 0 4.3 3 7 7 7z"/>',
  power: '<path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  pen: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  minus: '<path d="M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M7.500 9h6M7.500 12.500h6M7.500 16h4"/>',
  recycle: '<path d="M20 12a8 8 0 0 0-13.500-5.800L4 8.500"/><path d="M4 4v4.500h4.500"/><path d="M4 12a8 8 0 0 0 13.500 5.800L20 15.500"/><path d="M20 20v-4.500h-4.500"/>',
  truck: '<path d="M2 16.500V7h11v9.500"/><path d="M13 10h4l3.500 3.500v3H13"/><circle cx="6.500" cy="17.500" r="1.800"/><circle cx="16.500" cy="17.500" r="1.800"/>',
  flower: '<circle cx="12" cy="12" r="2.200"/><path d="M12 9.800c-2-1.500-2-5 0-6.300 2 1.300 2 4.800 0 6.300zM14.200 12c1.500-2 5-2 6.300 0-1.300 2-4.800 2-6.300 0zM12 14.200c2 1.500 2 5 0 6.300-2-1.300-2-4.800 0-6.300zM9.800 12c-1.500 2-5 2-6.300 0 1.300-2 4.800-2 6.300 0z"/>',
  fuel: '<path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>',
  sofa: '<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/>',
  cook: '<path d="M6 13h12v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M8 13a4 4 0 1 1 1.5-7.7 3.5 3.5 0 0 1 5 0A4 4 0 1 1 16 13"/>',
  bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  heart: '<path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.300 12 20 12 20z"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.200-1.800z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  speaker: '<rect x="5" y="2.5" width="14" height="19" rx="3"/><circle cx="12" cy="14" r="3.5"/><path d="M12 7h.01"/>',
  radio: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 5 6 2M16 5l2-3M7 13h.01M11 13h.01M15 13h.01M7 16h10"/>',
  announce: '<path d="M3 10.5v3a1 1 0 0 0 1 1h3l6 4.5v-14L7 9.5H4a1 1 0 0 0-1 1z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19.2 5.8a9 9 0 0 1 0 12.4"/>',
  prev: '<path d="M18 6 9 12l9 6z"/><path d="M6 6v12"/>',
  next: '<path d="M6 6l9 6-9 6z"/><path d="M18 6v12"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  arrowdown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  arrowup: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.500v.1"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7"/>',
  snow: '<path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5L4.9 17.5"/><path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/>',
  gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/>',
  spool: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
  dots: '<circle cx="5.500" cy="12" r="1.600" fill="currentColor"/><circle cx="12" cy="12" r="1.600" fill="currentColor"/><circle cx="18.500" cy="12" r="1.600" fill="currentColor"/>',
  cal: '<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/>',
  cart: '<path d="M3 4h2.500l2 11h10.500l2-8H6.500"/><circle cx="9.500" cy="19.500" r="1.400"/><circle cx="16.500" cy="19.500" r="1.400"/>',
  leaf: '<path d="M5 19c0-8 4-13 15-14 0 10-5 15-13 15"/><path d="M5 19c3-5 6-8 10-10"/>',
  printer: '<path d="M7 9V3.500h10V9"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v6.500H7z"/>',
  battery: '<rect x="2.500" y="7" width="17" height="10" rx="2.500"/><path d="M22 10.500v3"/><path d="M6 10.500v3M9.500 10.500v3" />',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.500" cy="6" r="1" fill="currentColor"/><circle cx="4.500" cy="12" r="1" fill="currentColor"/><circle cx="4.500" cy="18" r="1" fill="currentColor"/>',
  broom: '<path d="M19 3l-7.2 8.8"/><path d="M8.4 10l5.6 5.6c-1.1 3-3.9 5.4-9.4 5.4 1.2-2.9.9-5.6 3.8-11z"/>',
  mop: '<path d="M15 3l-3.500 10"/><path d="M6.500 13.500h10l1.500 7H5z"/><path d="M9.500 17v3.500M13 17v3.500"/>',
  robovac: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3.500V6"/>',
  vacuum: '<path d="M15 3l-3 11"/><path d="M4.500 20l2.500-6h9.500l2.500 6z"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2.500"/><circle cx="12" cy="13" r="4.500"/><path d="M7.500 6.500h2M13 6.500h3.500"/>',
  counter: '<path d="M3 12h18v3H3z"/><path d="M5 15v5M19 15v5"/><path d="M9 12V8h5v4"/><path d="M14 9h1.500a1.200 1.200 0 0 1 0 2.400H14"/>',
  sponge: '<rect x="3.500" y="8" width="17" height="9" rx="2.500"/><path d="M8 12.500h.01M12 11.500h.01M16 12.500h.01M10 14.500h.01M14 14.500h.01"/><path d="M8 5.500h.01M12 4h.01M15 5.500h.01"/>',
  dishwasher: '<rect x="4" y="3" width="16" height="18" rx="2.500"/><path d="M4 8h16M7.500 5.500h.01"/><path d="M8 12.500h8M8 16h8"/>',
  filter: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 5v14M12 5v14M16 5v14"/>',
  shower: '<path d="M4 21V7a3 3 0 0 1 3-3h7v2"/><path d="M9 11a5 5 0 0 1 10 0z"/><path d="M11 14.500V16M14 14.500V16M17 14.500V16M12.500 18v1.500M15.500 18v1.500"/>',
  fridge: '<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M6 10h12M9.500 6v2M9.500 13v3"/>',
  spray: '<path d="M8.500 11.500h7V21h-7z"/><path d="M10 11.500V8h5.500l2-1.500"/><path d="M19 9h2M18.500 11.500l2 .8"/>',
  toilet: '<rect x="7" y="3" width="10" height="5" rx="1.500"/><path d="M5 11h14c0 4-2 6.500-5 7.200V21h-4v-2.800C7 17.500 5 15 5 11z"/>',
  faucet: '<path d="M4 9h8a4 4 0 0 1 4 4v1"/><path d="M8 9V5M5.500 5h5"/><path d="M16 17c-1 1.300-1.500 2-1.500 2.800a1.500 1.500 0 0 0 3 0C17.500 19 17 18.300 16 17z"/>',
  coffee: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 8h14"/><path d="M9 14h6v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/>',
  stove: '<rect x="4" y="3" width="16" height="18" rx="2.500"/><path d="M4 8h16"/><path d="M8 5.500h.01M12 5.500h.01M16 5.500h.01"/><rect x="7" y="11" width="10" height="7" rx="1.500"/>',
  hood: '<path d="M9.500 3h5l1 5h-7z"/><path d="M4 8h16l-2.500 7h-11z"/><path d="M9 19v2M12 19v2M15 19v2"/>',
  rug: '<rect x="4" y="7" width="16" height="10" rx="1.500"/><rect x="7" y="10" width="10" height="4" rx="1"/><path d="M4 9.500H2M4 14.500H2M20 9.500h2M20 14.500h2"/>',
  kettle: '<path d="M5 21h11l1-10a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4z"/><path d="M5.500 10L3 7"/><path d="M17 10h1.500a2 2 0 0 1 0 5H16.500"/><path d="M11 4v3"/>',
  cupboard: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M9.500 11v2M14.500 11v2"/>',
  mirror: '<ellipse cx="12" cy="10.500" rx="6" ry="7.500"/><path d="M9 8l2-1.500"/><path d="M12 18v3.500M9 21.500h6"/>',
  drain: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 7v10M7 12h10"/>',
  curtains: '<path d="M2.500 4h19"/><path d="M4 4c0 5 .5 11-.5 16h6C8 15 9 8 9 4"/><path d="M20 4c0 5-.5 11 .5 16h-6C16 15 15 8 15 4"/>',
  wall: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.700h18M3 14.300h18M9 5v4.700M15 9.700v4.600M9 14.300V19"/>',
  radiator: '<rect x="3.500" y="6" width="3.500" height="12" rx="1.500"/><rect x="8" y="6" width="3.500" height="12" rx="1.500"/><rect x="12.500" y="6" width="3.500" height="12" rx="1.500"/><rect x="17" y="6" width="3.500" height="12" rx="1.500"/><path d="M6 18v2.500M18 18v2.500"/>',
  wardrobe: '<rect x="4" y="3" width="16" height="16" rx="2"/><path d="M12 3v16M9.500 10v2M14.500 10v2M7 19v2M17 19v2"/>',
  lswitch: '<rect x="6" y="3" width="12" height="18" rx="2.500"/><rect x="9.500" y="7" width="5" height="10" rx="1.200"/><path d="M12 9.500V12"/>',
  shoe: '<path d="M9 4c2 0 3 2 3 4.500S10.500 11 9 11 6 9 6 7.500 7 4 9 4z"/><path d="M8 14h4c.5 2.500-.5 6-2 6s-2.500-3.500-2-6z"/><path d="M16 9c1.500 0 2.200 1.500 2.200 3.200S17.300 15 16 15s-2-1.500-2-2.800S14.500 9 16 9z"/>',
  teddy: '<circle cx="12" cy="13" r="6"/><circle cx="7" cy="6.500" r="2.200"/><circle cx="17" cy="6.500" r="2.200"/><circle cx="12" cy="14.500" r="2"/><path d="M10 11h.01M14 11h.01"/>',
  brick: '<rect x="3" y="9" width="18" height="10" rx="1.500"/><path d="M6.500 9V6.500h3V9M14.500 9V6.500h3V9"/>',
  backpack: '<path d="M6.500 9a5.500 5.500 0 0 1 11 0v10a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z"/><rect x="9" y="13" width="6" height="5" rx="1"/><path d="M10 4V3h4v1"/>',
  table: '<rect x="3" y="7" width="18" height="3" rx="1"/><path d="M5.500 10v10M18.500 10v10M5.500 14h13"/>',
  microwave: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><rect x="6" y="8" width="8" height="8" rx="1.200"/><path d="M17.500 9h.01M17.500 12h.01M17.500 15h.01"/>',
  toaster: '<rect x="3.500" y="10" width="17" height="9" rx="3"/><path d="M7 10V6.500h4V10M13 10V6.500h4V10"/><path d="M17 14.500h1.500"/>',
  waterfilter: '<path d="M12 3c-3.500 4.500-6 7.500-6 10.500a6 6 0 0 0 12 0C18 10.500 15.500 7.500 12 3z"/><path d="M9.500 13.500l2 2 3.500-4"/>',
  handwash: '<path d="M12 3c-2 2.500-3.500 4.300-3.500 6.200a3.500 3.500 0 0 0 7 0C15.500 7.300 14 5.500 12 3z"/><path d="M3.500 16h4l3 1.500h4a1.500 1.500 0 0 1 0 3H9.500L7.500 20h-4z"/>',
  cloth: '<path d="M5 5l14-1 1 9-14 2z"/><path d="M5 5l-1 5M7 17.500l-.5 3M12 16.500v3M17 15.700v3"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M10.8 18.4h2.4"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 2H4.4z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
  unlock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 7.6-1.7"/>',
  backspace: '<path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="M16 9.5l-5 5M11 9.5l5 5"/>',
  lock: '<rect x="4.500" y="10.500" width="15" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  wrench: '<path d="M14.500 6.500a4 4 0 0 0 5 5L21 13l-8 8a2.100 2.100 0 0 1-3-3l8-8z" transform="translate(-1 -1)"/><path d="M8 8 5 5"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.500-4M4 13a8 8 0 0 0 14.500 4"/><path d="M5.500 3v4h4M18.500 21v-4h-4"/>',
  plug: '<path d="M9 3v5M15 3v5M6.500 8h11v3a5.500 5.500 0 0 1-11 0z"/><path d="M12 16.500V21"/>',
};
const ic = (n, s = 22, sw = 1.7) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;

/* ───────────── Helfer ───────────── */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NF = {}; // Zahlenformate je Nachkommastellen, einmal erzeugt (toLocaleString legt bei jedem Aufruf ein neues an)
const de = (v, d = 1) => (v == null || isNaN(v)) ? '–' : (NF[d] || (NF[d] = new Intl.NumberFormat('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }))).format(Number(v));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const tempHue = t => 215 - clamp((t - 14) / 14, 0, 1) * 190;
const tempCol = (t, l = 62) => `hsl(${tempHue(t)} 92% ${l}%)`;
const okv = v => v !== undefined && v !== null && v !== 'unavailable' && v !== 'unknown';
const dom = e => e.split('.')[0];
const HM = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' });
const hhmm = d => { if (!d) return '–'; const t = new Date(d); return isNaN(t) ? 'Invalid Date' : HM.format(t); };
const COND = {
  sunny: 'Sonnig', 'clear-night': 'Klare Nacht', partlycloudy: 'Teils bewölkt', cloudy: 'Bewölkt', rainy: 'Regen', pouring: 'Starkregen',
  lightning: 'Gewitter', 'lightning-rainy': 'Gewitter & Regen', snowy: 'Schnee', 'snowy-rainy': 'Schneeregen', fog: 'Nebel', hail: 'Hagel',
  windy: 'Windig', 'windy-variant': 'Windig & wolkig', exceptional: 'Außergewöhnlich',
};
const arc = (cx, cy, r, a0, a1) => {
  const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${(a1 - a0) > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};
const smooth = pts => {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
};

/* ───────────── Animierte Wetter-Icons ───────────── */
const CLOUD = 'M20 50a11 11 0 0 1-1.5-21.9A15 15 0 0 1 47.600 26 12.500 12.500 0 0 1 46 50z';
const wx = (cond, size = 64) => {
  const defs = '<defs><linearGradient id="wg-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#f59e0b"/></linearGradient><linearGradient id="wg-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".97"/><stop offset="1" stop-color="#aebbd8" stop-opacity=".92"/></linearGradient><linearGradient id="wg-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient><linearGradient id="wg-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0e7ff"/><stop offset="1" stop-color="#a5b4fc"/></linearGradient></defs>';
  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="-1.600" y="-19" width="3.200" height="6.500" rx="1.600" fill="#fbbf24" transform="rotate(${a})"/>`).join('');
  const sun = (x, y, r, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="spin">${rays}</g><circle r="${r}" fill="url(#wg-s)"/></g>`;
  const cloud = (t = '', f = 'wg-c') => `<path class="drift" transform="${t}" d="${CLOUD}" fill="url(#${f})"/>`;
  const drops = n => [0, 1, 2].slice(0, n).map(i => `<path class="drop" style="animation-delay:${i * .35}s" d="M${24 + i * 9} 52l-2 6" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/>`).join('');
  const flakes = [0, 1, 2].map(i => `<circle class="drop" style="animation-delay:${i * .5}s" cx="${24 + i * 9}" cy="55" r="2" fill="#fff"/>`).join('');
  let g;
  switch (cond) {
    case 'sunny': g = sun(32, 32, 11, 1.2); break;
    case 'clear-night': g = '<path d="M40 12a19 19 0 1 0 12 33A15 15 0 0 1 40 12z" fill="url(#wg-m)"/><circle class="tw" cx="14" cy="16" r="1.600" fill="#fff"/><circle class="tw" style="animation-delay:.8s" cx="22" cy="8" r="1.200" fill="#fff"/><circle class="tw" style="animation-delay:1.500s" cx="54" cy="14" r="1.300" fill="#fff"/>'; break;
    case 'partlycloudy': g = sun(24, 24, 9, 1) + cloud('translate(4 3)'); break;
    case 'rainy': g = cloud('translate(0 -4)') + drops(3); break;
    case 'pouring': g = cloud('translate(0 -4)', 'wg-d') + drops(3); break;
    case 'lightning': g = cloud('translate(0 -4)', 'wg-d') + '<path class="flash" d="M34 38 26 52h7l-3 10 11-15h-7z" fill="#fde047"/>'; break;
    case 'lightning-rainy': g = cloud('translate(0 -4)', 'wg-d') + '<path class="flash" d="M34 38 26 52h7l-3 10 11-15h-7z" fill="#fde047"/>' + drops(1); break;
    case 'snowy': case 'snowy-rainy': case 'hail': g = cloud('translate(0 -4)') + flakes; break;
    case 'fog': g = cloud('translate(0 -8)') + '<path d="M12 48h40M18 55h34" stroke="#cbd5e1" stroke-width="3.500" stroke-linecap="round" class="drift"/>'; break;
    case 'windy': case 'windy-variant': g = '<path class="drift" d="M10 26h30a7 7 0 1 0-7-7M10 36h40a7 7 0 1 1-7 7M10 46h20" fill="none" stroke="#cbd5e1" stroke-width="3.500" stroke-linecap="round"/>'; break;
    default: g = cloud('translate(0 0)') + cloud('translate(-8 8) scale(.8)', 'wg-d');
  }
  return `<svg class="wx" width="${size}" height="${size}" viewBox="0 0 64 64">${defs}${g}</svg>`;
};

/* ───────────── Stylesheet ───────────── */
const CSS = `
:host{display:block;--wh:255,255,255;--bg0:#060a16;--tx:#f4f7ff;--tx2:rgba(244,247,255,.64);--tx3:rgba(244,247,255,.52);--line:rgba(var(--wh),.1);
  --acc:#5eead4;--acc2:#818cf8;--warm:#fbbf24;--bad:#fb7185;--ok:#34d399;--r:28px;
  --b1:rgba(99,102,241,.55);--b2:rgba(20,184,166,.45);--b3:rgba(236,72,153,.28);--b4:rgba(56,189,248,.35);
  font-family:ui-sans-serif,"SF Pro Display","Inter","Segoe UI",Roboto,system-ui,sans-serif;color:var(--tx);min-height:calc(100vh - var(--header-height,0px));
  -webkit-font-smoothing:antialiased;text-align:left}
*{box-sizing:border-box;margin:0;padding:0}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.app{position:relative;min-height:inherit;background:var(--bg0);overflow:hidden;isolation:isolate}
.app[data-tod=day]{--bg0:#0a1428;--b1:rgba(59,130,246,.55);--b2:rgba(45,212,191,.5);--b3:rgba(251,191,36,.3);--b4:rgba(56,189,248,.45)}
.app[data-tod=dusk]{--bg0:#120a24;--b1:rgba(168,85,247,.5);--b2:rgba(244,114,182,.4);--b3:rgba(251,146,60,.38);--b4:rgba(99,102,241,.45)}
/* Hintergrund */
.bg{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.blob{position:absolute;border-radius:50%;filter:blur(90px);will-change:transform;transition:background 2s}
.b1{width:55vmax;height:55vmax;left:-12vmax;top:-18vmax;background:radial-gradient(circle,var(--b1),transparent 65%);animation:d1 38s ease-in-out infinite alternate}
.b2{width:48vmax;height:48vmax;right:-14vmax;top:8vmax;background:radial-gradient(circle,var(--b2),transparent 65%);animation:d2 46s ease-in-out infinite alternate}
.b3{width:42vmax;height:42vmax;left:20vmax;bottom:-22vmax;background:radial-gradient(circle,var(--b3),transparent 65%);animation:d3 52s ease-in-out infinite alternate}
.b4{width:32vmax;height:32vmax;right:10vmax;bottom:-10vmax;background:radial-gradient(circle,var(--b4),transparent 65%);animation:d1 60s ease-in-out infinite alternate-reverse}
@keyframes d1{to{transform:translate(8vmax,6vmax) scale(1.15)}}@keyframes d2{to{transform:translate(-9vmax,10vmax) scale(.9)}}@keyframes d3{to{transform:translate(7vmax,-8vmax) scale(1.2)}}
.grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
canvas.fx{position:absolute;top:0;left:0;width:100%;height:min(100%,100vh,1400px)}
/* Layout */
.shell{display:grid;grid-template-columns:92px minmax(0,1fr);min-height:inherit}
nav{position:sticky;top:0;align-self:start;height:calc(100vh - var(--header-height,0px));display:flex;flex-direction:column;align-items:center;gap:8px;padding:22px 0}
.logo{width:46px;height:46px;border-radius:16px;margin-bottom:14px;background:conic-gradient(from 210deg,#5eead4,#818cf8,#f472b6,#fbbf24,#5eead4);filter:saturate(1.1);box-shadow:0 0 28px rgba(129,140,248,.55);position:relative;animation:spinslow 18s linear infinite}
.logo::after{content:"";position:absolute;inset:3px;border-radius:13px;background:#0b1226}
.logo::before{content:"";position:absolute;inset:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#5eead4 55%,#818cf8);z-index:2}
@keyframes spinslow{to{filter:hue-rotate(360deg) saturate(1.1)}}
.nb{position:relative;width:56px;height:56px;border-radius:19px;display:grid;place-items:center;color:var(--tx3);transition:all .3s cubic-bezier(.2,.8,.2,1)}
.nb:hover{color:var(--tx);background:rgba(var(--wh),.06)}
.nb.on{color:#fff;background:linear-gradient(145deg,rgba(94,234,212,.25),rgba(129,140,248,.25));box-shadow:inset 0 0 0 1px rgba(var(--wh),.14),0 8px 24px -8px rgba(94,234,212,.5)}
.nb .lab{position:absolute;left:66px;padding:5px 10px;border-radius:10px;background:#0b1226;border:1px solid var(--line);font-size:12px;opacity:0;pointer-events:none;transform:translateX(-4px);transition:.2s;white-space:nowrap;z-index:5}
.nb:hover .lab{opacity:1;transform:none}
.nb .bd{position:absolute;top:6px;right:6px;min-width:18px;height:18px;border-radius:9px;background:var(--warm);color:#1a1202;font-size:11px;font-weight:700;display:grid;place-items:center;padding:0 5px;box-shadow:0 0 12px rgba(251,191,36,.7)}
.sp{flex:1}
main{padding:26px 28px 40px 8px;max-width:1380px;width:100%}
.bento{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}
.s3{grid-column:span 3}.s4{grid-column:span 4}.s5{grid-column:span 5}.s6{grid-column:span 6}.s7{grid-column:span 7}.s8{grid-column:span 8}.s12{grid-column:span 12}
/* Karten */
.c{position:relative;border-radius:var(--r);padding:20px;overflow:hidden;background:linear-gradient(150deg,rgba(var(--wh),.1),rgba(var(--wh),.035));border:1px solid var(--line);
  backdrop-filter:blur(26px) saturate(150%);-webkit-backdrop-filter:blur(26px) saturate(150%);box-shadow:0 24px 50px -24px rgba(0,0,0,.7),inset 0 1px 0 rgba(var(--wh),.1)}
.c::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .35s;background:radial-gradient(360px circle at var(--mx,50%) var(--my,0%),rgba(var(--wh),.13),transparent 60%)}
.c:hover::before{opacity:1}
.tap{cursor:pointer;transition:transform .3s cubic-bezier(.2,.8,.2,1),border-color .3s,box-shadow .3s}
.tap:hover{transform:translateY(-3px);border-color:rgba(var(--wh),.22)}.tap:active{transform:scale(.985)}
.enter .c{animation:rise .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*50ms)}
@keyframes rise{from{opacity:0;transform:translateY(22px) scale(.98)}to{opacity:1;transform:none}}
.h{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--tx3);margin-bottom:14px}
.h .i{opacity:.8}.h .r{margin-left:auto;letter-spacing:0;text-transform:none;font-weight:500;font-size:12px;color:var(--tx2)}
.big{font-weight:200;line-height:1;letter-spacing:-.03em}
small.u{font-size:.4em;font-weight:300;color:var(--tx2);letter-spacing:0;margin-left:3px}
/* Hero */
.hero{min-height:250px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(120% 140% at 0% 0%,rgba(94,234,212,.18),transparent 55%),radial-gradient(90% 120% at 100% 100%,rgba(129,140,248,.2),transparent 55%),linear-gradient(150deg,rgba(var(--wh),.09),rgba(var(--wh),.03))}
.hello{font-size:15px;color:var(--tx2);font-weight:500}
.clock{font-size:clamp(64px,9vw,112px)}
.clock span{opacity:.55;animation:blink 2s steps(2) infinite}@keyframes blink{50%{opacity:.1}}
.date{font-size:16px;color:var(--tx2);margin-top:6px}
.sum{margin-top:18px;font-size:15px;line-height:1.55;color:var(--tx);max-width:46ch}.sum b{font-weight:600;color:var(--acc)}.sum b.w{color:var(--warm)}.sum b.r{color:var(--bad)}
.pp{display:flex;gap:10px;flex-wrap:wrap}
.pc{display:flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;border-radius:999px;background:rgba(var(--wh),.07);border:1px solid var(--line);font-size:13px}
.av{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:13px;background:linear-gradient(135deg,#5eead4,#818cf8);color:#08122a;position:relative;background-size:cover;background-position:center}
.av::after{content:"";position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;background:var(--ok);border:2px solid #0b1226}
.pc.away .av::after{background:#64748b}.pc small{color:var(--tx3);display:block;font-size:11px}
/* Wetter-Hero */
.wxh{display:flex;flex-direction:column;justify-content:space-between;min-height:250px;background:radial-gradient(100% 90% at 80% 0%,var(--wglow,rgba(56,189,248,.3)),transparent 60%),linear-gradient(150deg,rgba(var(--wh),.09),rgba(var(--wh),.03))}
.wx{display:block;overflow:visible}.spin{animation:spin 24s linear infinite;transform-origin:0 0}@keyframes spin{to{transform:rotate(360deg)}}
.drift{animation:drift 7s ease-in-out infinite alternate}@keyframes drift{to{transform:translateX(3px)}}
.drop{animation:fall 1.1s linear infinite}@keyframes fall{0%{transform:translateY(-3px);opacity:0}30%{opacity:1}100%{transform:translateY(9px);opacity:0}}
.tw{animation:tw 3s ease-in-out infinite}@keyframes tw{50%{opacity:.15}}.flash{animation:fl 3s infinite}@keyframes fl{0%,88%,100%{opacity:1}90%{opacity:.1}93%{opacity:1}96%{opacity:.2}}
.wtop{display:flex;justify-content:space-between;align-items:flex-start}
.wtemp{font-size:76px}.wcond{font-size:15px;color:var(--tx2);margin-top:6px}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.chip{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:rgba(var(--wh),.07);border:1px solid var(--line);font-size:12.5px;color:var(--tx2)}
.chip b{color:var(--tx);font-weight:600}.chip .i{opacity:.8}
.mini{display:flex;gap:6px;margin-top:14px}
.mini div{flex:1;text-align:center;font-size:12px;color:var(--tx2);padding:8px 2px;border-radius:14px;background:rgba(var(--wh),.05)}
.mini .wx{margin:2px auto}.mini b{display:block;color:var(--tx);font-size:13px;font-weight:600}
/* Stat */
.st{display:flex;flex-direction:column;gap:12px;min-height:150px;justify-content:space-between}
.st .top{display:flex;align-items:center;justify-content:space-between}
.st .ico{width:42px;height:42px;border-radius:14px;display:grid;place-items:center;background:rgba(var(--wh),.08);color:var(--tx2);transition:.3s}
.st.hot .ico{background:rgba(251,191,36,.2);color:var(--warm);box-shadow:0 0 24px rgba(251,191,36,.4)}
.st.cool .ico{background:rgba(94,234,212,.18);color:var(--acc)}
.st.bad .ico{background:rgba(251,113,133,.2);color:var(--bad);box-shadow:0 0 24px rgba(251,113,133,.4)}
.st .v{font-size:46px}.st .l{font-size:13px;color:var(--tx2)}.st .sub{font-size:12px;color:var(--tx3);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* Räume */
.rg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.rg.big{grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.rm{padding:16px;display:flex;flex-direction:column;gap:12px;min-height:150px;transition:transform .3s cubic-bezier(.2,.8,.2,1),border-color .3s,box-shadow .5s,background .5s}
.rm.lit{border-color:rgba(var(--glow,251,191,36),.5);background:radial-gradient(130% 110% at 0% 0%,rgba(var(--glow,251,191,36),.26),transparent 62%),linear-gradient(150deg,rgba(var(--wh),.08),rgba(var(--wh),.03));box-shadow:0 20px 50px -22px rgba(var(--glow,251,191,36),.55),inset 0 1px 0 rgba(var(--wh),.1)}
.rt{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600}.rt .i{color:var(--tx2)}
.rt .wbd{margin-left:auto;color:#fb923c;display:grid;place-items:center;animation:pulse 1.8s ease-in-out infinite}
@keyframes pulse{50%{opacity:.35}}
.rmid{display:flex;align-items:center;gap:12px}
.ring{width:62px;height:62px;flex:none}.ring text{font-size:0}
.rv{font-size:34px}
.rb{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--tx2);margin-top:auto}.rb span{display:inline-flex;align-items:center;gap:4px}.rb .i{opacity:.8}
.rb .on{color:var(--warm)}.rb .heat{color:#fb923c}
.spark{width:100%;height:46px;display:block}
.sk{height:46px;border-radius:10px;background:linear-gradient(90deg,rgba(var(--wh),.04),rgba(var(--wh),.09),rgba(var(--wh),.04));background-size:200% 100%;animation:shim 1.4s infinite}@keyframes shim{to{background-position:-200% 0}}
/* Sonne */
.sunarc{width:100%;display:block}
.srow{display:flex;justify-content:space-between;font-size:12.5px;color:var(--tx2);margin-top:2px}.srow b{color:var(--tx);font-weight:600}
/* Extras */
.ex{display:flex;flex-direction:column;gap:6px}
.xr{display:flex;align-items:center;gap:12px;padding:12px;border-radius:18px;background:rgba(var(--wh),.05);border:1px solid transparent;transition:.25s;text-align:left;width:100%}
.xr:hover{background:rgba(var(--wh),.09)}.xr .ico{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:rgba(var(--wh),.08);color:var(--tx2);flex:none}
.xr .t{font-size:13.5px;font-weight:600}.xr .s{font-size:12px;color:var(--tx3);margin-top:1px}
.sw{margin-left:auto;width:44px;height:26px;border-radius:13px;background:rgba(var(--wh),.14);position:relative;transition:.3s;flex:none}
.sw::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.3s;box-shadow:0 2px 6px rgba(0,0,0,.4)}
.sw.on{background:linear-gradient(90deg,#5eead4,#818cf8)}.sw.on::after{left:21px}
/* Klima-Dial */
.dials{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.dial{display:flex;flex-direction:column;align-items:center;gap:6px;padding-bottom:16px}
.dial.heat{box-shadow:0 24px 60px -24px rgba(251,146,60,.55),inset 0 1px 0 rgba(var(--wh),.1);border-color:rgba(251,146,60,.35)}
.dn{align-self:stretch;display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px}.dn .pw{margin-left:auto;width:34px;height:34px;border-radius:12px;display:grid;place-items:center;background:rgba(var(--wh),.08);color:var(--tx2);transition:.25s}
.dn .pw.on{background:rgba(251,146,60,.22);color:#fb923c}
.dsvg{width:100%;max-width:220px;overflow:visible}
.dctr{position:relative;width:100%;max-width:220px;margin-top:-6px}
.dctr .mid{position:absolute;left:0;right:0;top:50%;transform:translateY(-52%);text-align:center}
.dctr .cur{font-size:50px}.dctr .tg{font-size:12px;color:var(--tx2);margin-top:4px}
.dctr .tg b{color:var(--tx);font-weight:600}
.dst{font-size:12px;color:var(--tx3);display:flex;align-items:center;gap:6px;margin-top:-4px}.dst.heat{color:#fb923c}
.dbt{display:flex;gap:14px;margin-top:6px}
.rbn{width:52px;height:52px;border-radius:18px;display:grid;place-items:center;background:rgba(var(--wh),.08);border:1px solid var(--line);transition:.25s}
.rbn:hover{background:rgba(var(--wh),.15)}.rbn:active{transform:scale(.92)}
/* Chart */
.chart{width:100%;display:block}.chart text{fill:rgba(244,247,255,.42);font-size:11px;font-family:inherit}
.leg{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:12px;font-size:12px;color:var(--tx2)}.leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px}
/* Bad */
.bstat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.bs{padding:14px;border-radius:20px;background:rgba(var(--wh),.05);border:1px solid var(--line)}.bs .v{font-size:32px}.bs .l{font-size:12px;color:var(--tx2);margin-top:6px}
.bstatus{min-height:220px;display:flex;flex-direction:column;justify-content:space-between}
.bstatus .v{font-size:56px;font-weight:200;letter-spacing:-.03em;line-height:1.05}
.pulse{width:14px;height:14px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 0 rgba(52,211,153,.6);animation:ping 2s infinite}
.pulse.busy{background:var(--bad);box-shadow:0 0 0 0 rgba(251,113,133,.6)}@keyframes ping{70%{box-shadow:0 0 0 14px rgba(52,211,153,0)}100%{box-shadow:0 0 0 0 rgba(52,211,153,0)}}
.pulse.busy{animation-name:ping2}@keyframes ping2{70%{box-shadow:0 0 0 14px rgba(251,113,133,0)}100%{box-shadow:0 0 0 0 rgba(251,113,133,0)}}
/* Vorhersage */
.fc{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:10px}
.fd{padding:14px 8px;border-radius:20px;background:rgba(var(--wh),.05);text-align:center;font-size:12.5px;color:var(--tx2);display:flex;flex-direction:column;align-items:center;gap:6px}
.fd b{color:var(--tx);font-size:14px;font-weight:600}.fd .lo{color:var(--tx3)}
.fd .bar{width:6px;height:56px;border-radius:3px;background:rgba(var(--wh),.1);position:relative;margin:2px 0}
.fd .bar i{position:absolute;left:0;right:0;border-radius:3px;background:linear-gradient(180deg,#fb923c,#38bdf8)}
.hr{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}.hr::-webkit-scrollbar{display:none}
.hh{flex:none;width:64px;padding:12px 4px;border-radius:18px;background:rgba(var(--wh),.05);text-align:center;font-size:12px;color:var(--tx2);display:flex;flex-direction:column;align-items:center;gap:4px}.hh b{color:var(--tx);font-size:14px}
.radar{width:100%;border-radius:20px;display:block;background:rgba(var(--wh),.04);min-height:120px;object-fit:cover}
/* Sheet */
.ov{position:fixed;inset:0;z-index:50;display:none;align-items:flex-end;justify-content:center;background:rgba(3,6,16,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.ov.show{display:flex;animation:fade .25s both}@keyframes fade{from{opacity:0}}
.sheet{width:min(720px,100%);max-height:88vh;overflow:auto;border-radius:34px 34px 0 0;padding:22px 22px 30px;background:linear-gradient(160deg,rgba(24,32,64,.96),rgba(10,16,36,.97));border:1px solid var(--line);border-bottom:0;box-shadow:0 -30px 80px -20px rgba(0,0,0,.8);animation:up .45s cubic-bezier(.2,.9,.2,1) both;scrollbar-width:none}
.sheet::-webkit-scrollbar{display:none}@keyframes up{from{transform:translateY(60px);opacity:0}}
.grab{width:42px;height:4px;border-radius:2px;background:rgba(var(--wh),.2);margin:-8px auto 16px}
.sh{display:flex;align-items:center;gap:14px;margin-bottom:18px}
.sh .ico{width:48px;height:48px;border-radius:16px;display:grid;place-items:center;background:rgba(var(--wh),.08)}.sh h2{font-size:22px;font-weight:600}.sh p{font-size:13px;color:var(--tx2);margin-top:2px}
.x{margin-left:auto;width:42px;height:42px;border-radius:14px;display:grid;place-items:center;background:rgba(var(--wh),.08)}.x:hover{background:rgba(var(--wh),.15)}
.sum2{display:grid;grid-template-columns:1fr auto;gap:10px;margin-bottom:6px}
.sbig{padding:16px 18px;border-radius:22px;background:linear-gradient(150deg,rgba(251,191,36,.24),rgba(var(--wh),.04));border:1px solid var(--line);display:flex;align-items:baseline;gap:10px}.sbig .big{font-size:48px}.sbig span{font-size:14px;color:var(--tx2)}
.alloff{padding:0 20px;border-radius:22px;background:rgba(251,113,133,.14);border:1px solid rgba(251,113,133,.4);color:#fecdd3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;font-weight:500;transition:.25s}.alloff:hover{background:rgba(251,113,133,.25)}
.lab2{font-size:12px;font-weight:600;letter-spacing:.16em;color:var(--tx3);margin:20px 4px 10px}
.lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.lt{position:relative;padding:14px;border-radius:22px;background:rgba(var(--wh),.04);border:1px solid rgba(var(--wh),.08);display:flex;flex-direction:column;gap:3px;min-height:92px;cursor:pointer;transition:all .3s;user-select:none;-webkit-user-select:none}
.lt:active{transform:scale(.97)}
.lt.on{min-height:122px;background:linear-gradient(150deg,rgba(var(--lc),.3),rgba(var(--wh),.05) 78%);border-color:rgba(var(--lc),.5);box-shadow:0 10px 30px -12px rgba(var(--lc),.55)}
.lt .bub{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(var(--wh),.07);color:rgba(244,247,255,.55);margin-bottom:6px;transition:.3s}
.lt.on .bub{background:rgba(var(--lc),.3);color:rgb(var(--lc));box-shadow:0 0 26px rgba(var(--lc),.65)}
.lt .n{font-size:14px;font-weight:500;color:var(--tx2)}.lt.on .n{color:var(--tx)}.lt .s{font-size:12px;color:var(--tx3)}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:3px;margin-top:10px;outline:none;cursor:pointer;background:linear-gradient(90deg,rgb(var(--lc)) var(--v),rgba(var(--wh),.16) var(--v))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.5)}
input[type=range]::-moz-range-thumb{width:18px;height:18px;border:0;border-radius:50%;background:#fff}
.sctl{display:flex;align-items:center;justify-content:space-between;padding:16px;border-radius:24px;background:rgba(var(--wh),.05);border:1px solid var(--line);margin-bottom:6px}
.sctl .big{font-size:44px}.sctl .l{font-size:12px;color:var(--tx2);margin-top:4px}
.toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:60;padding:10px 16px;border-radius:14px;background:#0b1226;border:1px solid var(--line);font-size:13px;opacity:0;pointer-events:none;transition:.3s}.toast.show{opacity:1}
.empty{padding:22px;text-align:center;color:var(--tx3);font-size:14px;border-radius:20px;border:1px dashed var(--line)}.dpl{font-size:12px;color:var(--tx3);text-align:center;margin-top:4px;min-height:15px}.empty.sm{padding:10px 14px;font-size:13px;border-radius:14px}.nowv{margin:4px 0 10px}.nowv .cdot{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:2px}
/* Touch & Mobil */
button,.tap,.lt,.vc,.vr,.xr{-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.rm,.st,.lt,.xr,.vc{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
@media (hover:none){.tap:hover{transform:none;border-color:var(--line)}.c:hover::before{opacity:0}.nb:hover{background:none;color:var(--tx3)}.nb.on:hover{color:#fff}}
@supports (height:100dvh){:host{min-height:var(--hmin,calc(100dvh - var(--header-height,0px)))}nav{height:var(--hmin,calc(100dvh - var(--header-height,0px)))}.sheet{max-height:88dvh}}
@media (max-width:860px){
  .shell{grid-template-columns:minmax(0,1fr)}main{min-width:0}
  nav{position:fixed;z-index:20;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));top:auto;height:auto;flex-direction:row;justify-content:space-between;gap:2px;padding:6px;border-radius:26px;background:rgba(14,20,44,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid var(--line);box-shadow:0 18px 40px -10px rgba(0,0,0,.7)}
  .logo,.sp{display:none}
  .nb{flex:1;min-width:0;width:auto;height:54px;border-radius:19px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
  .nb .i{width:22px;height:22px}
  .nb .lab{position:static;opacity:1;transform:none;background:none;border:0;padding:0;font-size:10px;font-weight:500;letter-spacing:.01em;pointer-events:none;color:inherit;max-width:100%;overflow:hidden;text-overflow:ellipsis}
  .nb .bd{top:3px;right:50%;margin-right:-22px;min-width:16px;height:16px;font-size:10px}
  main{padding:14px 14px calc(104px + env(safe-area-inset-bottom,0px))}
  .bento{gap:12px}.s3{grid-column:span 6}.s4,.s5,.s6,.s7,.s8,.s12{grid-column:span 12}
  .rg{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.rg.big{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .bstat{grid-template-columns:repeat(2,minmax(0,1fr))}
  .clock{font-size:76px}.wtemp{font-size:64px}.hero,.wxh{min-height:0;gap:20px}
  .c{padding:16px;border-radius:24px;backdrop-filter:blur(14px) saturate(140%);-webkit-backdrop-filter:blur(14px) saturate(140%)}
  .rm{padding:14px;min-height:0;gap:10px}.rv{font-size:30px}.rw,.ring{width:54px;height:54px}.rw{width:54px;height:54px}
  .st{min-height:132px}.st .v{font-size:40px}
  .blob{filter:blur(60px)}.b4,.grain{display:none}
  .ov{align-items:flex-end;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
  .sheet{width:100%;border-radius:30px 30px 0 0;max-height:92dvh;max-height:92vh;padding:18px 16px calc(28px + env(safe-area-inset-bottom,0px));overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
  @supports (height:100dvh){.sheet{max-height:92dvh}}
  .grab{width:46px;height:5px;margin:-6px auto 14px}
  .sh h2{font-size:20px}.x{width:44px;height:44px}
  .qb{min-height:42px;padding:9px 14px;font-size:13px}.vbt{min-height:42px;padding:10px 14px;font-size:13px}
  .dn .pw{width:42px;height:42px}.rbn{width:56px;height:56px}
  .lt{min-height:88px}.lt.on{min-height:116px}
  input[type=range]{height:8px;margin-top:14px}
  input[type=range]::-webkit-slider-thumb{width:28px;height:28px}input[type=range]::-moz-range-thumb{width:28px;height:28px}
  .toast{bottom:calc(96px + env(safe-area-inset-bottom,0px));max-width:calc(100vw - 32px);text-align:center}
  .sum2{grid-template-columns:1fr auto}.alloff{min-width:96px}
  .vh h1{font-size:26px}
  .sky{min-height:280px}.sky .wtemp{font-size:84px}
  .hl{min-width:0}
}
@media (max-width:380px){
  main{padding-left:12px;padding-right:12px}.clock{font-size:66px}.rgsvg{width:132px;height:132px}.rl{min-width:0;font-size:12.5px}.s3{grid-column:span 12}.st{min-height:0}
  .nb .lab{font-size:9.500px}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;

const CSS3 = `
/* v5: Ring-Legende nicht mehr abschneiden */
.rings > div:first-child{flex:none}
.rl span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:860px){.rings{gap:14px;min-width:0}.rl{flex:1;min-width:0;font-size:12.5px}.rl b{padding-left:6px;flex:none}}
@media (max-width:480px){.rgsvg{width:124px;height:124px}.rings{gap:10px}}
/* v5: Schnellaktionen */
.qa{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -14px 14px;padding:2px 14px}.qa::-webkit-scrollbar{display:none}
.qp{flex:none;display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border-radius:999px;background:rgba(var(--wh),.07);border:1px solid var(--line);color:var(--tx);font-size:13.5px;font-weight:500;white-space:nowrap;transition:transform .15s,background .2s}
.qp:active{transform:scale(.94);background:rgba(var(--wh),.14)}.qp .i{color:var(--acc)}
.qp:first-child{background:linear-gradient(135deg,rgba(129,140,248,.28),rgba(94,234,212,.2))}
@media (min-width:861px){.qa{margin:0 0 16px;padding:2px 0;flex-wrap:wrap;overflow:visible}}
/* v5: Strom */
.pwr{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:2px 0 12px}.pwk{font-size:12.5px;color:var(--tx2);text-align:right}.pwk b{color:var(--tx);font-weight:600;font-size:15px}
.dot{width:9px;height:9px;border-radius:50%;margin-left:auto;flex:none;box-shadow:0 0 10px currentColor}
/* v5: Heizungsplan / Radar */
.schedhost{display:block;margin-top:6px;border-radius:18px;overflow:hidden}.schedhost climate-scheduler-card{display:block}
.seg button{white-space:nowrap}.seg.sm{padding:3px}.seg.sm button{padding:5px 11px;font-size:12px}
.seg.wide{display:flex;width:100%}.seg.wide button{flex:1;justify-content:center}
.h .r .seg{margin:-4px -4px -4px 0}
/* v5: Ambient */
.amb{position:fixed;inset:0;z-index:80;display:none;background:radial-gradient(120% 100% at 50% 0%,#101a3a,#03050d 70%);color:#f4f7ff;overflow:hidden;cursor:pointer;--wh:255,255,255;--tx:#f4f7ff;--tx2:rgba(244,247,255,.66);--tx3:rgba(244,247,255,.54);--line:rgba(255,255,255,.12)}
.amb.show{display:grid;place-items:center;animation:fade .6s both}
.app.ambon>.bg,.app.ambon>.shell,.app.ambon>.ov{visibility:hidden}.app.ambon>.bg *,.app.ambon>.shell *{animation-play-state:paused!important}
.ambin{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2vh,18px);padding:24px;text-align:center;transition:transform 4s ease-in-out;max-width:100%}
.ambc{font-size:min(26vw,220px,23vh);font-weight:200;line-height:1;letter-spacing:-.03em}.ambc span{opacity:.5;animation:blink 2s steps(2) infinite}@keyframes blink{50%{opacity:.15}}
.ambd{font-size:clamp(16px,3vw,26px);color:var(--tx2)}
.ambr{display:flex;gap:clamp(18px,5vw,56px);flex-wrap:wrap;justify-content:center;margin-top:8px}
.ambw{display:flex;align-items:center;gap:14px}.ambw .wx{width:64px;height:64px}
.ambt{font-size:clamp(34px,7vw,64px);font-weight:300;line-height:1}.ambt small{font-size:.45em;opacity:.6;margin-left:2px}.ambs{font-size:14px;color:var(--tx2);text-align:left}
.ambl{display:flex;flex-wrap:wrap;gap:8px 10px;justify-content:center;max-width:min(92vw,820px);margin-top:6px}
.ambx{display:flex;align-items:center;gap:12px;font-size:clamp(14px,2vw,18px);color:var(--tx2)}.ambx i{width:4px;height:4px;border-radius:50%;background:var(--tx3)}.ambfx{display:flex;align-items:stretch;gap:clamp(10px,2.4vw,26px);padding:10px 20px;border-radius:22px;background:rgba(255,255,255,.05)}.ambf{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:52px}.ambf .wx{width:34px;height:34px}.ambfl{font-size:13px;color:var(--tx2)}.ambft{font-size:clamp(16px,2.2vw,20px)}.ambfs{font-size:12px;color:#7dd3fc;min-height:15px}.ambfd{width:1px;background:var(--line);margin:4px 0}
.ambx b{display:inline-flex;align-items:center;gap:6px;font-weight:500;color:#7dd3fc}
.ambn{display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:999px;background:rgba(255,255,255,.07);font-size:clamp(14px,2vw,18px)}.ambn.warn{color:#fbbf24;background:rgba(251,191,36,.12)}.ambn small{color:var(--tx3);font-size:.85em;margin-left:4px}
.ambp{justify-content:center;margin-top:6px}.ambh{font-size:12px;color:var(--tx3);margin-top:10px}
.ambn.more{color:var(--tx2);background:rgba(255,255,255,.04)}
.amb.af1 .ambin{gap:clamp(6px,1.2vh,12px);padding:12px 24px}.amb.af1 .ambc{font-size:min(26vw,200px,17vh)}.amb.af1 .ambr{margin-top:0}.amb.af1 .ambw .wx{width:52px;height:52px}
.amb.af2 .ambh{display:none}.amb.af2 .ambfx{padding:6px 16px}.amb.af2 .ambf .wx{width:28px;height:28px}.amb.af2 .ambl,.amb.af2 .ambp{margin-top:0}
/* v5: Heller Modus */
.app{color:var(--tx)}
.app.light .al.warn{color:#92400e;background:rgba(251,191,36,.22)}.app.light .al.bad{color:#9f1239;background:rgba(251,113,133,.18)}.app.light .al.info{color:#075985;background:rgba(56,189,248,.18)}.app.light .al.ok{color:#065f46}
.app.light .tag.ok,.app.light .okc span{color:#047857}.app.light .tag.warn{color:#b45309}.app.light .tag.bad{color:#be123c}.app.light .tag.live,.app.light .dp{color:#0369a1}
.app.light .alloff{color:#be123c}.app.light .seg button.on{color:var(--tx)}.app.light .nb.on:hover{color:var(--tx)}
.app.light .xr .ico,.app.light .vr .ico{background:rgba(15,23,42,.06)}
.app.light .sw{background:rgba(15,23,42,.18)}.app.light .sw.on{background:var(--acc)}
.app.light{--bg0:#e9eef8;--tx:#0f172a;--tx2:rgba(15,23,42,.68);--tx3:rgba(15,23,42,.58);--line:rgba(15,23,42,.1);--wh:15,23,42;--acc:#0d9488;--acc2:#4f46e5;--warm:#d97706;--bad:#e11d48;--ok:#059669;--b1:rgba(99,102,241,.22);--b2:rgba(20,184,166,.2);--b3:rgba(236,72,153,.12);--b4:rgba(56,189,248,.2)}
.app.light[data-tod=day]{--bg0:#e6f0fb}.app.light[data-tod=dusk]{--bg0:#efe9f8}.app.light[data-tod=night]{--bg0:#e7ebf5}
.app.light .grain{opacity:.03}
.app.light .c{background:linear-gradient(150deg,rgba(255,255,255,.86),rgba(255,255,255,.58));box-shadow:0 14px 34px -22px rgba(30,41,90,.45),inset 0 1px 0 rgba(255,255,255,.9);border-color:rgba(15,23,42,.07)}
.app.light .c.hero{background:radial-gradient(120% 140% at 0% 0%,rgba(94,234,212,.28),transparent 55%),radial-gradient(90% 120% at 100% 100%,rgba(129,140,248,.26),transparent 55%),linear-gradient(150deg,rgba(255,255,255,.9),rgba(255,255,255,.62))}
.app.light .c.wxh{background:radial-gradient(100% 90% at 80% 0%,var(--wglow,rgba(56,189,248,.3)),transparent 60%),linear-gradient(150deg,rgba(255,255,255,.9),rgba(255,255,255,.62))}
.app.light .c.sky{--tx:#f4f7ff;--tx2:rgba(244,247,255,.74);--tx3:rgba(244,247,255,.62);--wh:255,255,255;--line:rgba(255,255,255,.18);color:#f4f7ff;box-shadow:0 14px 34px -18px rgba(15,23,42,.5)}
.app.light .nb.on{color:var(--tx);background:linear-gradient(145deg,rgba(13,148,136,.2),rgba(79,70,229,.18));box-shadow:inset 0 0 0 1px rgba(15,23,42,.08),0 8px 24px -8px rgba(13,148,136,.35)}
.app.light .nb .lab,.app.light .toast{background:#fff;color:var(--tx);box-shadow:0 8px 24px -10px rgba(15,23,42,.35)}
.app.light .logo::after{background:#fff}.app.light .av::after{border-color:#fff}
.app.light .ov{background:rgba(30,41,59,.38)}
.app.light .sheet{background:linear-gradient(160deg,#ffffff,#eef2fb);box-shadow:0 -30px 80px -20px rgba(15,23,42,.35)}
.app.light .alerts .al,.app.light .qp{background:rgba(255,255,255,.75)}
.app.light .qp:first-child{background:linear-gradient(135deg,rgba(129,140,248,.25),rgba(94,234,212,.3))}
.app.light .mpb.main,.app.light .sw.on{color:var(--tx)}
@media (max-width:860px){.app.light nav{background:rgba(255,255,255,.88);box-shadow:0 18px 40px -14px rgba(15,23,42,.35)}}
@media (min-width:861px){.nb.gear{margin-top:0}}
@media (max-width:860px){.nb.gear{display:none}}

/* v5.2.4 Fenster-&-Türen-Sheet im Lichter-Stil */
.sbig.cs{background:linear-gradient(150deg,rgba(251,146,60,.28),rgba(var(--wh),.04))}.sbig.cs.ok{background:linear-gradient(150deg,rgba(52,211,153,.24),rgba(var(--wh),.04));align-items:center}
.sbig .okl{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600;color:#6ee7b7}
.cbox{padding:0 18px;border-radius:22px;background:rgba(var(--wh),.045);border:1px solid var(--line);display:flex;flex-direction:column;justify-content:center;gap:3px;font-size:13px;color:var(--tx2);min-width:104px}.cbox b{color:var(--tx);font-weight:600;font-size:15px}.cbox span{white-space:nowrap}.cbox small{font-size:11px;color:var(--tx3);margin-top:2px}
.ct{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:rgba(var(--wh),.04);border:1px solid rgba(var(--wh),.08);cursor:pointer;min-width:0;transition:all .25s}
.ct .bub{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;flex:none;background:rgba(var(--wh),.07);color:var(--tx3)}
.ct .tx{min-width:0;flex:1}.ct .n{font-size:14px;font-weight:500;color:var(--tx2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ct .s{font-size:12px;color:var(--tx3);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ct.open{flex-direction:column;align-items:flex-start;gap:4px;padding:14px;min-height:118px;background:linear-gradient(150deg,rgba(251,146,60,.3),rgba(var(--wh),.05) 78%);border-color:rgba(251,146,60,.5);box-shadow:0 10px 30px -12px rgba(251,146,60,.55)}
.ct.open .bub{width:44px;height:44px;margin-bottom:6px;background:rgba(251,146,60,.3);color:#fb923c;box-shadow:0 0 26px rgba(251,146,60,.6)}
.ct.open .tx{width:100%;margin-top:auto}.ct.open .n{color:var(--tx);white-space:normal}.ct.open .s{color:#fdba74;font-weight:500}
.ct:not(.open){gap:10px;padding:10px 12px}.ct:not(.open) .bub{width:34px;height:34px}.ct:not(.open) .n{white-space:normal;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.25;font-size:13.5px;text-overflow:clip}
.app.light .ct.open .bub,.app.light .ct.open .s{color:#c2410c}.app.light .sbig .okl{color:#047857}
@media (max-width:520px){.cbox{min-width:92px;padding:0 14px}}

/* v5.2.3 Ring und Icon deckungsgleich */
.rw .ring{width:100%;height:100%}.rw .ri svg{display:block}
@media (max-width:520px){.rm .rw{width:54px;height:54px}}

/* v5.2.2 kompakte Kennzahlen am Handy */
@media (max-width:520px){
  .st.s3{grid-column:span 6;display:grid;grid-template-columns:auto 1fr;grid-template-areas:"ico num" "lab lab" "sub sub";align-items:center;gap:0 10px;min-height:0;padding:14px 14px 12px}
  .st .top{grid-area:ico}.st .ico{width:36px;height:36px;border-radius:12px}.st .ico svg{width:19px;height:19px}
  .st>div:last-child{display:contents}
  .st .v{grid-area:num;justify-self:end;font-size:32px;line-height:1}.st .v[style]{font-size:21px!important}
  .st .l{grid-area:lab;margin-top:10px;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .st .sub{grid-area:sub;margin-top:1px;font-size:11.5px}
  .st.hot .ico,.st.bad .ico{box-shadow:0 0 16px rgba(251,191,36,.3)}.st.bad .ico{box-shadow:0 0 16px rgba(251,113,133,.3)}
}
/* v5.2 */
.vr.qr .s{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sh .ico{flex:none}.sh>div:nth-child(3),.sh>div:nth-child(2){min-width:0}.vkick{font-size:10.5px;font-weight:700;letter-spacing:.16em;color:var(--tx3);margin-bottom:3px}.vst.hot .vkick{color:#7dd3fc}.vst.live .vkick{color:#6ee7b7}.vst.warn .vkick{color:#fcd34d}.vst.ok .vkick{color:#6ee7b7}
.sh .bk{margin-left:0;flex:none;width:38px;height:38px}.sh .bk svg{transform:rotate(180deg)}
.sh .vtag{margin-left:auto;flex:none}.sh .vtag+.x{margin-left:0}
.vst{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:24px;border:1px solid var(--line);background:rgba(var(--wh),.05)}
.vst .vsi{width:52px;height:52px;border-radius:18px;display:grid;place-items:center;flex:none;background:rgba(var(--wh),.08)}
.vst .vh1{font-size:17px;font-weight:600;line-height:1.25}.vh2{font-size:12.5px;color:var(--tx2);margin-top:3px;line-height:1.35}
.vst.hot{background:linear-gradient(150deg,rgba(56,189,248,.26),rgba(var(--wh),.04));border-color:rgba(56,189,248,.35)}.vst.hot .vsi{background:rgba(56,189,248,.22);color:#7dd3fc}
.vst.live{background:linear-gradient(150deg,rgba(52,211,153,.22),rgba(var(--wh),.04));border-color:rgba(52,211,153,.35)}.vst.live .vsi{background:rgba(52,211,153,.22);color:#6ee7b7}
.vst.warn{background:linear-gradient(150deg,rgba(251,191,36,.18),rgba(var(--wh),.04));border-color:rgba(251,191,36,.3)}.vst.warn .vsi{background:rgba(251,191,36,.2);color:#fcd34d}
.vst.ok .vsi{background:rgba(52,211,153,.16);color:#6ee7b7}
.vact{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.vact:empty{display:none}
.vbt.big{display:inline-flex;align-items:center;gap:7px;padding:10px 14px;font-size:13px;min-height:42px}.vbt.on{background:rgba(56,189,248,.2);border-color:rgba(56,189,248,.45);color:#7dd3fc}.vbt[disabled]{opacity:.3;pointer-events:none}
.vts3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
.vt{padding:13px 14px;border-radius:20px;background:rgba(var(--wh),.05);border:1px solid var(--line);min-width:0}.vt.tap{cursor:pointer}
.vtl{display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:600;letter-spacing:.14em;color:var(--tx3)}
.vtv{font-size:26px;font-weight:300;margin-top:6px;white-space:nowrap}.vtv small{font-size:12px;color:var(--tx2);margin-left:3px}
.vts{font-size:11.5px;color:var(--tx2);margin-top:6px;display:flex;flex-direction:column;gap:5px;align-items:flex-start}
.wbar{position:relative;width:100%;height:5px;border-radius:3px;background:rgba(var(--wh),.14)}.wbar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#34d399,#fbbf24 60%,#fb7185)}.wbar u{position:absolute;top:-2px;bottom:-2px;width:1px;background:rgba(var(--wh),.5)}
.vnote{display:flex;gap:12px;margin-top:12px;padding:14px 16px;border-radius:20px;background:rgba(var(--wh),.045);border:1px solid var(--line);font-size:13px;line-height:1.45}.vnote>svg{flex:none;margin-top:2px;color:var(--tx2)}.vnote span{color:var(--tx2);font-size:12.5px}
.vrbox{display:block}.vrhd{display:flex;align-items:center;gap:12px;font-size:12px;color:var(--tx2);margin-bottom:8px}.vleg{display:inline-flex;align-items:center;gap:6px}.vleg i{width:10px;height:10px;border-radius:50%;display:inline-block}.vago{margin-left:auto;color:var(--tx3)}
.vrs{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:6px;font-size:13px}.vrs small{color:var(--tx3)}.vrt{font-size:12px;color:var(--tx3)}.vrs .tag{margin-left:6px}
.vrplot{position:relative;height:104px}.vrch{width:100%;height:100%;display:block;overflow:visible}
.vrdot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#38bdf8;box-shadow:0 0 0 4px rgba(56,189,248,.25)}
.vrx{display:flex;justify-content:space-between;font-size:11px;color:var(--tx3);margin-top:6px}
.vchips{display:flex;flex-wrap:wrap;gap:8px}.vchip{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:rgba(var(--wh),.07);border:1px solid var(--line);font-size:12.5px;color:var(--tx2)}.vchip b{color:var(--tx);font-weight:600}.vchip.btn{cursor:pointer}.vchip.good{color:#6ee7b7;background:rgba(52,211,153,.14)}.vchip.bad{color:#fda4af;background:rgba(251,113,133,.15)}
.vchip .chev svg{transition:transform .2s}.vchip .chev.up svg{transform:rotate(-90deg)}.vchip .chev svg{transform:rotate(90deg)}.vchip .chev.up svg{transform:rotate(-90deg)}
.vstat{margin-top:10px}.vr .m small{display:block;color:var(--tx3);font-size:11px}
.tr.dense{gap:2px}.tr.dense i{max-width:none;border-radius:4px 4px 2px 2px}.tr.dense div{font-size:9.5px}
.av.big2{width:52px;height:52px;font-size:20px;flex:none}
.pc.tap{cursor:pointer}
.qbtns{margin-left:auto;display:flex;gap:6px;flex:none}.qbtns .vbt{min-width:36px;padding:8px}
.qnew{display:flex;gap:8px;flex-wrap:wrap}.qnew input{flex:1;min-width:150px;padding:11px 14px;border-radius:14px;border:1px solid var(--line);background:rgba(var(--wh),.06);color:var(--tx);font:inherit;font-size:14px;outline:none}.qnew input:focus{border-color:rgba(56,189,248,.6)}
.adev{padding:12px;border-radius:20px;background:rgba(var(--wh),.045);border:1px solid rgba(var(--wh),.07);margin-bottom:8px}.adev.off{opacity:.6}
.ahd{display:flex;align-items:center;gap:12px}.ahd>div:nth-child(2){min-width:0;flex:1}.ahd .ico{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:rgba(var(--wh),.07);color:var(--tx2);flex:none}.ahd .t{font-weight:600;font-size:14px}.ahd .s{font-size:12px;color:var(--tx3);margin-top:2px}
.actl{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
@media (max-width:520px){.vts3{grid-template-columns:1fr 1fr}.vtv{font-size:24px}}
.app.light .vst.hot .vsi{color:#0369a1}.app.light .vst.live .vsi,.app.light .vst.ok .vsi{color:#047857}.app.light .vst.warn .vsi{color:#b45309}.app.light .vbt.on{color:#0369a1}.app.light .vchip.good{color:#047857}.app.light .vchip.bad{color:#be123c}
.wl{display:flex;flex-direction:column;gap:10px}
.wc{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:22px;background:linear-gradient(135deg,rgba(var(--c),.16),rgba(var(--wh),.035));border:1px solid rgba(var(--c),.3);box-shadow:0 10px 30px -16px rgba(var(--c),.6);min-width:0}
.wc.nx{border-color:rgba(var(--c),.62);box-shadow:0 12px 36px -12px rgba(var(--c),.85)}
.wc .bub{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;flex:none;background:rgba(var(--c),.2);color:rgb(var(--c))}
.wc .tx{flex:1;min-width:0}.wc .n{font-size:17px;font-weight:600;color:var(--tx);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wc .s{font-size:13px;color:var(--tx2);margin-top:2px}
.wc .bd{font-size:12px;font-weight:600;padding:5px 11px;border-radius:99px;background:rgba(var(--c),.22);color:rgb(var(--c));flex:none;white-space:nowrap}
.sbig.wh{background:linear-gradient(150deg,rgba(var(--c),.32),rgba(var(--wh),.04))}.sbig.wh .big.sm{font-size:32px;line-height:1.1}
.app.light .wc .bd,.app.light .wc .bub{color:var(--tx)}.app.light .wc{background:linear-gradient(135deg,rgba(var(--c),.2),rgba(255,255,255,.5))}
`;
/* ───────────── v6: Wetterradar – eigene Karte, DWD-Radar, Blitze, Wind, Warnungen ───────────── */
const RD_TS = 256, RD_R = 20037508.342789244;
const rdX = (lon, z) => (lon + 180) / 360 * RD_TS * 2 ** z;
const rdY = (lat, z) => { const s = Math.sin(lat * Math.PI / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * RD_TS * 2 ** z; };
const rdLon = (x, z) => x / (RD_TS * 2 ** z) * 360 - 180;
const rdLat = (y, z) => { const n = Math.PI - 2 * Math.PI * y / (RD_TS * 2 ** z); return 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))); };
const rdMx = (x, z) => (x / (RD_TS * 2 ** z) - 0.5) * 2 * RD_R;
const rdMy = (y, z) => (0.5 - y / (RD_TS * 2 ** z)) * 2 * RD_R;
const rdKm = (a, b) => { const r = Math.PI / 180, dl = (b.lat - a.lat) * r, dn = (b.lon - a.lon) * r, h = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dn / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
const RD_TYPES = {
  rain: { n: 'Regen', i: 'drop', f: 'none' },
  snow: { n: 'Schnee', i: 'snow', f: 'grayscale(1) brightness(1.55) contrast(1.2)' },
  sleet: { n: 'Schneeregen', i: 'snow', f: 'hue-rotate(95deg) saturate(1.15)' },
  freezing: { n: 'Gefrierender Regen', i: 'drop', f: 'hue-rotate(170deg) saturate(1.6)' },
};
// Intensität am Standort (mm/h) → Farbe wie die Radarbilder und Balkenhöhe in der Zeitleiste
const RD_LEG = [[0.1, '#60a5fa', 'leicht'], [1, '#22c55e', 'mäßig'], [2.5, '#facc15', 'kräftig'], [10, '#ef4444', 'stark'], [30, '#d946ef', 'Unwetter']];
const rdCol = v => { let c = RD_LEG[0][1]; for (const [t, k] of RD_LEG) if (v >= t) c = k; return c; };
const rdHH = t => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const RD_SRC = [['wo', 'WetterOnline'], ['own', 'Aurora']];
const rdSeg = s => `<div class="rd-src">${RD_SRC.map(([k, n]) => `<button class="${k === s ? 'on' : ''}" data-act="rdsrc" data-s="${k}">${n}</button>`).join('')}</div>`;
const RD_CARD = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'];
const RD_HTML = () => `<div class="rd-map"><div class="rd-world"><div class="rd-base"></div><div class="rd-fr"></div><div class="rd-bl"></div><div class="rd-wn"></div><div class="rd-rf"></div><div class="rd-ov"></div></div></div>
<div class="rd-emb"></div><canvas class="rd-wind"></canvas><div class="rd-fx"></div><div class="rd-vig"></div>
<div class="rd-top"><div class="rd-l"><div class="rd-k">REGENRADAR</div><div class="rd-live"><i></i><span>live</span></div><div class="rd-srcw"></div><div class="rd-warns"></div></div>
<div class="rd-r"><div class="rd-say"></div><div class="rd-sub"></div><div class="rd-leg">${RD_LEG.map(([v, c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join('')}</div><div class="rd-type"></div></div></div>
<div class="rd-ctl"><button class="rd-cb z" data-rd="in" aria-label="Vergrößern">${ic('plus', 18)}</button><button class="rd-cb z" data-rd="out" aria-label="Verkleinern">${ic('minus', 18)}</button><button class="rd-cb z" data-rd="home" aria-label="Zu meinem Standort">${ic('radar', 18)}</button><button class="rd-cb ex" data-act="radar" aria-label="Vollbild">${ic('expand', 18)}</button></div>
<button class="rd-cb rdx" data-act="close" aria-label="Schließen">${ic('close', 18)}</button>
<div class="rd-pills"><div class="rd-wp"></div><div class="rd-bp"></div></div>
<div class="rd-tl"><button class="rd-play" data-rd="play" aria-label="Wiedergabe">${ic('pause', 18)}</button><div class="rd-dw"><div class="rd-dots"></div><div class="rd-lb"></div></div><div class="rd-clk"><b>--:--</b><span>RADAR</span></div></div>
<div class="rd-att">Karte © Esri · Radar, Warnungen, Blitzdichte © DWD · Einschläge Blitzortung.org · Kachelmann</div><div class="rd-err" hidden>Karte nicht erreichbar – Netzwerk prüfen</div>`;

class AuroraRadar {
  constructor(host) {
    this.h = host; this.cfg = host._rdrCfg(); this.full = false; this.alive = true; this.paused = true;
    const hc = host._h?.config || {};
    this.home = { lat: hc.latitude ?? 51.7235, lon: hc.longitude ?? 8.5633 };
    this.z = this.cfg.zoom; this.cx = rdX(this.home.lon, this.z); this.cy = rdY(this.home.lat, this.z);
    this.W = 0; this.H = 0; this.tiles = new Map(); this.tOk = 0; this.tErr = 0; this.fr = []; this.cur = []; this.old = []; this.ok = []; this.fi = 0; this.nowIdx = 0;
    this.play = !matchMedia('(prefers-reduced-motion: reduce)').matches; this.rates = []; this.say = null; this.gen = 0; this.sig = {}; this.kw = null; this.fxk = '';
    const r = this.root = document.createElement('div'); r.className = 'rdm'; r.innerHTML = RD_HTML();
    this.q = s => r.querySelector(s);
    this.world = this.q('.rd-world'); this.baseEl = this.q('.rd-base'); this.frEl = this.q('.rd-fr'); this.blEl = this.q('.rd-bl'); this.wnEl = this.q('.rd-wn'); this.rfEl = this.q('.rd-rf'); this.ovEl = this.q('.rd-ov'); this.map = this.q('.rd-map');
    this.cv = this.q('.rd-wind'); this.ctx = this.cv.getContext('2d'); this.P = [];
    this.bindEvents();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(r);
    this.setMode(false); this.setSrc(host._rdSrc());
  }
  // Quelle: eingebettete Radar-Karte (iframe, z. B. WetterOnline) oder das eigene DWD-Radar
  setSrc(s) {
    this.src = s === 'own' ? 'own' : 'wo'; const emb = this.src !== 'own';
    this.root.classList.toggle('emb', emb); this.q('.rd-srcw').innerHTML = rdSeg(this.src);
    const box = this.q('.rd-emb');
    if (emb) {
      if (!this.ifr) { const f = this.ifr = document.createElement('iframe'); f.title = 'Regenradar'; f.loading = 'lazy'; f.allow = 'fullscreen'; f.src = this.cfg.embed; box.appendChild(f); }
      if (!this.paused) { this.pause(); this.paused = false; }
    } else {
      if (this.ifr) { this.ifr.remove(); this.ifr = null; }
      if (!this.paused) { this.paused = true; this.resume(); }
    }
  }
  /* ── Steuerung ── */
  setMode(full) {
    this.full = !!full; this.root.classList.toggle('full', this.full);
    if (this.full) this.map.removeAttribute('data-act'); else this.map.setAttribute('data-act', 'radar');
  }
  resume() { if (!this.paused) return; this.paused = false; if (this.src !== 'own') return; this.resize(); this.refresh(); this.t5 = setInterval(() => this.refresh(), 3e5); this.tp = setInterval(() => this.stepPlay(), 480); this.raf(); }
  pause() { if (this.paused) return; this.paused = true; clearInterval(this.t5); clearInterval(this.tp); cancelAnimationFrame(this._raf); }
  destroy() { this.alive = false; this.pause(); this.ro.disconnect(); this.root.remove(); }
  bindEvents() {
    const m = this.map, pt = new Map(); let drag = null, pd = 0;
    m.addEventListener('pointerdown', e => {
      if (!this.full) return;
      pt.set(e.pointerId, e); m.setPointerCapture?.(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, cx: this.cx, cy: this.cy }; if (pt.size === 2) { const [a, b] = [...pt.values()]; pd = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); }
    });
    m.addEventListener('pointermove', e => {
      if (!pt.has(e.pointerId)) return; pt.set(e.pointerId, e);
      if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pd && d / pd > 1.35) { this.zoom(1); pd = d; drag = null; } else if (pd && d / pd < 0.74) { this.zoom(-1); pd = d; drag = null; } return; }
      if (!drag) return; this.cx = drag.cx - (e.clientX - drag.x); this.cy = drag.cy - (e.clientY - drag.y); this.view(); this.later();
    });
    const up = e => { pt.delete(e.pointerId); if (pt.size < 2) pd = 0; if (!pt.size) drag = null; else { const o = [...pt.values()][0]; drag = { x: o.clientX, y: o.clientY, cx: this.cx, cy: this.cy }; } };
    m.addEventListener('pointerup', up); m.addEventListener('pointercancel', up);
    m.addEventListener('wheel', e => { if (!this.full) return; e.preventDefault(); const t = Date.now(); if (t - (this._wh || 0) < 220) return; this._wh = t; this.zoom(e.deltaY < 0 ? 1 : -1); }, { passive: false });
    m.addEventListener('dblclick', () => { if (this.full) this.zoom(1); });
    this.root.addEventListener('click', e => {
      const b = e.target.closest('[data-rd]'); if (!b) return; const k = b.dataset.rd;
      if (k === 'in') this.zoom(1); else if (k === 'out') this.zoom(-1); else if (k === 'home') this.center();
      else if (k === 'play') { this.play = !this.play; this.setPlayIcon(); }
    });
    const dw = this.q('.rd-dots'); let sc = false;
    const pick = e => { const r = dw.getBoundingClientRect(), n = this.fr.length; if (!n) return; this.play = false; this.setPlayIcon(); this.show(Math.max(0, Math.min(n - 1, Math.round((e.clientX - r.left) / r.width * (n - 1))))); };
    dw.addEventListener('pointerdown', e => { sc = true; dw.setPointerCapture?.(e.pointerId); pick(e); });
    dw.addEventListener('pointermove', e => { if (sc) pick(e); });
    dw.addEventListener('pointerup', () => { sc = false; });
  }
  setPlayIcon() { const b = this.q('.rd-play'); b.innerHTML = ic(this.play ? 'pause' : 'play', 18); }
  zoom(d) { const z = Math.max(5, Math.min(11, this.z + d)); if (z === this.z) return; const f = 2 ** (z - this.z); this.cx *= f; this.cy *= f; this.z = z; this.clearTiles(); this.dropFrames(); this.view(); this.markers(); this.later(0); }
  center() { this.z = this.cfg.zoom; this.cx = rdX(this.home.lon, this.z); this.cy = rdY(this.home.lat, this.z); this.clearTiles(); this.dropFrames(); this.view(); this.markers(); this.later(0); }
  later(ms = 450) { clearTimeout(this._lt); this._lt = setTimeout(() => this.loadOverlays(), ms); }
  resize() {
    const W = this.root.clientWidth, H = this.root.clientHeight; if (!W || !H) return;
    const ch = W !== this.W || H !== this.H; this.W = W; this.H = H;
    const dpr = Math.min(window.devicePixelRatio || 1, 2); this.cv.width = W * dpr; this.cv.height = H * dpr; this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); this.initP();
    this.view(); this.markers(); if (ch && !this.paused) this.later(250);
  }
  /* ── Karte ── */
  view() { this.world.style.transform = `translate3d(${(this.W / 2 - this.cx).toFixed(1)}px,${(this.H / 2 - this.cy).toFixed(1)}px,0)`; this.placeTiles(); }
  baseStyle() { return this.h._app?.classList.contains('light') ? 'light' : 'dark'; }
  clearTiles() { this.tiles.forEach(i => i.remove()); this.tiles.clear(); }
  layers(st) {
    const b = this.cfg.base; if (typeof b === 'string') return [[b, this.baseEl]];
    const L = b[st] || b.dark || []; return L.map((u, i) => [u, i ? this.rfEl : this.baseEl]);
  }
  placeTiles() {
    const st = this.baseStyle(); if (st !== this.bs) { this.bs = st; this.clearTiles(); }
    const z = this.z, n = 2 ** z, W = this.W, H = this.H; if (!W) return;
    const x0 = Math.floor((this.cx - W / 2) / RD_TS) - 1, x1 = Math.floor((this.cx + W / 2) / RD_TS) + 1, y0 = Math.max(0, Math.floor((this.cy - H / 2) / RD_TS) - 1), y1 = Math.min(n - 1, Math.floor((this.cy + H / 2) / RD_TS) + 1);
    const keep = new Set(), LY = this.layers(st);
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) LY.forEach(([tpl, host], li) => {
      if (this.cfg.mock && li) return;
      const k = li + '/' + z + '/' + x + '/' + y; keep.add(k); if (this.tiles.has(k)) return;
      const im = new Image(); im.className = 'rd-t'; im.alt = ''; im.draggable = false; im.decoding = 'async'; im.referrerPolicy = 'no-referrer';
      im.style.left = x * RD_TS + 'px'; im.style.top = y * RD_TS + 'px';
      if (!li) { im.onload = () => { this.tOk++; this.q('.rd-err').hidden = true; }; im.onerror = () => { this.tErr++; if (!this.tOk && this.tErr > 5) this.q('.rd-err').hidden = false; }; }
      const xm = ((x % n) + n) % n;
      im.src = this.cfg.mock ? this.mockTile(z, xm, y) : tpl.replace('{s}', 'abcd'[(xm + y) % 4]).replace('{st}', st).replace('{z}', z).replace('{x}', xm).replace('{y}', y);
      host.appendChild(im); this.tiles.set(k, im);
    });
    this.tiles.forEach((im, k) => { if (!keep.has(k)) { im.remove(); this.tiles.delete(k); } });
  }
  mockTile(z, x, y) {
    this._mt = this._mt || new Map(); const k = this.bs + z + '/' + x + '/' + y; if (this._mt.has(k)) return this._mt.get(k);
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), light = this.bs === 'light';
    g.fillStyle = light ? '#e4eaf2' : '#141b2b'; g.fillRect(0, 0, 256, 256);
    let s = (x * 73856093 ^ y * 19349663 ^ z * 83492791) >>> 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    g.strokeStyle = light ? 'rgba(15,23,42,.10)' : 'rgba(255,255,255,.07)'; g.lineWidth = 1;
    for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(rnd() * 256, 0); g.bezierCurveTo(rnd() * 256, 80, rnd() * 256, 160, rnd() * 256, 256); g.stroke(); }
    g.fillStyle = light ? 'rgba(15,23,42,.06)' : 'rgba(255,255,255,.04)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(rnd() * 256, rnd() * 256, 20 + rnd() * 50, 0, 7); g.fill(); }
    g.strokeStyle = light ? 'rgba(15,23,42,.08)' : 'rgba(255,255,255,.05)'; g.strokeRect(0, 0, 256, 256);
    const u = c.toDataURL(); this._mt.set(k, u); return u;
  }
  /* ── Zeitachse (DWD) ── */
  iso(t) { return new Date(t).toISOString(); }
  async capsTimes() {
    const L = this.cfg.radar, nm = L.split(':').pop(), url = this.cfg.wms.replace(/\/wms$/, '') + '/' + nm + '/wms?service=WMS&version=1.3.0&request=GetCapabilities';
    const r = await fetch(url); if (!r.ok) throw new Error('caps'); const x = new DOMParser().parseFromString(await r.text(), 'text/xml');
    const d = [...x.getElementsByTagName('Dimension')].find(e => (e.getAttribute('name') || '').toLowerCase() === 'time'); if (!d) throw new Error('dim');
    const per = p => { const m = /P(?:T)?(?:(\d+)H)?(?:(\d+)M)?/.exec(p || ''); return m ? ((+m[1] || 0) * 60 + (+m[2] || 0)) * 6e4 || 3e5 : 3e5; };
    const out = new Set(), now = Date.now(), lo = now - this.cfg.past * 6e4 - 3e5, hi = now + this.cfg.future * 6e4 + 3e5;
    for (const tok of d.textContent.split(',')) {
      const p = tok.trim().split('/'); if (p.length >= 2) { const a = Date.parse(p[0]), b = Date.parse(p[1]), s = per(p[2]); if (!isFinite(a) || !isFinite(b)) continue; for (let t = Math.max(a, b - 5 * 864e5), n = 0; t <= b && n < 4000; t += s, n++) if (t >= lo && t <= hi) out.add(t); }
      else { const t = Date.parse(p[0]); if (isFinite(t) && t >= lo && t <= hi) out.add(t); }
    }
    return [...out].sort((a, b) => a - b);
  }
  async buildFrames() {
    let times = []; const cfg = this.cfg, now = Date.now();
    if (!cfg.mock) { try { times = await this.capsTimes(); } catch (e) { times = []; } }
    if (times.length < 8) { times = []; const Lt = Math.floor((now - 7 * 6e4) / 3e5) * 3e5; for (let t = Lt - cfg.past * 6e4; t <= Lt + cfg.future * 6e4; t += 3e5) times.push(t); }
    this.fr = times; let ni = 0; times.forEach((t, i) => { if (t <= now) ni = i; }); this.nowIdx = ni; if (this.fi >= times.length || !this._fiSet) { this.fi = ni; this._fiSet = true; }
    this.drawTl();
  }
  drawTl() {
    const n = this.fr.length, now = Date.now();
    this.q('.rd-dots').innerHTML = this.fr.map((t, i) => `<i class="${t > now ? 'f' : ''}" data-i="${i}"></i>`).join('');
    const at = ms => { let b = 0, bd = 1e18; this.fr.forEach((t, i) => { const d = Math.abs(t - (now + ms)); if (d < bd) { bd = d; b = i; } }); return b / Math.max(1, n - 1) * 100; };
    const in_ = ms => n && now + ms >= this.fr[0] - 6e5 && now + ms <= this.fr[n - 1] + 6e5;
    this.q('.rd-lb').innerHTML = [['−2 h', -72e5], ['−1 h', -36e5], ['jetzt', 0], ['+1 h', 36e5], ['+2 h', 72e5]].filter(x => n > 10 && in_(x[1])).map(x => { const l = at(x[1]); return `<span style="left:${l.toFixed(1)}%${l > 90 ? ';transform:translateX(-100%)' : ''}">${x[0]}</span>`; }).join('');
    this.dotsEl = [...this.q('.rd-dots').children]; this.bars();
  }
  // Zeitleiste als Niederschlagsverlauf am Standort (wie bei wetter.com): Höhe und Farbe nach mm/h
  bars() {
    const rc = this.rc; if (!rc || !this.dotsEl) return;
    this.dotsEl.forEach((d, i) => { const v = rc.get(this.fr[i]), r = v != null && v >= 0.1; d.classList.toggle('r', r); d.style.cssText = r ? `--h:${Math.min(1, Math.log1p(v) / Math.log1p(20)).toFixed(2)};--c:${rdCol(v)}` : ''; });
  }
  /* ── Overlays (Radar-Frames, Blitzdichte, Warnungen) ── */
  box() { const bw = this.W * 1.5, bh = this.H * 1.5, z = this.z, l = this.cx - bw / 2, t = this.cy - bh / 2, s = Math.min(1, 1100 / Math.max(bw, bh)); return { l, t, bw, bh, w: Math.round(bw * s), h: Math.round(bh * s), bbox: [rdMx(l, z), rdMy(t + bh, z), rdMx(l + bw, z), rdMy(t, z)].map(v => v.toFixed(1)).join(',') }; }
  wmsUrl(layer, b, time) { return `${this.cfg.wms}?service=WMS&version=1.3.0&request=GetMap&layers=${encodeURIComponent(layer)}&styles=&format=image/png&transparent=true&crs=EPSG:3857&bbox=${b.bbox}&width=${b.w}&height=${b.h}${time ? '&time=' + encodeURIComponent(this.iso(time)) : ''}`; }
  place(im, b) { im.style.left = b.l.toFixed(1) + 'px'; im.style.top = b.t.toFixed(1) + 'px'; im.style.width = b.bw.toFixed(1) + 'px'; im.style.height = b.bh.toFixed(1) + 'px'; }
  dropFrames() { this.gen++; [...this.cur, ...this.old].forEach(i => i && i.remove()); this.cur = []; this.old = []; this.ok = []; this.blEl.innerHTML = ''; this.wnEl.innerHTML = ''; }
  mockFrame(t, b) {
    const c = document.createElement('canvas'); c.width = Math.round(b.w / 2); c.height = Math.round(b.h / 2); const g = c.getContext('2d'), z = this.z, now = Date.now();
    const blobs = [[this.home.lon - 0.9, this.home.lat + 0.35, 0.45, 1], [this.home.lon - 0.2, this.home.lat + 0.1, 0.22, 0.8], [this.home.lon - 1.4, this.home.lat - 0.2, 0.3, 0.6], [this.home.lon + 1.0, this.home.lat + 0.5, 0.35, 0.9]];
    const dt = (t - now) / 36e5; blobs.forEach(([lo, la, rr, it]) => {
      const lon = lo + (dt + 1.0) * 0.55, lat = la, px = (rdX(lon, z) - b.l) / b.bw * c.width, py = (rdY(lat, z) - b.t) / b.bh * c.height, pr = rr * (RD_TS * 2 ** z / 360) / b.bw * c.width;
      const gr = g.createRadialGradient(px, py, 0, px, py, pr); gr.addColorStop(0, 'rgba(217,70,239,' + (.9 * it) + ')'); gr.addColorStop(.25, 'rgba(239,68,68,' + (.85 * it) + ')'); gr.addColorStop(.45, 'rgba(250,204,21,.8)'); gr.addColorStop(.7, 'rgba(34,197,94,.65)'); gr.addColorStop(1, 'rgba(59,130,246,0)'); g.fillStyle = gr; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill();
    }); return c.toDataURL();
  }
  loadOverlays() {
    if (this.paused || !this.W || !this.fr.length) return;
    const b = this.box(), myGen = ++this.gen; this.old.forEach(i => i && i.remove()); this.old = this.cur; this.cur = []; this.ok = [];
    const order = this.fr.map((t, i) => i).sort((a, c) => Math.abs(a - this.fi) - Math.abs(c - this.fi)); let q = 0, run = 0, done = 0;
    const finish = () => { if (myGen === this.gen) { this.old.forEach(i => i && i.remove()); this.old = []; } };
    const pump = () => {
      while (run < 6 && q < order.length) {
        const i = order[q++]; run++;
        const im = new Image(); im.className = 'rd-f'; im.alt = ''; im.draggable = false; im.decoding = 'async'; this.place(im, b); this.cur[i] = im; this.frEl.appendChild(im);
        const end = ok => { run--; done++; if (myGen !== this.gen) return; this.ok[i] = ok; if (!ok) im.remove(); if (i === this.fi) this.show(this.fi); if (ok && i === this.fi) finish(); if (done >= order.length) finish(); this.dotState(); pump(); };
        im.onload = () => end(true); im.onerror = () => end(false);
        im.src = this.cfg.mock ? this.mockFrame(this.fr[i], b) : this.wmsUrl(this.cfg.radar, b, this.fr[i]);
      }
    };
    pump();
    const bl = new Image(); bl.alt = ''; this.place(bl, b); bl.onerror = () => bl.remove(); bl.src = this.cfg.mock ? this.mockBolt(b) : this.wmsUrl(this.cfg.bolt, b); this.blEl.innerHTML = ''; this.blEl.appendChild(bl);
    this.warnLayer(b);
  }
  mockBolt(b) { const c = document.createElement('canvas'); c.width = 200; c.height = 160; const g = c.getContext('2d'); g.fillStyle = 'rgba(34,211,238,.9)'; for (let i = 0; i < 22; i++) { g.beginPath(); g.arc(120 + Math.random() * 50, 70 + Math.random() * 50, 1.6, 0, 7); g.fill(); } return c.toDataURL(); }
  warnLayer(b) {
    b = b || this.box(); const has = this.h._rdrWarns().length; this.wnEl.innerHTML = '';
    if (!has || this.cfg.mock) return; const im = new Image(); im.alt = ''; this.place(im, b); im.onerror = () => im.remove(); im.src = this.wmsUrl(this.cfg.warn, b); this.wnEl.appendChild(im);
  }
  /* ── Frames abspielen ── */
  show(i) {
    this.fi = i; const set = [this.cur, this.old];
    [...this.cur, ...this.old].forEach(im => im && im.classList.remove('on'));
    const pick = (this.cur[i] && this.ok[i]) ? this.cur[i] : this.old[i]; if (pick) pick.classList.add('on');
    const t = this.fr[i]; if (t) { const c = this.q('.rd-clk'); c.firstChild.textContent = rdHH(t); c.lastChild.textContent = t > Date.now() ? 'PROGNOSE' : 'RADAR'; c.classList.toggle('fc', t > Date.now()); }
    this.dotState();
  }
  dotState() { (this.dotsEl || []).forEach((d, i) => { d.classList.toggle('on', i === this.fi); d.classList.toggle('na', this.ok.length > 0 && this.ok[i] === false); }); }
  stepPlay() {
    if (!this.play || this.paused || !this.fr.length) return;
    let n = this.fi + 1; if (n >= this.fr.length) n = 0; let g = 0; while (this.ok[n] === false && g++ < this.fr.length) n = (n + 1) % this.fr.length; this.show(n);
  }
  /* ── Daten (Regen-Wert am Standort, Kachelmann, …) ── */
  async refresh() {
    if (this.paused) return; await this.buildFrames(); this.show(Math.min(this.fi, this.fr.length - 1)); this.loadOverlays();
    this.fetchRates(); this.fetchKw();
  }
  async fetchRates() {
    const cfg = this.cfg, now = Date.now(), fr = this.fr, n = fr.length; if (!n) return;
    // Regen am Standort für jeden Frame: vergangene bleiben gespeichert, ab „jetzt“ wird jede Runde neu gefragt (Prognose ändert sich)
    const rc = this.rc = this.rc || new Map(), keep = new Set(fr); for (const t of rc.keys()) if (!keep.has(t)) rc.delete(t);
    const t0 = fr[this.nowIdx], need = fr.filter(t => t >= t0 || !rc.has(t));
    if (cfg.mock) { const T0 = now + (cfg.mockEta ?? 35) * 6e4; need.forEach(t => rc.set(t, 2.2 * Math.exp(-(((t - T0) / 6e4 / 12) ** 2)))); }
    else {
      const m = 3000, mx = this.home.lon / 180 * RD_R, my = Math.log(Math.tan((90 + this.home.lat) * Math.PI / 360)) / Math.PI * RD_R, bb = [mx - m, my - m, mx + m, my + m].map(v => v.toFixed(1)).join(','), L = encodeURIComponent(cfg.radar);
      const one = async t => {
        try {
          const r = await fetch(`${cfg.wms}?service=WMS&version=1.3.0&request=GetFeatureInfo&layers=${L}&query_layers=${L}&styles=&crs=EPSG:3857&bbox=${bb}&width=5&height=5&i=2&j=2&info_format=application/json&feature_count=1&time=${encodeURIComponent(this.iso(t))}`);
          if (!r.ok) return null; const j = await r.json(), f = j.features?.[0]; if (!f) return 0;
          const v = Object.values(f.properties || {}).find(x => typeof x === 'number' && isFinite(x)); if (v == null) return 0; const q = v * cfg.factor; return q < 0 || q > 500 ? 0 : q;
        } catch (e) { return null; }
      };
      // höchstens 6 Abfragen gleichzeitig, die nahe Zukunft zuerst
      const q = [...need].sort((a, b) => Math.abs(a - now) - Math.abs(b - now)); let k = 0;
      await Promise.all(Array.from({ length: Math.min(6, q.length) }, async () => { while (k < q.length) { const t = q[k++], v = await one(t); if (v != null) rc.set(t, v); else rc.delete(t); } }));
      if (!this.alive || this.fr !== fr) return;
    }
    const idx = []; for (let i = this.nowIdx; i < n && fr[i] <= now + cfg.future * 6e4 + 3e5; i++) idx.push(i);
    this.rates = idx.map(i => rc.has(fr[i]) ? rc.get(fr[i]) : null); this.rateT = idx.map(i => fr[i]); this.bars(); this.upd(true);
  }
  async fetchKw() {
    const e = this.h._c.stationWeather; if (!e || !this.h._s(e) || (this.kw && Date.now() - this.kw.t < 9e5)) return;
    try { const r = await this.h._h.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type: 'hourly' }, target: { entity_id: e }, return_response: true }); this.kw = { t: Date.now(), list: r?.response?.[e]?.forecast || [] }; } catch (er) { this.kw = { t: Date.now(), list: [] }; }
    this.upd(true);
  }
  /* ── Auswertung ── */
  ptype() {
    const h = this.h, w = h._wxNow(), t = w.temp, rh = w.hum ?? 80; let cond = w.cond;
    const wr = h._rdrWarns().map(x => (x.name + ' ' + x.head + ' ' + x.type).toLowerCase()).join(' ');
    if (this.eta != null && this.kw?.list) { const e = this.kw.list.find(x => Date.parse(x.datetime) + 36e5 > Date.now() && (x.precipitation || 0) >= 0.1); if (e && (e.condition === 'snowy' || e.condition === 'snowy-rainy')) cond = e.condition; }
    if (t != null && t <= 3 && /gefrierend|glatteis|eisregen/.test(wr)) return 'freezing';
    if (cond === 'snowy') return 'snow'; if (cond === 'snowy-rainy') return 'sleet';
    if (t == null) return 'rain';
    const tw = t * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) + Math.atan(t + rh) - Math.atan(rh - 1.676331) + 0.00391838 * rh ** 1.5 * Math.atan(0.023101 * rh) - 4.686035;
    return tw <= 0 && t <= 2 ? 'snow' : tw <= 1.2 && t <= 3.5 ? 'sleet' : 'rain';
  }
  sayInfo() {
    const h = this.h, now = Date.now(), c = h._c, st = c.station; let cur = null, eta = null, src = '', stop = null, until = null;
    const sr = h._num(st.rainRate); const rt = this.rates || [];
    if (rt.length && rt.some(x => x != null)) {
      src = 'DWD-Radar'; cur = rt[0] != null ? rt[0] : null;
      for (let i = 1; i < rt.length; i++) if (rt[i] != null && rt[i] >= 0.1) { eta = Math.max(5, Math.round((this.rateT[i] - now) / 6e4)); break; }
      if (cur != null && cur >= 0.1) { for (let i = 1; i < rt.length; i++) if (rt[i] != null && rt[i] < 0.1) { stop = this.rateT[i]; break; } }
      for (let i = rt.length - 1; i >= 0; i--) if (rt[i] != null) { until = this.rateT[i]; break; }
    } else if (this.kw?.list?.length) {
      src = 'Kachelmann'; const e = this.kw.list.find(x => Date.parse(x.datetime) + 36e5 > now && Date.parse(x.datetime) < now + 36e5 * 3 && (x.precipitation || 0) >= 0.1);
      if (e) { const m = Math.round((Date.parse(e.datetime) - now) / 6e4); if (m <= 0) cur = e.precipitation; else eta = Math.max(5, m); }
    }
    if (sr != null && sr >= 0.1) { cur = sr; src = 'Wetterstation'; }
    this.eta = eta; const ty = this.ptype(), T = RD_TYPES[ty], verb = T.n;
    const f5 = m => m < 60 ? Math.max(5, Math.round(m / 5) * 5) : Math.round(m / 5) * 5;
    const fin = t => t != null && isFinite(t) && t > now;
    if (cur != null && cur >= 0.1) return { tone: 'now', ty, txt: `${de(cur, cur < 10 ? 1 : 0)} mm/h gerade hier`, sub: `${verb}${fin(stop) ? ' bis etwa ' + rdHH(stop) + ' Uhr' : ''}${src ? ' · ' + src : ''}`, rain: true };
    if (eta != null) { const at = now + eta * 6e4; return { tone: 'soon', ty, txt: `${verb} ab ${rdHH(Math.round(at / 3e5) * 3e5)} Uhr`, sub: `in ~${f5(eta)} min${src ? ' · ' + src : ''}`, rain: false }; }
    return { tone: 'dry', ty, txt: 'trocken', sub: src === 'Kachelmann' ? 'nächste 3 Stunden' : fin(until) ? `kein Niederschlag bis ${rdHH(until)} Uhr` : 'nächste Stunde', rain: false };
  }
  windInfo() {
    const h = this.h, st = h._c.station, kw = h._s(h._c.stationWeather)?.attributes || {};
    const f = u => /m\/s/.test(u || '') ? 3.6 : /mph/.test(u || '') ? 1.609344 : /kn/.test(u || '') ? 1.852 : 1;
    const g = e => { const v = h._num(e); return v == null ? null : v * f(h._attr(e, 'unit_of_measurement')); };
    let spd = g(st.speed), gust = g(st.gust), mx = g(st.maxGust), dir = h._num(st.dir);
    const kf = f(kw.wind_speed_unit); if (spd == null && kw.wind_speed != null) spd = kw.wind_speed * kf; if (gust == null && kw.wind_gust_speed != null) gust = kw.wind_gust_speed * kf; if (dir == null && kw.wind_bearing != null) dir = +kw.wind_bearing;
    if (mx == null) mx = g('sensor.kachelmannwetter_windboen_maximum_heute');
    if (gust == null) gust = spd; return { spd, gust, mx, dir };
  }
  strikes() {
    const h = this.h, S = h._h.states, out = [];
    for (const id in S) {
      if (!id.startsWith('geo_location.')) continue; const a = S[id].attributes || {};
      if (!/blitzortung/i.test(a.source || '') && !/lightning_strike/.test(id)) continue;
      const lat = +a.latitude, lon = +a.longitude; if (!isFinite(lat) || !isFinite(lon)) continue;
      const d = rdKm(this.home, { lat, lon }); if (d > this.cfg.strikeKm) continue;
      const t = Date.parse(a.publication_date || S[id].last_changed); out.push({ id, lat, lon, d, t: isFinite(t) ? t : Date.now() });
    }
    return out.sort((a, b) => a.d - b.d);
  }
  boltInfo() {
    const h = this.h, st = h._c.station, S = this.strikes();
    if (S.length) return { n: S.length, d: S[0].d, S, src: 'bo' };
    const ls = h._val(st.lastStrike), sd = h._num(st.strikeDist);
    if (okv(ls) && Date.now() - Date.parse(ls) < 120 * 6e4 && Date.now() >= Date.parse(ls) - 6e4) return { n: Math.max(1, Math.round(h._num(st.strikes) || 1)), d: sd, S: [], src: 'st' };
    return { n: 0, S: [], storm: h._val(this.cfg.kw.storm) === 'on' };
  }
  /* ── Darstellung ── */
  upd(force) {
    if (!this.alive) return; const h = this.h, q = this.q, say = this.sayInfo(), wi = this.windInfo(), bi = this.boltInfo(), W = h._rdrWarns(), T = RD_TYPES[say.ty];
    this.say = say; this.wi = wi; if (this.W && this.baseStyle() !== this.bs) this.placeTiles();
    const set = (k, el, html) => { if (this.sig[k] !== html) { this.sig[k] = html; el.innerHTML = html; } };
    const sy = q('.rd-say'); sy.className = 'rd-say t-' + say.tone; set('say', sy, esc(say.txt));
    set('sub', q('.rd-sub'), esc(say.sub));
    const showT = say.tone !== 'dry'; set('type', q('.rd-type'), showT ? `<span>${ic(T.i, 13)}${esc(T.n)}</span>` : '');
    this.frEl.style.filter = T.f === 'none' ? '' : T.f; q('.rd-leg i').style.filter = T.f === 'none' ? '' : T.f;
    const fxk = say.rain ? (say.ty === 'rain' || say.ty === 'freezing' ? 'rain' : 'snow') : ''; if (fxk !== this.fxk) { this.fxk = fxk; const fx = q('.rd-fx'); fx.className = 'rd-fx' + (fxk ? ' on ' + fxk : ''); fx.innerHTML = fxk ? Array.from({ length: fxk === 'rain' ? 26 : 22 }, (_, i) => `<i style="left:${(i * 97 % 100)}%;animation-delay:-${(i * 0.37 % 3).toFixed(2)}s;animation-duration:${(fxk === 'rain' ? 0.7 + (i % 5) * 0.12 : 4 + (i % 6) * 0.7).toFixed(2)}s"></i>`).join('') : ''; }
    const live = q('.rd-live'), age = this.fr.length ? Date.now() - this.fr[this.nowIdx] : 0, stale = age > 25 * 6e4 && !this.cfg.mock; live.classList.toggle('st', stale); set('live', live.lastChild, stale ? 'Daten alt' : 'live');
    set('warns', q('.rd-warns'), W.slice(0, this.full ? 99 : 2).map(w => `<button class="rd-w l${w.level} ${w.pre ? 'pre' : ''} ${w.level >= 3 && !w.pre ? 'rdp' : ''}" data-act="warn" data-k="${w.k}" data-i="${w.i}">${ic('alert', 14)}<span>${w.pre ? 'Vorab: ' : ''}${esc(w.name)}${w.end ? ' · bis ' + this.fmtEnd(w.end) : ''}</span></button>`).join('') + (!this.full && W.length > 2 ? `<button class="rd-w more" data-act="radar"><span>+${W.length - 2} weitere</span></button>` : ''));
    if (W.length !== this._wn) { this._wn = W.length; this.warnLayer(); }
    const wd = wi.dir, wc = this.wcol(Math.max(wi.spd || 0, (wi.gust || 0) * 0.7));
    set('wp', q('.rd-wp'), wi.spd == null && wi.gust == null ? '' : `<div class="rd-wc" style="--wc:${wc}"><span class="rd-cp"><em>N</em><svg viewBox="0 0 24 24" style="transform:rotate(${wd != null ? Math.round(wd + 180) : 0}deg)"><path d="M12 3l6 17-6-4-6 4z" fill="currentColor"/></svg></span><div><b>${de(wi.gust ?? wi.spd, 1)} <small>km/h Böen</small></b><s>Wind ${de(wi.spd ?? 0, 1)}${wd != null ? ' · aus ' + RD_CARD[Math.round(wd / 45) % 8] : ''}${wi.mx != null ? ' · max heute ' + de(wi.mx, 1) : ''}</s></div></div>`);
    let bp = ''; if (bi.n) bp = `<div class="rd-bc">${ic('bolt', 16)}<b>${bi.n}</b> ${bi.n === 1 ? 'Blitz' : 'Blitze'}${bi.d != null ? ' · nächster ' + de(bi.d, 0) + ' km' : ''}</div>`; else if (bi.storm) bp = `<div class="rd-bc soft">${ic('bolt', 16)}Gewitter erwartet</div>`;
    set('bp', q('.rd-bp'), bp); this.bolts = bi.S; this.markers(); this.windSetup();
  }
  fmtEnd(iso) { const d = new Date(iso); if (isNaN(d)) return ''; const same = d.toDateString() === new Date().toDateString(); return (same ? '' : d.toLocaleDateString('de-DE', { weekday: 'short' }) + ' ') + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); }
  wcol(v) { return v < 15 ? '#67e8f9' : v < 30 ? '#86efac' : v < 45 ? '#fde047' : v < 60 ? '#fb923c' : '#f87171'; }
  markers() {
    const z = this.z, hx = rdX(this.home.lon, z), hy = rdY(this.home.lat, z), mpp = 156543.03392 * Math.cos(this.home.lat * Math.PI / 180) / 2 ** z, now = Date.now();
    const rings = this.bolts?.length || this.sig.bp ? this.cfg.rings.map(k => `<i class="rd-ring" style="left:${hx}px;top:${hy}px;width:${(2000 * k / mpp).toFixed(1)}px;height:${(2000 * k / mpp).toFixed(1)}px"></i>`).join('') : '';
    const bs = (this.bolts || []).map(s => { const a = (now - s.t) / 6e4, c = a < 3 ? 'n' : a < 60 ? 'o' : 'x'; return `<i class="rd-s ${c}" style="left:${rdX(s.lon, z).toFixed(1)}px;top:${rdY(s.lat, z).toFixed(1)}px" title="${de(s.d, 0)} km · ${this.h._ago(new Date(s.t).toISOString())}">${ic('bolt', 20)}</i>`; }).join('');
    const html = `${rings}${bs}<i class="rd-home" style="left:${hx}px;top:${hy}px"></i>`; if (this.sig.mk !== html) { this.sig.mk = html; this.ovEl.innerHTML = html; }
  }
  /* ── Windschlieren ── */
  initP() { const n = Math.round(Math.max(18, Math.min(90, this.W * this.H / 7000))); this.P = Array.from({ length: n }, () => this.np(true)); }
  np(r) { return { x: Math.random() * this.W, y: Math.random() * this.H, a: r ? Math.random() * 60 : 0, l: 40 + Math.random() * 60 }; }
  windSetup() { const w = this.wi || {}; this.wv = Math.max(w.spd || 0, (w.gust || 0) * 0.6); this.wdir = w.dir; this.wcl = this.wcol(Math.max(w.spd || 0, (w.gust || 0) * 0.7)); if (this.wv < 1.5 || this.wdir == null) this.ctx.clearRect(0, 0, this.W, this.H); }
  raf() {
    cancelAnimationFrame(this._raf); if (this.paused || !this.alive) return;
    const tick = ts => {
      if (this.paused || !this.alive) return; if (!this.root.isConnected) return this.pause();
      if (ts - (this._lf || 0) > 33) { this._lf = ts; this.drawWind(); }
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }
  drawWind() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const g = this.ctx, W = this.W, H = this.H; if (!W || this.wv == null || this.wv < 1.5 || this.wdir == null) return;
    const rad = (this.wdir + 180) * Math.PI / 180, v = 0.5 + Math.min(this.wv, 70) * 0.055, vx = Math.sin(rad) * v, vy = -Math.cos(rad) * v, len = 2 + Math.min(this.wv, 60) * 0.28;
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.strokeStyle = this.wcl; g.lineWidth = 1.5; g.lineCap = 'round';
    for (const p of this.P) {
      p.a++; p.x += vx; p.y += vy; if (p.a > p.l || p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) { Object.assign(p, this.np(false)); continue; }
      g.globalAlpha = Math.sin(Math.PI * p.a / p.l) * 0.7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - vx * len, p.y - vy * len); g.stroke();
    } g.globalAlpha = 1;
  }
}

const CSS4 = `
.rdc .h .r{margin-left:auto}.rd-open{display:inline-flex;gap:6px;align-items:center;border:0;border-radius:999px;padding:6px 12px;background:rgba(var(--wh),.08);color:var(--tx);font:inherit;font-size:12px;font-weight:600;cursor:pointer}.rd-open:hover{background:rgba(var(--wh),.14)}
.rdslot{position:relative;height:clamp(390px,62vw,480px);border-radius:20px;overflow:hidden;background:#0b1020;isolation:isolate}
.rdslot.full{height:100vh;height:100dvh;border-radius:0}
.ov.rdfull{align-items:stretch;background:#000;backdrop-filter:none;-webkit-backdrop-filter:none}
.ov.rdfull .sheet{width:100%;max-width:none;max-height:none;height:100vh;height:100dvh;padding:0;border:0;border-radius:0;overflow:hidden;box-shadow:none;background:#0b1020;animation:fade .25s both}
.rdm{position:absolute;inset:0;overflow:hidden;color:#fff;font-family:inherit;-webkit-user-select:none;user-select:none}
.rd-map{position:absolute;inset:0;cursor:pointer;touch-action:auto}.rdm.full .rd-map{cursor:grab;touch-action:none}.rdm.full .rd-map:active{cursor:grabbing}
.rd-world{position:absolute;left:0;top:0;width:0;height:0;will-change:transform}
.rd-base,.rd-fr,.rd-bl,.rd-wn,.rd-rf,.rd-ov{position:absolute;left:0;top:0}.rd-rf{opacity:.9}
.rd-t{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none;-webkit-user-drag:none}
.rd-f,.rd-bl img,.rd-wn img{position:absolute;max-width:none;pointer-events:none}.rd-f{opacity:0;transition:opacity .18s}.rd-f.on{opacity:.85}.rd-bl img{opacity:.8}.rd-wn img{opacity:.5}
.rd-ov>i{position:absolute;display:block;transform:translate(-50%,-50%);pointer-events:none}
.rd-home{width:14px;height:14px;border-radius:50%;background:#fff;border:4.5px solid var(--acc,#5eead4);width:18px;height:18px;box-shadow:0 0 0 7px rgba(94,234,212,.2),0 0 20px rgba(94,234,212,.75);animation:rdpulse 2.6s infinite}@keyframes rdpulse{50%{box-shadow:0 0 0 12px rgba(94,234,212,.06),0 0 24px rgba(94,234,212,.9)}}
.rd-ring{border:1.5px dashed rgba(250,204,21,.55);border-radius:50%}
.rd-s{color:#fde047;filter:drop-shadow(0 0 6px rgba(250,204,21,.9))}.rd-s.n{animation:rdflash 1.1s ease-in-out infinite}.rd-s.o{color:#fbbf24;opacity:.85}.rd-s.x{color:#94a3b8;opacity:.55;filter:none}@keyframes rdflash{50%{transform:translate(-50%,-50%) scale(1.35);filter:drop-shadow(0 0 14px #fff)}}
.rd-s .i{display:block;fill:currentColor}
.rd-wind{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.rd-vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(130% 100% at 50% 45%,transparent 62%,rgba(5,8,20,.4)),linear-gradient(rgba(5,8,20,.45),transparent 22%,transparent 72%,rgba(5,8,20,.55))}
.rd-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden;opacity:0;transition:opacity .6s;container-type:size}.rd-fx.on{opacity:1}
.rd-fx i{position:absolute;top:-24px;display:block}
.rd-fx.rain i{width:1.5px;height:16px;background:linear-gradient(transparent,rgba(147,197,253,.75));animation:rdfall linear infinite}@keyframes rdfall{to{transform:translateY(112cqh)}}
.rd-fx.snow i{width:5px;height:5px;border-radius:50%;background:#fff;opacity:.85;animation:rdsnow linear infinite}@keyframes rdsnow{0%{transform:translate(0,0)}50%{transform:translate(14px,56cqh)}100%{transform:translate(-6px,112cqh)}}
.rd-top{position:absolute;left:10px;right:10px;top:10px;display:flex;justify-content:space-between;gap:10px;pointer-events:none}
.rdm.full .rd-say{font-size:26px}.rdm.full .rd-top{top:calc(10px + env(safe-area-inset-top,0px));left:62px;right:12px}
.rd-top button{pointer-events:auto}
.rd-l{display:flex;flex-direction:column;gap:6px;align-items:flex-start;min-width:0;flex:0 0 auto;max-width:62%}.rd-r{display:flex;flex-direction:column;gap:6px;align-items:flex-end;text-align:right;min-width:0;flex:1 1 0}
.rd-k{font-size:10.5px;font-weight:700;letter-spacing:.16em;color:#cbd5e1;text-shadow:0 1px 6px rgba(0,0,0,.6)}.rdm:not(.full) .rd-k{display:none}
.rd-live{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#e2e8f0;padding:4px 10px;border-radius:999px;background:rgba(8,12,28,.66);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.rd-live i{width:7px;height:7px;border-radius:50%;background:#22c55e;box-shadow:0 0 8px #22c55e;animation:rdblink 1.6s infinite}.rd-live.st i{background:#f59e0b;box-shadow:0 0 8px #f59e0b;animation:none}@keyframes rdblink{50%{opacity:.35}}
.rd-say{font-weight:800;font-size:22px;line-height:1.1;letter-spacing:-.01em;max-width:100%;text-wrap:balance;text-shadow:0 2px 14px rgba(0,0,0,.75)}
.rd-say.t-dry{color:#7dd3fc}.rd-say.t-soon{color:#fcd34d}.rd-say.t-now{color:#60a5fa}
.rd-sub{font-size:12px;color:#e2e8f0;text-shadow:0 1px 6px rgba(0,0,0,.7)}
.rd-leg{display:flex;align-items:center;gap:2px;font-size:9.5px;color:#cbd5e1;text-shadow:0 1px 4px rgba(0,0,0,.7)}.rd-leg span{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:30px}.rd-leg i{display:block;width:100%;height:6px}.rd-leg span:first-child i{border-radius:3px 0 0 3px}.rd-leg span:last-child i{border-radius:0 3px 3px 0}.rdm:not(.full) .rd-leg span{min-width:22px;font-size:0}.rdm:not(.full) .rd-leg span:first-child,.rdm:not(.full) .rd-leg span:last-child{font-size:9px}.rdm:not(.full) .rd-leg span:first-child{align-items:flex-start}.rdm:not(.full) .rd-leg span:last-child{align-items:flex-end}
.rd-src{display:inline-flex;pointer-events:auto;padding:3px;gap:2px;border-radius:999px;background:rgba(var(--wh),.08)}.rd-src button{border:0;border-radius:999px;padding:5px 11px;background:none;color:var(--tx2,#cbd5e1);font:inherit;font-size:12px;font-weight:600;cursor:pointer}.rd-src button.on{background:var(--acc,#5eead4);color:#04121a}
.rdm .rd-src{background:rgba(8,12,28,.72);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}.rdm .rd-src button{color:#e2e8f0}.rdm .rd-src button.on{color:#04121a}.rdm:not(.full) .rd-srcw{display:none}.rdc .h .r{display:flex;gap:8px;align-items:center}
.rd-emb{position:absolute;inset:0;display:none;background:#0b1020}.rd-emb iframe{width:100%;height:100%;border:0;display:block}.rdm.emb .rd-emb{display:block}.rdm.full.emb .rd-emb{top:calc(68px + env(safe-area-inset-top,0px))}
.rdm.emb .rd-map,.rdm.emb .rd-wind,.rdm.emb .rd-fx,.rdm.emb .rd-vig,.rdm.emb .rd-r,.rdm.emb .rd-live,.rdm.emb .rd-k,.rdm.emb .rd-warns,.rdm.emb .rd-ctl,.rdm.emb .rd-pills,.rdm.emb .rd-tl,.rdm.emb .rd-att,.rdm.emb .rd-err{display:none}.rdm.full.emb{background:#0b1020}.rdm.full.emb .rd-top{top:calc(14px + env(safe-area-inset-top,0px))}
.rd-type:empty{display:none}.rd-type span{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:4px 10px;border-radius:999px;background:rgba(8,12,28,.7);border:1px solid rgba(255,255,255,.12)}
.rd-warns{display:flex;flex-direction:column;gap:6px;align-items:flex-start;max-width:100%}.rd-warns:empty{display:none}
.rd-w{display:inline-flex;align-items:center;gap:6px;border:1.5px solid transparent;border-radius:18px;padding:5px 11px;font:inherit;font-size:12px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer;max-width:100%;text-align:left}.rd-w span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rd-w.more{background:rgba(10,16,32,.78);color:#e2e8f0;border-color:rgba(255,255,255,.18)}
.rd-w.l1{background:#fde047;color:#3b2f00}.rd-w.l2{background:#fb923c;color:#3a1a00}.rd-w.l3{background:#ef4444;color:#fff}.rd-w.l4{background:#a21caf;color:#fff}
.rd-w.pre{background:rgba(8,12,28,.75);border-style:dashed}.rd-w.pre.l1{color:#fde047;border-color:#fde047}.rd-w.pre.l2{color:#fb923c;border-color:#fb923c}.rd-w.pre.l3{color:#f87171;border-color:#f87171}.rd-w.pre.l4{color:#e879f9;border-color:#e879f9}
.rd-w.rdp{animation:rdwp 1.8s infinite}@keyframes rdwp{0%{box-shadow:0 0 0 0 rgba(239,68,68,.65)}70%{box-shadow:0 0 0 10px rgba(239,68,68,0)}100%{box-shadow:0 0 0 0 rgba(239,68,68,0)}}
.rd-ctl{position:absolute;right:10px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:8px}
.rd-cb{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(8,12,28,.72);color:#fff;display:grid;place-items:center;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);cursor:pointer;padding:0}.rd-cb:hover{background:rgba(30,41,80,.85)}
.rdm:not(.full) .rd-cb.z,.rdm:not(.full) .rd-cb.rdx,.rdm.full .rd-cb.ex{display:none}
.rdm.full .rd-cb.rdx{position:absolute;left:12px;top:calc(10px + env(safe-area-inset-top,0px));z-index:6;width:48px;height:48px;pointer-events:auto;filter:none;animation:none}
.rd-pills{position:absolute;left:10px;right:10px;bottom:76px;display:flex;flex-wrap:wrap;gap:6px 8px;align-items:flex-end;justify-content:space-between;pointer-events:none}.rdm.full .rd-pills{bottom:calc(80px + env(safe-area-inset-bottom,0px))}.rd-bp{margin-left:auto}
.rd-wc,.rd-bc{display:flex;align-items:center;gap:10px;padding:6px 12px 6px 8px;border-radius:16px;background:rgba(10,16,32,.78);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.1);font-size:12px}
.rd-wc b{font-size:15px;color:var(--wc)}.rd-wc small{font-size:11px;font-weight:500;color:#cbd5e1}.rd-wc s{display:block;text-decoration:none;color:#cbd5e1;font-size:11px;margin-top:1px}
.rd-cp{position:relative;width:36px;height:36px;border-radius:50%;border:1.5px solid var(--wc);display:grid;place-items:center;color:var(--wc);flex:none}.rd-cp svg{width:20px;height:20px;transition:transform .6s}.rd-cp em{position:absolute;top:-1px;font-style:normal;font-size:7px;font-weight:700;color:#cbd5e1;transform:translateY(-50%);background:rgba(8,12,28,.9);padding:0 2px}
.rd-bc{padding:7px 12px;font-weight:600;color:#fde047;border-color:rgba(250,204,21,.4)}.rd-bc b{font-size:14px}.rd-bc.soft{color:#fcd34d;font-weight:500;border-style:dashed}.rd-bc .i{fill:currentColor}
.rd-tl{position:absolute;left:10px;right:10px;bottom:20px;height:48px;display:flex;align-items:center;gap:10px;padding:0 14px 0 6px;border-radius:18px;background:rgba(8,12,28,.74);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.1)}.rdm.full .rd-tl{bottom:calc(22px + env(safe-area-inset-bottom,0px));left:12px;right:12px}
.rd-play{width:36px;height:36px;border-radius:50%;border:1.5px solid var(--acc,#5eead4);background:rgba(94,234,212,.14);color:var(--acc,#5eead4);display:grid;place-items:center;cursor:pointer;flex:none;padding:0}
.rd-dw{position:relative;flex:1;min-width:0;height:100%}.rd-dots{display:flex;gap:2px;align-items:flex-end;height:30px;padding-bottom:3px;box-sizing:border-box;touch-action:none;cursor:pointer}
.rd-dots i{flex:1;min-width:2px;height:8px;border-radius:3px;background:rgba(148,163,184,.45);transition:height .12s,background .12s}.rd-dots i.f{background:rgba(167,139,250,.5)}.rd-dots i.r{height:calc(6px + var(--h,0) * 20px);background:var(--c)}.rd-dots i.f.r{opacity:.72}.rd-dots i.on{height:max(14px,calc(6px + var(--h,0) * 20px));background:var(--acc,#5eead4);box-shadow:0 0 10px var(--acc,#5eead4);opacity:1}.rd-dots i.on.r{background:var(--c);box-shadow:0 0 0 1.5px #fff,0 0 10px var(--c)}.rd-dots i.na{opacity:.25}
.rd-lb{position:absolute;left:0;right:0;bottom:3px;height:11px;font-size:9.5px;color:#94a3b8;pointer-events:none}.rd-lb span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.rd-clk{display:flex;flex-direction:column;align-items:flex-end;line-height:1.05;flex:none}.rd-clk b{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}.rd-clk span{font-size:9.5px;letter-spacing:.12em;color:#94a3b8;margin-top:2px}.rd-clk.fc span{color:#fcd34d}
.rd-att{position:absolute;left:10px;right:10px;bottom:4px;font-size:8px;color:rgba(203,213,225,.7);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}.rdm.full .rd-att{bottom:calc(6px + env(safe-area-inset-bottom,0px))}
.rd-err{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:8px 14px;border-radius:12px;background:rgba(8,12,28,.85);font-size:12px;color:#fca5a5}
.ico.wl.l1{background:#fde047;color:#3b2f00}.ico.wl.l2{background:#fb923c;color:#3a1a00}.ico.wl.l3{background:#ef4444;color:#fff}.ico.wl.l4{background:#a21caf;color:#fff}
.wbox{display:flex;flex-direction:column;gap:12px;border-radius:22px;padding:16px;border:1.5px solid var(--line);background:rgba(var(--wh),.05)}.wbox.l1{border-color:#fde047}.wbox.l2{border-color:#fb923c}.wbox.l3{border-color:#ef4444}.wbox.l4{border-color:#c026d3}.wbox.pre{border-style:dashed}
.wbox h3{margin:0;font-size:16px}.wt{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--tx2);font-variant-numeric:tabular-nums}
.wd{margin:0;white-space:pre-line;font-size:14px;line-height:1.55;color:var(--tx)}.wi{border-radius:16px;padding:12px 14px;background:rgba(var(--wh),.06)}.wi b{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--tx2);margin-bottom:4px}.wi p{margin:0;white-space:pre-line;font-size:14px;line-height:1.55}.wbox small{color:var(--tx3);font-size:11px}
.wo{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
@media (max-width:640px){.rd-ol{display:none}.rd-say{font-size:19px}.rdm.full .rd-say{font-size:22px}}
.nb.lk.on{color:var(--acc,#5eead4)}
.pinw{display:flex;flex-direction:column;align-items:center;gap:22px;padding:8px 0 4px}
.pdots{display:flex;gap:16px;height:18px}.pdots i{width:14px;height:14px;border-radius:50%;border:2px solid rgba(var(--wh),.45);transition:background .12s,transform .12s}.pdots i.on{background:var(--acc,#5eead4);border-color:var(--acc,#5eead4);transform:scale(1.1)}
.pdots.bad i{border-color:#f87171;animation:pkshake .45s}@keyframes pkshake{20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
.pad{display:grid;grid-template-columns:repeat(3,76px);gap:12px}
.pk{height:64px;border-radius:22px;border:1px solid var(--line);background:rgba(var(--wh),.07);color:var(--tx);font:inherit;font-size:24px;font-weight:600;display:grid;place-items:center;cursor:pointer;padding:0}.pk:active{background:rgba(var(--wh),.18);transform:scale(.96)}.pk.del{font-size:0;color:var(--tx2)}
.fseg{margin:0 0 12px;width:100%}.fseg button{flex:1;justify-content:center}
.fl{display:flex;flex-direction:column;gap:8px}.fr{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:18px;background:rgba(var(--wh),.05);border:1px solid var(--line)}
.fr .rk{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:700;background:rgba(var(--wh),.09);color:var(--tx2)}
.fr .tx{flex:1;min-width:0}.fr .n{font-size:15px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fr .s{font-size:12.5px;color:var(--tx2);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fr .pr{flex:none;text-align:right;display:flex;flex-direction:column;align-items:flex-end}.fr .pr b{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}.fr .pr b small{font-size:12px;font-weight:500;color:var(--tx2)}.fr .pr sup{font-size:.6em;margin-left:1px;vertical-align:.45em;line-height:0}.fr .pr span{font-size:11.5px;color:var(--tx2);font-variant-numeric:tabular-nums}
.fr.bst{border-color:rgba(94,234,212,.5);background:rgba(94,234,212,.1)}.fr.bst .rk{background:#5eead4;color:#06201c}.fr.bst .pr span{color:#5eead4;font-weight:600}.fr.cl{opacity:.5}
.pwat{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:rgba(var(--wh),.05);border:1px solid var(--line);margin-bottom:6px}.pwat .bub{width:42px;height:42px;border-radius:14px;display:grid;place-items:center;flex:none;background:rgba(96,165,250,.18);color:#60a5fa}.pwat.due{border-color:rgba(251,191,36,.5)}.pwat.due .bub{background:rgba(251,191,36,.2);color:#fbbf24}.pwat .tx{flex:1;min-width:0}.pwat .n{font-weight:600;font-size:15px}.pwat .s{font-size:12.5px;color:var(--tx2);margin-top:2px}
.pgb{flex:none;display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px;border-radius:14px;border:0;background:#5eead4;color:#06201c;font:inherit;font-weight:700;font-size:14px;cursor:pointer}.pgb:active{transform:scale(.96)}
.pll{display:flex;flex-direction:column;gap:8px;align-items:stretch}.plc{display:flex;align-items:center;gap:13px;padding:13px 14px;border-radius:20px;background:linear-gradient(135deg,rgba(var(--c),.13),rgba(var(--wh),.035));border:1px solid rgba(var(--c),.3);min-width:0;cursor:pointer}.plc.dry{border-color:rgba(var(--c),.6)}
.plc .bub{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;flex:none;background:rgba(var(--c),.2);color:rgb(var(--c))}.plc .tx{flex:1;min-width:0}.plc .n{font-size:15.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.plc .pm{display:flex;align-items:center;gap:10px;margin-top:7px}.plc .pm .pc2{flex:1;width:auto;height:8px}.plc .pm b{font-size:14px;font-variant-numeric:tabular-nums;min-width:42px;text-align:right}
.pchs{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.pch{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--tx2);padding:3px 9px;border-radius:99px;background:rgba(var(--wh),.07);font-variant-numeric:tabular-nums}.pch.w{color:#fbbf24}
.plc .bd{flex:none;min-width:58px;text-align:center;align-self:flex-start;font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:99px;background:rgba(251,191,36,.2);color:#fbbf24}.plc .bd.ok{background:rgba(52,211,153,.16);color:#34d399}
.xr.tapx{cursor:pointer}
.spool.act{border-color:rgba(94,234,212,.7);box-shadow:0 0 0 1px rgba(94,234,212,.35) inset}
.htap{cursor:pointer;-webkit-tap-highlight-color:transparent}.htap:active{opacity:.7}.hmore{display:inline-flex;align-items:center;gap:3px;margin-left:10px;padding:2px 9px;border-radius:99px;background:rgba(251,146,60,.16);color:#fb923c;font-size:11.5px;font-weight:600}
.hhero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:center;padding:14px;border-radius:24px;background:rgba(var(--wh),.05);border:1px solid var(--line);margin-bottom:12px}.hhero.heat{border-color:rgba(251,146,60,.5);box-shadow:0 0 30px -10px rgba(251,146,60,.5)}
.hdial{position:relative;max-width:230px;width:100%;margin:0 auto}.hdial svg{display:block;width:100%;overflow:visible}.hdial .mid{position:absolute;left:0;right:0;top:28%;text-align:center}.hdial .mid .l{font-size:11.5px;color:var(--tx2);letter-spacing:.08em;text-transform:uppercase}.hdial .mid .big{font-size:46px}.hdial .mid .tg{font-size:13px;color:var(--tx2);margin-top:2px}.hdial .mid .hhum{display:flex;justify-content:center;align-items:center;gap:4px;font-size:12px;color:#38bdf8;margin-top:4px;font-variant-numeric:tabular-nums}.hdial .mid .hhum svg{flex:none;width:12px;height:12px}
.hside{display:flex;flex-direction:column;gap:14px;min-width:0}.hctl{display:flex;align-items:center;justify-content:space-between;gap:10px}.hset{text-align:center}.hset b{display:block;font-size:34px;font-weight:300;font-variant-numeric:tabular-nums}.hset span{font-size:11.5px;color:var(--tx2)}.hctl .rbn:disabled{opacity:.35}
.hseg{width:100%}.hseg button{flex:1;justify-content:center}
.hq{display:grid;grid-template-columns:repeat(auto-fit,minmax(44px,1fr));gap:6px}.hq button,.hpre button{border:1px solid var(--line);background:rgba(var(--wh),.06);color:var(--tx);font:inherit;border-radius:14px;cursor:pointer;transition:.2s}.hq button{height:44px;padding:0;font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}
.hq button.on,.hpre button.on{background:rgba(251,146,60,.2);border-color:rgba(251,146,60,.6);color:#fb923c}.hq button:active,.hpre button:active{transform:scale(.95)}
.hpre{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.hpre button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 6px}.hpre b{font-size:13.5px;font-weight:600}.hpre span{font-size:12px;color:var(--tx2);font-variant-numeric:tabular-nums}.hpre button.on span{color:#fb923c}
.hpre.hdur{grid-template-columns:repeat(auto-fit,minmax(104px,1fr))}.hpre.hdur b{font-size:12.5px;font-weight:500}.hpre.hmodes svg{opacity:.8}
.hoff{display:flex;align-items:center;gap:6px;flex:none}.hoff .rbn{width:34px;height:34px;border-radius:12px}.hoff .rbn:disabled{opacity:.35}.hoff span{min-width:46px;text-align:center;font-size:13.5px;font-weight:600;font-variant-numeric:tabular-nums}
.trend{padding:14px 14px 12px}.trend.tb{padding:0}.trow{display:flex;align-items:stretch;gap:10px}.tmid{flex:1;min-width:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.tsvg{display:block;width:100%;height:120px;overflow:visible}
.tcol{flex:none;width:58px;display:flex;flex-direction:column;justify-content:space-between;font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;padding:2px 0}.tcol span{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}.tcol.r{text-align:right;align-items:flex-end}.tcol:not(.r) span:nth-child(2){padding-left:17px}.tcol.r span:nth-child(2){padding-right:0}
.tax{display:flex;justify-content:space-between;font-size:11.5px;color:var(--tx3);padding:6px 68px 0;font-variant-numeric:tabular-nums}.tavg{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px;margin-top:10px;font-size:13px;font-weight:600}.tavg span{display:inline-flex;align-items:center;gap:5px}
.sl{display:flex;flex-direction:column;gap:10px}.sch{padding:12px 14px 12px;border-radius:20px;background:rgba(var(--wh),.05);border:1px solid var(--line)}.sch.on{border-color:rgba(251,146,60,.55);background:linear-gradient(135deg,rgba(251,146,60,.12),rgba(var(--wh),.035))}
.sht{display:flex;align-items:center;gap:12px;cursor:pointer}.sht .ico{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;flex:none;background:rgba(var(--wh),.08);color:var(--tx2)}.sch.on .ico{background:rgba(251,146,60,.2);color:#fb923c}.sht .tx{flex:1;min-width:0}.sht .n{font-size:15px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sht .s{font-size:12.5px;color:var(--tx2);margin-top:2px}
.sht .bd{flex:none;font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:99px;background:rgba(251,146,60,.2);color:#fb923c}.sht .bd.off{background:rgba(var(--wh),.08);color:var(--tx2)}
.swk{margin-top:12px;display:flex;flex-direction:column;gap:4px}.swr,.swa{display:grid;grid-template-columns:22px 1fr;gap:8px;align-items:center}.swr>span{font-size:11px;color:var(--tx3)}.swr.td>span{color:var(--tx);font-weight:700}
.swt{position:relative;height:9px;border-radius:5px;background:rgba(var(--wh),.07);overflow:hidden}.swt i{position:absolute;top:0;bottom:0;border-radius:4px;background:#fb923c;opacity:.85}.swr.td .swt{background:rgba(var(--wh),.11)}.swt b{position:absolute;top:-1px;bottom:-1px;width:2px;background:#fff;border-radius:1px;box-shadow:0 0 6px rgba(255,255,255,.8)}
.hplc{padding:14px 14px 12px;border-radius:24px;background:rgba(var(--wh),.05);border:1px solid var(--line);margin-bottom:6px}.hpl{position:relative}.hplb{position:relative;height:30px;border-radius:9px;background:rgba(var(--wh),.06);overflow:hidden}.hpl.sm .hplb{height:16px;border-radius:6px}
.hplk{position:absolute;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font-style:normal;border-right:1px solid rgba(0,0,0,.25)}.hplk span{font-size:11.5px;font-weight:600;color:rgba(0,0,0,.72);font-variant-numeric:tabular-nums;white-space:nowrap}
.hplk.comfort{background:linear-gradient(180deg,#fdba74,#fb923c)}.hplk.preheat{background:repeating-linear-gradient(135deg,#fbbf24 0 6px,#f59e0b 6px 12px)}.hplk.eco{background:rgba(56,189,248,.38)}.hplk.eco span{color:#bae6fd}
.hplk.so{background-image:repeating-linear-gradient(45deg,rgba(0,0,0,.35) 0 3px,transparent 3px 7px)}.hplb>b{position:absolute;left:0;top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.8)}
.hplx{position:relative;height:16px;margin-top:5px}.hplx em{position:absolute;transform:translateX(-50%);font-style:normal;font-size:11px;color:var(--tx3,var(--tx2));white-space:nowrap}.hplx em:first-child{transform:none}
.hpl.sm .hplx{height:13px;margin-top:3px}.hpl.sm .hplx em{font-size:10px}
.hplg{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px;font-size:11.5px;color:var(--tx2)}.hplg span{display:inline-flex;align-items:center;gap:6px}.hplg .hplk{position:static;width:14px;height:10px;border-radius:3px;border:0}
.hpln{margin-top:10px;font-size:12.5px;line-height:1.45;color:var(--tx2)}
.hwarm{margin-top:10px;width:100%;justify-content:center;color:#fb923c;border-color:rgba(251,146,60,.4);background:rgba(251,146,60,.1);cursor:pointer;font:inherit;font-size:13px}
.hlv{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px}.hlvc{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:18px;background:rgba(var(--wh),.05)}.hlvc>span{font-size:12px;color:var(--tx2)}@media(max-width:600px){.hlv{grid-template-columns:repeat(2,minmax(0,1fr))}}
.hdr{display:grid;grid-template-columns:96px 1fr;gap:4px 12px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}.hdr:last-child{border-bottom:0}.hdr .n{font-size:13px;font-weight:600}.hdr .n small{display:block;font-weight:400;font-size:11px;color:var(--tx2)}
.tpt{position:relative;height:20px;border-radius:6px;background:rgba(var(--wh),.06);overflow:hidden}.tpt i{position:absolute;top:0;bottom:0;border-right:1px solid rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center}.tpt i em{font-style:normal;font-size:10.5px;font-weight:700;color:rgba(10,14,30,.85);white-space:nowrap}
.tpt b{position:absolute;top:-1px;bottom:-1px;width:2px;background:#fff;border-radius:1px;box-shadow:0 0 6px rgba(255,255,255,.9)}.tpw{gap:5px}.tpd{font-size:12px;color:var(--tx2);margin:2px 0 2px 30px}
.tpcs{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.tpc{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:rgba(var(--wh),.06);border:1px solid var(--line);font-size:12px;color:var(--tx)}.tpc small{font-size:10.5px;color:var(--tx3)}.tpc.on small{color:#fb923c}
.sch.tpl.on{border-color:rgba(251,146,60,.4)}
.swa>div{display:flex;justify-content:space-between;font-size:10px;color:var(--tx3);font-style:normal}.swa em{font-style:normal;width:0;display:flex;justify-content:center;overflow:visible}.swa em:first-child{justify-content:flex-start}.swa em:last-child{justify-content:flex-end}
.dg.dg3{grid-template-columns:repeat(3,minmax(0,1fr))}.dg3 .dt{padding:12px 10px;grid-column:auto!important}.dg3 .dt .v{font-size:21px}.hbtns{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
@media (max-width:560px){.hhero{grid-template-columns:1fr}}
@media (min-width:900px){.fl{gap:6px}.fr{padding:7px 14px}.fseg{margin-bottom:6px}}
@media (prefers-reduced-motion:reduce){.rd-fx i,.rd-home,.rd-w.rdp,.rd-s.n{animation:none}}
.rb .hw{color:#fbbf24}.rb .hw2{color:#fb7185}.rb .stl,.stl{color:#fbbf24;display:inline-flex;align-items:center;gap:4px}.rm.stale .rw,.rm.stale .rv{opacity:.45}.rm.stale .rb .stl{opacity:1}
.hwarn{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;margin:0 0 14px;border-radius:18px;border:1px solid rgba(251,191,36,.45);background:rgba(251,191,36,.12);color:#fde68a;cursor:pointer}.hwarn.l2{border-color:rgba(251,113,133,.5);background:rgba(251,113,133,.13);color:#fecdd3}.hwarn svg{flex:none}.hwarn div{display:flex;flex-direction:column;gap:2px;min-width:0}.hwarn b{font-size:14px;font-weight:600}.hwarn span{font-size:12.5px;opacity:.85}
.card-note.stn{display:flex;align-items:center;gap:6px;color:#fbbf24}.chip.stc{color:#fbbf24;border-color:rgba(251,191,36,.45)}
.hwhy{display:flex;align-items:flex-start;gap:8px;margin-top:12px;padding:10px 12px;border-radius:14px;background:rgba(var(--wh),.05);border:1px solid var(--line);font-size:13px;color:var(--tx2);line-height:1.35}.hwhy svg{flex:none;margin-top:1px}.hwhy.heat{color:#fb923c;border-color:rgba(251,146,60,.35)}.hwhy.bad{color:#fbbf24;border-color:rgba(251,191,36,.35)}
.hwbt{margin-top:10px}.hwp{margin-top:10px;padding:10px 12px;border-radius:16px;background:rgba(var(--wh),.04);border:1px solid var(--line)}.hwl{display:flex;flex-direction:column}
.hwc{display:grid;grid-template-columns:22px minmax(0,auto) minmax(0,1fr);gap:4px 10px;align-items:baseline;padding:7px 0;border-bottom:1px solid var(--line);font-size:13px}.hwc:last-child{border-bottom:0}.hwc b{font-weight:600;white-space:nowrap}.hwc span{color:var(--tx2);min-width:0;overflow-wrap:anywhere}.hwc i{font-style:normal;display:flex;justify-content:center;align-self:center}.hwc i.ok{color:#4ade80}.hwc i.no{color:#fb7185}.hwc i.in{color:var(--tx3);font-weight:700}.hwc.no b{color:#fb7185}
.hwf{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}.hwf .chip{flex:none;cursor:pointer;font:inherit;font-size:12px}.chip.on{background:rgba(251,146,60,.2);border-color:rgba(251,146,60,.6);color:#fb923c}
.hwd{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--tx3);margin:10px 0 2px}.hwe{display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;padding:6px 0;border-bottom:1px solid var(--line);font-size:13px}.hwe:last-child{border-bottom:0}.hwe em{font-style:normal;color:var(--tx3);font-variant-numeric:tabular-nums}.hwe small{display:block;color:var(--tx3);font-size:11.5px;margin-top:2px}
.camstale:empty{display:none}.camstale{position:absolute;left:12px;bottom:12px;display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:12px;font-size:12px;font-weight:600;background:rgba(0,0,0,.6);color:#fbbf24}
.al{position:relative;overflow:hidden}.alb{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(var(--wh),.12)}.alb u{display:block;height:100%;background:currentColor;opacity:.75;text-decoration:none;border-radius:0 3px 3px 0;transition:width .6s}
.fr .pr b .ft{display:inline-flex;align-items:center;font-style:normal;font-size:11.5px;font-weight:600;margin-right:8px;vertical-align:2px}.fr .pr b .ft svg{width:12px;height:12px}.fr .ft.up{color:#fb7185}.fr .ft.dn{color:#34d399}.fr.go{cursor:pointer}.fr .mp{flex:none;color:var(--tx3);display:grid;place-items:center}
.xr.kid{position:relative}.kdot{margin-left:auto;flex:none;width:10px;height:10px;border-radius:50%;background:#94a3b8}.kdot.ok{background:#34d399;box-shadow:0 0 10px rgba(52,211,153,.7)}.kdot.lk{background:#fb7185;box-shadow:0 0 10px rgba(251,113,133,.6)}.kdot.off{background:#f59e0b}
.kgrid{display:grid;gap:10px;margin:10px 0 4px}.kgrid.k1{grid-template-columns:1fr}.kgrid.k3{grid-template-columns:repeat(3,minmax(0,1fr))}.kgrid.k2{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.kgrid:empty{display:none}
.kb{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:74px;padding:12px 10px;border-radius:20px;border:1px solid var(--line);background:rgba(var(--wh),.07);color:var(--tx);font:inherit;text-align:center;cursor:pointer;transition:.2s}
.kb b{font-size:15px;font-weight:650}.kb small{font-size:11.5px;color:var(--tx3);font-weight:500}.kb:active{transform:scale(.97)}.kb[disabled]{opacity:.45;pointer-events:none}
.kgrid.k1 .kb{flex-direction:row;gap:12px;min-height:64px;justify-content:center}.kgrid.k1 .kb small{display:none}
.ksc{display:flex;align-items:center;gap:12px;margin:8px 0 2px;padding:12px 14px;border-radius:18px;border:1px solid var(--line);background:rgba(var(--wh),.06)}.ksc b{display:block;font-size:15px;font-weight:650}.ksc span{display:block;font-size:12.5px;color:var(--tx3);margin-top:1px}.ksi{width:40px;height:40px;border-radius:14px;display:grid;place-items:center;flex:none;background:rgba(var(--wh),.08)}.ksc.live .ksi{background:rgba(52,211,153,.18);color:#6ee7b7}.ksc.hot .ksi{background:rgba(251,113,133,.18);color:#fda4af}.ksc.warn .ksi{background:rgba(251,191,36,.18);color:#fbbf24}.app.light .ksc.live .ksi{color:#047857}.app.light .ksc.hot .ksi{color:#be123c}.app.light .ksc.warn .ksi{color:#b45309}
.calc .h .r{display:inline-flex;align-items:center;gap:2px}.ccd{font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--tx3);margin:10px 0 2px;display:flex;gap:8px;align-items:baseline}.ccd:first-of-type{margin-top:2px}.ccd b{color:var(--tx);letter-spacing:0;text-transform:none;font-size:13.5px;font-weight:650}
.cc2{display:flex;align-items:center;gap:10px;padding:7px 2px;min-width:0}.cc2 i{width:8px;height:8px;border-radius:50%;background:var(--ec,#818cf8);flex:none;box-shadow:0 0 8px var(--ec,#818cf8)}.cc2 .t{flex:1;min-width:0;font-size:14px;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cc2 .w{font-size:12.5px;color:var(--tx3);white-space:nowrap;font-variant-numeric:tabular-nums}.ccm{margin-top:4px;font-size:12px;color:var(--tx3)}
.cal2tabs{display:flex;gap:4px;padding:3px;border-radius:15px;background:rgba(var(--wh),.06);margin-bottom:12px}.cal2tabs button{flex:1;min-height:38px;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:12px;border:0;background:none;color:var(--tx3);font:inherit;font-size:13.5px;font-weight:600}.cal2tabs button.on{background:rgba(var(--wh),.13);color:var(--tx)}
.cmh{display:flex;align-items:center;gap:8px;margin-bottom:8px}.cmh b{flex:1;font-size:17px;font-weight:650;text-transform:capitalize}.cmh button{min-width:42px;min-height:42px;border-radius:13px;border:1px solid var(--line);background:rgba(var(--wh),.05);color:var(--tx);font:inherit;display:grid;place-items:center}.cmh button[disabled]{opacity:.3;pointer-events:none}.cmh .cmt{font-size:12.5px;padding:0 14px;font-weight:600}
.cmg{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.cmw{font-size:10.5px;letter-spacing:.1em;color:var(--tx3);text-align:center;padding:4px 0;text-transform:uppercase}
.cmd{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;min-height:54px;padding:7px 2px 5px;border-radius:14px;border:1px solid transparent;background:rgba(var(--wh),.04);color:var(--tx);font:inherit;font-size:14.5px;font-weight:550;font-variant-numeric:tabular-nums}.cmd .dots{display:flex;gap:3px;min-height:6px}.cmd .dots i{width:6px;height:6px;border-radius:50%;background:var(--ec)}.cmd.out{opacity:.35}.cmd.today{border-color:rgba(var(--wh),.4)}.cmd.today .n{color:var(--acc)}.cmd.sel{background:rgba(var(--wh),.17);border-color:rgba(var(--wh),.32)}
.cmsel{margin:16px 2px 8px;font-size:13px;color:var(--tx3)}.cmsel b{color:var(--tx);font-size:15px;font-weight:650}
.dg.tvdg{grid-template-columns:repeat(2,minmax(0,1fr))}@media (min-width:560px){.dg.tvdg{grid-template-columns:repeat(4,minmax(0,1fr))}}
.kb.danger{background:rgba(251,113,133,.16);border-color:rgba(251,113,133,.4);color:#fda4af}.kb.good{background:rgba(52,211,153,.16);border-color:rgba(52,211,153,.4);color:#6ee7b7}
.app.light .kb.danger{color:#be123c}.app.light .kb.good{color:#047857}
.dg.kdg{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}.dg.kdg .dt{min-width:0;grid-column:auto!important;padding:12px 12px}.dg.kdg .dt .v{font-size:19px;overflow-wrap:anywhere}.dg.kdg .dt.kfull{grid-column:1/-1!important}
.ban{display:flex;align-items:stretch;margin:0 0 12px;border-radius:18px;border:1px solid var(--line);overflow:hidden;animation:banin .4s ease both}
.ban .bmain{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:12px 14px;text-align:left;color:inherit}.ban .bni{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:13px;background:rgba(255,255,255,.12)}
.ban .bnt{min-width:0;display:flex;flex-direction:column;gap:2px}.ban .bnt b{font-size:15px;font-weight:600}.ban .bnt small{font-size:12.5px;opacity:.85;overflow-wrap:anywhere}.ban em{margin-left:auto;flex:none;font-style:normal;font-size:12px;font-weight:600;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.14)}
.ban .bnx{flex:none;width:46px;display:grid;place-items:center;color:inherit;opacity:.7;border-left:1px solid rgba(255,255,255,.12)}
.ban.warn{background:rgba(251,191,36,.18);border-color:rgba(251,191,36,.5);color:#fde68a}.ban.bad{background:rgba(251,113,133,.2);border-color:rgba(251,113,133,.55);color:#fecdd3}.ban.bad .bni{animation:banp 1.8s ease-in-out infinite}
.app.light .ban.warn{color:#92400e;background:rgba(251,191,36,.26)}.app.light .ban.bad{color:#9f1239;background:rgba(251,113,133,.22)}
@keyframes banin{from{opacity:0;transform:translateY(-8px)}}@keyframes banp{50%{box-shadow:0 0 0 7px rgba(251,113,133,.0),0 0 18px rgba(251,113,133,.55)}}
.al.crit{box-shadow:0 0 0 1px rgba(251,191,36,.25),0 0 14px rgba(251,191,36,.18)}.al.bad.crit{box-shadow:0 0 0 1px rgba(251,113,133,.3),0 0 14px rgba(251,113,133,.25)}
.qp.on{background:rgba(94,234,212,.2);border-color:rgba(94,234,212,.5)}.qp.qe{padding:10px 12px;opacity:.75;border-style:dashed}.qp.qe:first-child{background:rgba(var(--wh),.07)}
.qfl{display:flex;gap:6px;flex-wrap:wrap;margin:2px 0 10px}.qfc{padding:7px 13px;border-radius:999px;font-size:12.5px;font-weight:500;background:rgba(var(--wh),.07);border:1px solid var(--line);color:var(--tx)}.qfc.on{background:rgba(94,234,212,.2);border-color:rgba(94,234,212,.5)}
.pzc .pzbar,.pzbar{height:4px;border-radius:4px;background:rgba(var(--wh),.1);overflow:hidden;margin:0 0 6px}.pzbar i{display:block;height:100%;border-radius:4px;background:#34d399}
.pzr{display:flex;align-items:center;gap:11px;padding:8px 0;border-top:1px solid var(--line);position:relative;touch-action:pan-y}.pzr:first-of-type{border-top:0}
.pzr>div:nth-child(2){flex:1;min-width:0}.pzr .t{font-size:14px;font-weight:600;line-height:1.25}.pzr .s{font-size:12px;color:var(--tx3);line-height:1.3;margin-top:1px}
.pzr .ico,.pzfresh .ico{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:none;background:rgba(var(--wh),.07)}
.pzr.o .ico{color:#fda4af;background:rgba(251,113,133,.16)}.pzr.d .ico{color:#fcd34d;background:rgba(251,191,36,.16)}.pzfresh .ico.ok{color:#6ee7b7;background:rgba(52,211,153,.18)}
.pzb2{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid rgba(52,211,153,.4);background:rgba(52,211,153,.14);color:#34d399;display:grid;place-items:center;cursor:pointer}
.pzr.swp{background-image:linear-gradient(90deg,rgba(52,211,153,calc(var(--sw,0)*.4)),transparent 70%);transition:none}.pzr:not(.swp){transition:transform .2s}
.pzmore{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:6px;padding:9px 0 3px;border:0;border-top:1px solid var(--line);background:none;color:var(--tx2);font:inherit;font-size:12.5px;font-weight:500;cursor:pointer}
.pzfresh{display:flex;align-items:center;gap:12px;text-align:left;width:100%;color:inherit;font:inherit;padding:14px 16px}.pzfresh>div:nth-child(2){flex:1;min-width:0}.pzfresh .t{font-size:14.5px;font-weight:600}.pzfresh .s{font-size:12.5px;color:var(--tx3);margin-top:2px}.pzfresh .pzv,.pzmore .pzv{display:grid;place-items:center;color:var(--tx3)}
.app.light .pzr.o .ico{color:#be123c}.app.light .pzr.d .ico{color:#b45309}.app.light .pzb2{color:#047857}
.pzpage{max-width:1100px}.pzg{display:block}.app.wide .pzpage .pzl{column-width:430px;column-gap:20px}.app.wide .pzpage .pzg{break-inside:avoid}
.app.wide .cock .pzc{padding-top:10px;padding-bottom:6px}.app.wide .cock .pzc .pzbar{margin:0 0 2px}.app.wide .cock .pzc .h{margin-bottom:4px}.app.wide .cock .pzc .pzr{padding:4px 0}.app.wide .cock .pzc .pzr .ico{width:32px;height:32px}.app.wide .cock .pzc .pzb2{width:36px;height:36px}.app.wide .cock .pzc .pzmore{margin-top:3px;padding:7px 0 2px}.app.wide .pzpage .pzh{break-after:avoid}
.toast.tap.show{pointer-events:auto;cursor:pointer;border-color:rgba(52,211,153,.5)}
.pzq{display:block;width:100%;box-sizing:border-box;margin:0 0 4px;padding:11px 14px;border-radius:14px;border:1px solid var(--line);background:rgba(var(--wh),.05);color:var(--tx);font:inherit;font-size:14px;outline:none}.pzq:focus{border-color:rgba(56,189,248,.55)}.pzq::placeholder{color:var(--tx3)}
.pzh{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;background:none;border:0;color:inherit;font:inherit;text-align:left;padding:6px 4px;margin:16px 0 6px;cursor:pointer;min-height:36px}
.pzh .pzn{font-size:11px;font-weight:600;letter-spacing:.16em;color:var(--tx3);min-width:0}.pzh .pzs{font-size:11px;font-weight:600;color:#fbbf24;white-space:nowrap}
.pzh .pzp{flex:1;min-width:24px;max-width:110px;height:4px;border-radius:4px;background:rgba(var(--wh),.1);overflow:hidden;margin-left:auto}.pzh .pzp i{display:block;height:100%;border-radius:4px;background:#34d399}
.pzh .pzc{font-size:11px;color:var(--tx3);font-variant-numeric:tabular-nums;margin-left:auto}.pzh .pzp+.pzc{margin-left:0}
.pzh .pzv{display:grid;place-items:center;color:var(--tx3);transition:transform .2s;transform:rotate(90deg)}.pzh.c .pzv{transform:rotate(0)}
.pzhome svg{transform:rotate(180deg)}
.fi.fh{display:none!important}
.cc2 .t{white-space:normal;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.3}
.vr.pz[data-sw]{touch-action:pan-y;position:relative}.vr.pz.swp{background-image:linear-gradient(90deg,rgba(52,211,153,calc(var(--sw,0)*.4)),transparent 70%);transition:none}.vr.pz:not(.swp){transition:transform .2s}
.pzgo{margin-top:12px;width:100%;min-height:46px;display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:16px;background:rgba(56,189,248,.18);border:1px solid rgba(56,189,248,.45);color:#7dd3fc;font-weight:600;font-size:14px}.app.light .pzgo{color:#0369a1}
.pzcf{margin-top:12px;padding:14px 16px;border-radius:20px;border:1px solid rgba(56,189,248,.35);background:rgba(56,189,248,.08)}.pzct{font-weight:600;font-size:15px}.pzcs{font-size:12.5px;color:var(--tx2);margin-top:5px;line-height:1.4}
.pzcb{display:flex;gap:8px;margin-top:12px}.pzcb .vbt{flex:1;min-height:44px;margin:0;display:inline-flex;align-items:center;justify-content:center}.pzcb .pzgo{margin-top:0}
.vr.pz .ico{background:rgba(var(--wh),.07)}.vr.pz.o .ico{color:#fda4af;background:rgba(251,113,133,.16)}.vr.pz.d .ico{color:#fcd34d;background:rgba(251,191,36,.16)}.vr.pz.k .ico{color:#6ee7b7;background:rgba(52,211,153,.14)}
.vr.pz.o{border-color:rgba(251,113,133,.3)}.vr.pz .vbt{flex:none;white-space:nowrap}.vr.pz .pzb{background:rgba(52,211,153,.16);border-color:rgba(52,211,153,.4);color:#6ee7b7}
.app.light .vr.pz.o .ico{color:#be123c}.app.light .vr.pz.d .ico{color:#b45309}.app.light .vr.pz.k .ico{color:#047857}.app.light .vr.pz .pzb{color:#047857}
.vr.pz{padding:11px 12px;gap:11px;margin-bottom:7px}.vr.pz .t{white-space:normal;overflow:visible;text-overflow:clip;line-height:1.25}.vr.pz .s{line-height:1.3}
.vr.pz .vbt{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:42px}.vr.pz .pzb{padding:0 14px}.vr.pz .pzu{padding:0 12px;color:var(--tx2)}
@media (max-width:860px){.vr.pz .pzb{width:44px;height:44px;min-height:0;padding:0;border-radius:50%}.vr.pz .pzb span{display:none}.vr.pz .pzb svg{width:20px;height:20px}.vr.pz .pzu{padding:0 12px;font-size:12px}}
.pzstb{display:inline-flex;align-items:center;gap:6px;margin-left:auto}.pzstb svg{opacity:.8}
.pzsb{display:flex;align-items:flex-end;gap:8px;height:128px;margin:10px 0 2px;padding:0 2px}.pzsb .c1{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px}.pzsb .c1 i{display:block;width:100%;max-width:40px;border-radius:9px 9px 4px 4px;background:rgba(var(--wh),.16)}.pzsb .c1.t i{background:#34d399}.pzsb .c1 b{font-size:12px;font-weight:650;font-variant-numeric:tabular-nums;min-height:15px}.pzsb .c1 span{font-size:11px;color:var(--tx3)}.pzsb .c1.t span{color:var(--tx);font-weight:600}
.qfc.pzsc{cursor:default}.qfc.pzsc b{margin-left:4px;color:#34d399;font-variant-numeric:tabular-nums}
.pzsr{display:flex;align-items:center;gap:10px;padding:8px 4px;border-bottom:1px solid var(--line)}.pzsr:last-of-type{border-bottom:0}.pzsr .pzt{font-size:12.5px;color:var(--tx3);font-variant-numeric:tabular-nums;min-width:44px}.pzsr .ico{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(var(--wh),.07);flex:none}.pzsr .t{font-size:14px;font-weight:550;line-height:1.25}.pzsr .s{font-size:12px;color:var(--tx3)}.pzsr>div:last-child{min-width:0}.pzsn{font-size:12.5px;color:var(--tx3);padding:6px 4px}
.wxwrap{overflow-x:auto;margin:6px -2px 0;padding:0 2px 2px;scrollbar-width:none}.wxwrap::-webkit-scrollbar{display:none}
.wxc{position:relative;touch-action:pan-y;-webkit-user-select:none;user-select:none}.wxc svg.wxs{position:absolute;left:0;overflow:visible;display:block}
.wxs text{fill:var(--tx3);font-size:10.5px;font-variant-numeric:tabular-nums}.wxs text.mm{fill:#7dd3fc;opacity:.85}.wxs .gl{stroke:rgba(var(--wh),.09);stroke-width:1}.wxs .dl{stroke:rgba(var(--wh),.22);stroke-width:1}.wxs .wxn{fill:rgba(3,5,22,.42)}.wxs .wxr{fill:#38bdf8;opacity:.72}
.wxs .tp{fill:none;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 2px 6px rgba(251,146,60,.35))}.wxs .wxp{fill:none;stroke:rgba(var(--wh),.55);stroke-width:1.5;stroke-dasharray:2 4;stroke-linecap:round}.wxs .wxcl{stroke:rgba(var(--wh),.7);stroke-width:1.2}.wxs .wxcd{fill:#fff;stroke:#fb7185;stroke-width:3}
.wxd{position:absolute;top:0;height:22px;display:flex;align-items:center;justify-content:center;gap:5px;font-size:12.5px;font-weight:650;white-space:nowrap;overflow:hidden;color:var(--tx)}.wxd small{font-size:10.5px;font-weight:500;color:var(--tx3)}
.wxi{position:absolute;top:22px;width:34px;margin-left:-17px;height:30px;display:grid;place-items:center;pointer-events:none}.wxi .wx *{animation:none!important}
.wxw{position:absolute;width:34px;margin-left:-17px;text-align:center;font-size:10px;line-height:1;color:var(--tx3);font-variant-numeric:tabular-nums;pointer-events:none}.wxw svg{display:block;margin:0 auto 3px}
.wxt{position:absolute;z-index:4;box-sizing:border-box;padding:10px 12px;border-radius:14px;background:rgba(10,15,40,.92);border:1px solid rgba(255,255,255,.16);color:#e9efff;box-shadow:0 10px 30px rgba(0,0,0,.4);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:flex;flex-wrap:wrap;gap:4px 8px;pointer-events:none;font-size:12px}
.wxtl{flex:1;min-width:0}.wxth{flex:0 0 100%;font-size:11.5px;color:#fff;margin-bottom:1px;white-space:nowrap}.wxth b{display:block}.wxtl>b{display:inline}.wxtr{display:flex;align-items:center;gap:6px;line-height:1.55}.wxtr b{margin-left:auto;font-weight:650;font-variant-numeric:tabular-nums}
.wxdt{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.75);flex:none}.wxdt.t{background:#fb7185}.wxdt.r{background:#38bdf8}
.wxti{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10.5px;color:#b8c4e6;text-align:center;max-width:66px}
.wxt.nar{padding:8px 10px;font-size:11px}.wxt.nar .wxti{display:none}.wxt.nar .wxtr{line-height:1.45}
.trdot{width:9px;height:9px;border-radius:50%;flex:none;background:#fff}.trdot.h{background:#fb7185}.trdot.l{background:#60a5fa}.trdot.r{background:#38bdf8}.trdot.r2{background:#7dd3fc}.trdot.s{background:#facc15}
.trlg{display:inline-block;width:16px;height:3px;border-radius:2px;vertical-align:middle;margin:0 5px 2px 0}.trlg.h{background:#fb7185}.trlg.l{background:#60a5fa;margin-left:8px}
.trw{position:relative;touch-action:pan-y;-webkit-user-select:none;user-select:none}.trw svg.wxs{position:absolute;left:0;overflow:visible;display:block}
.wxs .trb.h{fill:rgba(251,113,133,.2)}.wxs .trb.l{fill:rgba(96,165,250,.22)}.wxs .trl{fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.wxs .trl.h{stroke:#fb7185}.wxs .trl.l{stroke:#60a5fa}
.wxs .trp rect{fill:rgba(10,15,40,.62)}.wxs .trp text{font-size:10.5px;font-weight:700;font-variant-numeric:tabular-nums}.wxs .trs{fill:#facc15}.wxs .trhit{fill:transparent;cursor:pointer}
.wxt .wxtr{white-space:nowrap}.wxdt.b{background:#60a5fa}.wxdt.s{background:#facc15}.wxtr small{font-weight:500;color:#9fb0d8}
.grs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:6px}.gr{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center}
.gr svg{width:100%;max-width:150px;height:auto;display:block}.gr .gv{position:absolute;left:0;right:0;top:0;aspect-ratio:1;max-width:150px;margin:0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:6px}
.gr .gv b{font-size:30px;font-weight:300;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1}.gr .gv small{font-size:12px;color:var(--tx2);margin-top:3px}
.gr .gl2{font-size:13px;font-weight:600;margin-top:2px}.gr .gs{font-size:11.5px;color:var(--tx2);margin-top:2px}
.hlr{display:flex;gap:18px;margin-top:10px;font-size:14px}.hlr span{display:inline-flex;align-items:center;gap:6px}.hlr b{font-weight:600;color:#fff}.hlr i{font-style:normal;font-size:12px;opacity:.7}
.bchs{display:flex;flex-wrap:wrap;gap:8px}.bch{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border-radius:12px;background:rgba(var(--wh),.06);font-size:13px}.bch i{width:8px;height:8px;border-radius:50%}.bch b{font-weight:600}
@media (max-width:860px){.grs{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:16px}.gr .gv b{font-size:26px}}
.ins{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:14px}.inc{display:grid;grid-template-columns:1fr auto;align-items:baseline;column-gap:8px;padding:8px 12px;border-radius:14px;background:rgba(var(--wh),.05);min-width:0}.inc .n{grid-column:1/-1;font-size:12px;color:var(--tx2);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;margin-bottom:2px}.inc .n svg{display:none}.inc b{font-size:17px;font-weight:600;font-variant-numeric:tabular-nums}.inc .hm{font-size:12px;color:var(--tx2);text-align:right}
.r7h{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--tx2);margin:14px 0 6px}.r7{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end}.r7>div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;height:70px}.r7 b{font-size:10.5px;font-weight:600;color:#bae6fd;min-height:12px;font-variant-numeric:tabular-nums}.r7 i{width:100%;max-width:26px;border-radius:5px;background:linear-gradient(180deg,#38bdf8,#818cf8);display:block}.r7 span{font-size:10.5px;color:var(--tx2)}
.hb{margin-top:4px}.hbt{position:relative;height:10px;border-radius:6px;background:linear-gradient(90deg,#60a5fa 0%,#34d399 25%,#fde047 50%,#fb923c 75%,#fb7185 90%,#c084fc 100%);opacity:.9}.hbt i{position:absolute;top:-4px;width:6px;height:18px;margin-left:-3px;border-radius:3px;background:#fff;box-shadow:0 0 8px rgba(0,0,0,.5)}.hbl{display:flex;justify-content:space-between;font-size:10.5px;color:var(--tx2);margin-top:5px}
@media (max-width:860px){.heatg{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
`;
const CSS2 = `

/* Lüften */
.vsum{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:4px}
.vk{padding:16px 18px;border-radius:22px;background:rgba(var(--wh),.05);border:1px solid var(--line)}
.vk .big{font-size:40px}.vk .l{font-size:12px;color:var(--tx2);margin-top:6px}
.vk.hot{background:linear-gradient(150deg,rgba(56,189,248,.28),rgba(var(--wh),.04))}
.vc{position:relative;display:flex;gap:16px;align-items:flex-start;padding:16px;border-radius:26px;margin-bottom:12px;background:linear-gradient(150deg,rgba(var(--rc),.28),rgba(var(--wh),.04) 72%);border:1px solid rgba(var(--rc),.5);box-shadow:0 16px 36px -18px rgba(var(--rc),.7);transition:transform .25s}
.vc.tap{cursor:pointer}.vc.tap:hover{transform:translateY(-2px)}
.vm{position:relative;width:78px;height:78px;flex:none}.vm svg{position:absolute;inset:0;overflow:visible}
.vm .n{position:absolute;inset:0;display:grid;place-items:center;text-align:center;line-height:1}.vm .n b{font-size:26px;font-weight:300;display:block}.vm .n span{font-size:10px;color:var(--tx2)}
.vb{min-width:0;flex:1}.vb h3{font-size:17px;font-weight:600;display:flex;align-items:center;gap:8px;flex-wrap:wrap}.vb p{font-size:13.5px;color:var(--tx);margin-top:4px}.vb p.why{color:var(--tx2);font-size:12.5px;margin-top:2px}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.tag{font-size:11.5px;padding:4px 10px;border-radius:999px;background:rgba(var(--wh),.08);color:var(--tx2);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.tag.ok{color:#6ee7b7;background:rgba(52,211,153,.15)}.tag.warn{color:#fcd34d;background:rgba(251,191,36,.16)}.tag.bad{color:#fda4af;background:rgba(251,113,133,.17)}.tag.live{color:#7dd3fc;background:rgba(56,189,248,.17)}
.tag.live::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;animation:pulse 1.4s ease-in-out infinite}
.vbs{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.vbs .vbt{display:inline-flex;align-items:center;gap:7px}.vbt.on{background:rgba(251,113,133,.16);border-color:rgba(251,113,133,.4)}.chip.bwarn{color:#fbbf24;border-color:rgba(251,191,36,.4);background:rgba(251,191,36,.1)}
.vbt{padding:8px 12px;border-radius:14px;background:rgba(var(--wh),.09);border:1px solid rgba(var(--wh),.12);font-size:12px;color:var(--tx);transition:.2s}.vbt:hover{background:rgba(var(--wh),.17)}
.vbar{height:5px;border-radius:3px;background:rgba(var(--wh),.14);overflow:hidden;margin-top:10px}.vbar i{display:block;height:100%;border-radius:3px;background:rgb(var(--rc))}
.vr{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:rgba(var(--wh),.045);border:1px solid rgba(var(--wh),.07);margin-bottom:8px}
.lsx .vr .ico,.vr .ico.lsi{color:var(--lsc);background:color-mix(in srgb,var(--lsc) 18%,transparent)}.lsx .chips{margin:2px 0 10px}.lsb{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}.lsm{margin:0 0 10px}
.vr.tap{cursor:pointer}.vr .ico{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:rgba(var(--wh),.07);color:var(--tx2);flex:none}
.vr .t{font-weight:600;font-size:14px}.vr .s{font-size:12px;color:var(--tx3);margin-top:2px}.vr .m{margin-left:auto;text-align:right;font-size:13px;color:var(--tx2);white-space:nowrap;padding-left:8px}.vr .m small{display:block;font-size:11px;color:var(--tx3);margin-top:2px}
.okc{display:flex;flex-wrap:wrap;gap:8px}.okc span{padding:8px 13px;border-radius:999px;background:rgba(52,211,153,.12);color:#6ee7b7;font-size:13px;display:inline-flex;gap:6px;align-items:center}
.tr{display:flex;align-items:flex-end;gap:8px;height:130px;padding:6px 4px 0}
.tr div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;height:100%;font-size:11px;color:var(--tx3)}
.tr i{display:block;width:100%;max-width:36px;min-height:4px;border-radius:10px 10px 4px 4px;background:linear-gradient(180deg,rgba(94,234,212,.95),rgba(129,140,248,.5))}
.tr .today i{box-shadow:0 0 20px rgba(94,234,212,.6)}.tr .today{color:var(--tx)}.tr b{font-weight:600;color:var(--tx2);font-size:11px}
/* Wetter */
.sky{position:relative;min-height:320px;color:#fff;border:1px solid rgba(var(--wh),.2);display:flex;flex-direction:column;backdrop-filter:none}
.sky .skyin{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:space-between;gap:26px;flex:1}
.cl{position:absolute;border-radius:50%;background:rgba(var(--wh),.17);filter:blur(30px);animation:cdrift 42s ease-in-out infinite alternate;pointer-events:none}
.cl.c1{width:320px;height:110px;left:-50px;top:18px}.cl.c2{width:400px;height:130px;right:-70px;top:90px;animation-duration:58s;opacity:.8}.cl.c3{width:280px;height:90px;left:32%;bottom:-14px;animation-duration:50s}
@keyframes cdrift{to{transform:translateX(80px)}}
.sunglow{position:absolute;right:-70px;top:-90px;width:360px;height:360px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,228,150,.85),rgba(255,200,90,.28) 45%,transparent 70%);animation:glow 9s ease-in-out infinite}
@keyframes glow{50%{transform:scale(1.12);opacity:.8}}
.sky .wtemp{font-size:clamp(84px,12vw,128px);text-shadow:0 6px 40px rgba(0,0,0,.25)}
.sky .wcond{color:rgba(var(--wh),.88);font-size:17px}.sky .hl2{font-size:14px;color:rgba(var(--wh),.75);margin-top:4px}
.sky .chip{background:rgba(var(--wh),.16);border-color:rgba(var(--wh),.22);color:rgba(var(--wh),.88)}.sky .chip b{color:#fff}
.mg{position:relative;height:250px;min-width:760px}.mgw{overflow-x:auto;scrollbar-width:none}.mgw::-webkit-scrollbar{display:none}
.mg .ab{position:absolute;transform:translateX(-50%);text-align:center;font-size:12px;color:var(--tx2);line-height:1}
.mg .tl{font-size:13px;font-weight:600;color:var(--tx);transform:translate(-50%,-100%)}
.mg .rb2{position:absolute;bottom:34px;width:14px;transform:translateX(-50%);border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,#7dd3fc,rgba(56,189,248,.35))}
.mg>svg{position:absolute;left:0;top:76px;width:100%;height:100px;overflow:visible}
.dr{display:grid;grid-template-columns:50px 34px 44px 28px 1fr 30px;align-items:center;gap:8px;padding:10px 0;border-top:1px solid rgba(var(--wh),.07);font-size:14px}
.dr.f{border-top:0}.dd{font-weight:600}.dp{font-size:11.5px;color:#7dd3fc;display:flex;align-items:center;gap:2px}.dlo{color:var(--tx3);text-align:right}.dhi{font-weight:600}
.dbar{position:relative;height:6px;border-radius:3px;background:rgba(var(--wh),.1)}.dbar i{position:absolute;top:0;bottom:0;border-radius:3px}
.dg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
@media (max-width:860px){.dg{grid-template-columns:1fr 1fr}}
.dt{padding:14px;border-radius:20px;background:rgba(var(--wh),.05);border:1px solid var(--line)}.dt .v{font-size:24px;font-weight:300;white-space:nowrap}.dt .l{font-size:12px;color:var(--tx2);margin-top:4px;display:flex;align-items:center;gap:5px}
.cmp{display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center}.cmp .t{font-size:13px;color:var(--tx2);line-height:1.6}.cmp .t b{display:block;font-size:24px;font-weight:300;color:var(--tx)}
.moon{display:flex;align-items:center;gap:14px;margin-top:16px;padding-top:14px;border-top:1px solid rgba(var(--wh),.08);font-size:13px;color:var(--tx2)}.moon b{display:block;color:var(--tx);font-size:14px}
.hero{flex-direction:row;flex-wrap:wrap;gap:24px;align-items:stretch}
.hl{flex:1;min-width:250px;display:flex;flex-direction:column;justify-content:space-between}
.rings{display:flex;align-items:center;gap:20px;margin-right:6px}
.rgsvg{width:176px;height:176px;flex:none;overflow:visible}
.rl{display:flex;flex-direction:column;gap:12px;font-size:13px;color:var(--tx2);min-width:150px}
.rl div{display:flex;align-items:center;gap:9px}.rl i{width:9px;height:9px;border-radius:50%;flex:none;box-shadow:0 0 10px currentColor}.rl b{color:var(--tx);margin-left:auto;padding-left:14px;font-weight:600}
.sunarc{max-width:300px;margin:0 auto}
.dials{grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr))}
.lg{grid-template-columns:repeat(auto-fill,minmax(min(100%,160px),1fr))}
.chw{position:relative;padding:8px 10px 24px 38px}
.plot{position:relative;height:100%}.plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.yl{position:absolute;left:-36px;width:30px;text-align:right;transform:translateY(-50%);font-size:11px;color:var(--tx3)}
.xl{position:absolute;bottom:-22px;transform:translateX(-50%);font-size:11px;color:var(--tx3)}
.cd{position:absolute;width:9px;height:9px;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 12px currentColor}
@media (max-width:860px){.rings{width:100%;justify-content:space-between;margin:0}.rgsvg{width:150px;height:150px}}
.rw{position:relative;width:62px;height:62px;flex:none}.rw .ring{position:absolute;inset:0}.rw .ri{position:absolute;inset:0;display:grid;place-items:center;color:var(--tx2)}
.rw.nr{border-radius:50%;background:rgba(var(--wh),.07)}
.qb{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:14px;background:rgba(var(--wh),.07);border:1px solid var(--line);font-size:12px;color:var(--tx2);transition:.25s}
.qb:hover{background:rgba(var(--wh),.14);color:var(--tx)}.qb.on{background:rgba(251,191,36,.18);color:var(--warm);border-color:rgba(251,191,36,.4)}
.mrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}
.vh{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px;flex-wrap:wrap}
.vh h1{font-size:30px;font-weight:300;letter-spacing:-.02em}.vh p{font-size:14px;color:var(--tx2);margin-top:4px}
.col{display:flex;flex-direction:column;gap:16px}
.gwrap{position:relative;width:200px;max-width:100%}.gwrap .gv{position:absolute;left:0;right:0;bottom:2px;text-align:center}.gwrap .gv .big{font-size:44px}
.twocol{display:flex;gap:20px;align-items:center;flex-wrap:wrap;justify-content:space-around}
/* Hinweise */
.alerts{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.al{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;min-height:42px;border-radius:16px;font-size:13px;font-weight:500;border:1px solid var(--line);background:rgba(var(--wh),.07);color:var(--tx);text-align:left;cursor:pointer;transition:.2s}
.al:active{transform:scale(.97)}
.al.warn{background:rgba(251,191,36,.16);border-color:rgba(251,191,36,.45);color:#fde68a}
.al.bad{background:rgba(251,113,133,.16);border-color:rgba(251,113,133,.5);color:#fecdd3}
.al.info{background:rgba(56,189,248,.14);border-color:rgba(56,189,248,.4);color:#bae6fd}
.al.ok{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.35);color:#a7f3d0}
.al small{opacity:.75;font-size:11.5px;font-weight:400}
/* Termine */
.dh{font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--tx3);margin:16px 2px 8px;display:flex;gap:8px;align-items:baseline}
.dh:first-child{margin-top:0}.dh b{color:var(--tx);letter-spacing:0;text-transform:none;font-size:13.5px;font-weight:600}
.ev{display:flex;gap:12px;align-items:stretch;padding:10px 12px;border-radius:16px;background:rgba(var(--wh),.045);margin-bottom:6px}
.ev i{width:4px;border-radius:2px;background:var(--ec,#818cf8);flex:none;box-shadow:0 0 12px var(--ec,#818cf8)}
.ev .t{font-size:14px;font-weight:500;overflow-wrap:anywhere}.ev .s{font-size:12px;color:var(--tx3);margin-top:2px}
.ev .tm{margin-left:auto;font-size:12.5px;color:var(--tx2);white-space:nowrap;text-align:right;align-self:center;padding-left:8px}
.calf{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.calf button{display:inline-flex;align-items:center;gap:6px;padding:7px 11px;border-radius:999px;border:1px solid var(--line);background:rgba(var(--wh),.04);font-size:12px;color:var(--tx3);min-height:34px}
.calf button.on{color:var(--tx);background:rgba(var(--wh),.1)}.calf button i{width:8px;height:8px;border-radius:50%;background:var(--ec)}
/* Listen */
.todo{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:rgba(var(--wh),.045);margin-bottom:6px;min-height:48px}
.todo .ck{width:28px;height:28px;border-radius:50%;border:2px solid rgba(var(--wh),.28);display:grid;place-items:center;flex:none;transition:.2s;color:transparent}
.todo .ck:hover{border-color:var(--acc);color:var(--acc)}.todo .t{font-size:14.5px;overflow-wrap:anywhere}
.todo.ro .ck{display:none}.todo.ro::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--acc2);flex:none;margin:0 4px}
.addrow{display:flex;gap:8px;margin-bottom:12px}
.addrow input{flex:1;min-width:0;height:46px;border-radius:15px;border:1px solid var(--line);background:rgba(var(--wh),.06);color:var(--tx);font:inherit;font-size:15px;padding:0 14px;outline:none;transition:.2s}
.addrow input:focus{border-color:rgba(94,234,212,.6);background:rgba(var(--wh),.1)}.addrow input::placeholder{color:var(--tx3)}
.addrow button{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:linear-gradient(135deg,rgba(94,234,212,.3),rgba(129,140,248,.3));border:1px solid rgba(var(--wh),.16);flex:none}
.lstab{display:flex;gap:6px;margin-bottom:12px}
.lstab button{flex:1;min-height:40px;border-radius:14px;background:rgba(var(--wh),.05);border:1px solid var(--line);font-size:13px;color:var(--tx2)}
.lstab button.on{background:rgba(var(--wh),.13);color:var(--tx);border-color:rgba(var(--wh),.24)}
/* Pflanze / Drucker / Batterie */
.pl{display:flex;align-items:center;gap:16px}
.pl .rw{width:84px;height:84px}.pl .rw .ring{width:84px;height:84px}
.pl .big{font-size:40px}.pl .l{font-size:12.5px;color:var(--tx2);margin-top:4px}
.pbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:10px 16px;border-radius:15px;background:linear-gradient(135deg,rgba(52,211,153,.28),rgba(56,189,248,.24));border:1px solid rgba(52,211,153,.4);font-size:13.5px;font-weight:500;margin-top:14px;width:100%}
.pbtn:active{transform:scale(.98)}
.pn{display:flex;align-items:center;gap:14px}
.pn .big{font-size:42px}.pn .l{font-size:12.5px;color:var(--tx2);margin-top:4px}
.pnimg{width:100%;border-radius:18px;margin-top:12px;display:block;max-height:200px;object-fit:cover}
.bt{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:rgba(var(--wh),.045);margin-bottom:6px;min-height:50px}
.bt .t{font-size:13.5px;font-weight:500;min-width:0;overflow-wrap:anywhere;line-height:1.3;flex:1}
.bt .pc2{width:70px;height:7px;border-radius:4px;background:rgba(var(--wh),.12);overflow:hidden;flex:none}.bt .pc2 i{display:block;height:100%;border-radius:4px}
.bt b{font-size:13px;width:44px;text-align:right;font-weight:600;flex:none}
.bt.low b{color:var(--bad)}.bt.mid b{color:var(--warm)}
.cnt{display:flex;gap:8px;flex-wrap:wrap}
.card-note{font-size:12px;color:var(--tx3);margin-top:12px}
.vr>div:nth-child(2){min-width:0;flex:1}.vr .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vr .m{flex:none}
/* Segment, Drucker, Station */
.ex.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}@media (max-width:860px){.ex.two{grid-template-columns:1fr}}
.pc2{height:7px;border-radius:4px;background:rgba(var(--wh),.12);overflow:hidden;width:70px;flex:none}.pc2 i{display:block;height:100%;border-radius:4px}
.seg{display:inline-flex;gap:4px;padding:4px;border-radius:18px;background:rgba(var(--wh),.06);border:1px solid var(--line)}
.seg button{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 16px;border-radius:14px;font-size:13.5px;color:var(--tx2);transition:.25s}
.seg button.on{background:linear-gradient(135deg,rgba(94,234,212,.28),rgba(129,140,248,.28));color:#fff;box-shadow:inset 0 0 0 1px rgba(var(--wh),.16)}
.prh{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:20px;padding:16px}
.prcam{position:relative;border-radius:22px;overflow:hidden;min-height:220px;background:linear-gradient(150deg,rgba(var(--wh),.07),rgba(var(--wh),.02));display:grid;place-items:center}
.prcam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.prnone{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--tx3);font-size:13px}
.prpill{position:absolute;left:12px;top:12px;font-size:12px;padding:6px 12px;backdrop-filter:blur(10px)}
.prinfo{display:flex;flex-direction:column;justify-content:center;min-width:0;padding:6px 6px 6px 0}
.prtitle{font-size:22px;font-weight:600;line-height:1.2;overflow-wrap:anywhere}
.pbar{height:10px;border-radius:5px;background:rgba(var(--wh),.12);overflow:hidden;margin:16px 0 14px}
.pbar i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#38bdf8,#818cf8,#f472b6);box-shadow:0 0 16px rgba(129,140,248,.7);transition:width 1s}
.prs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.prs div{min-width:0}.prs b{display:block;font-size:15px;font-weight:600;white-space:nowrap}.prs span{font-size:11.5px;color:var(--tx3)}
.prctl{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.ggs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.gg{position:relative;text-align:center}.gg svg{width:100%;max-width:150px;display:block;margin:0 auto}
.gg .gt{position:absolute;left:0;right:0;top:34%;}.gg .gt .big{font-size:30px}
.gl{font-size:13px;color:var(--tx2);margin-top:-6px}.gl span{display:block;font-size:11.5px;color:var(--tx3);margin-top:2px}
.fan{display:flex;align-items:center;gap:10px;margin-bottom:10px;font-size:13px;color:var(--tx2)}.fan span{width:120px;flex:none}.fan .pc2{flex:1;width:auto}.fan b{width:46px;text-align:right;color:var(--tx);font-weight:600;font-size:13px}
.spools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.spool{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:14px 6px;border-radius:20px;background:rgba(var(--wh),.04);border:1px solid var(--line)}
.sp-c{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:rgba(var(--wh),.08);color:rgba(0,0,0,.35);transition:.4s}
.spool b{font-size:13.5px;font-weight:600}.spool span{font-size:11.5px;color:var(--tx3)}
.uvr{position:relative;max-width:220px;margin:0 auto 10px}.uvr svg{width:100%;display:block}.uvv{position:absolute;left:0;right:0;bottom:0;text-align:center}.uvv .big{font-size:40px;line-height:1}.uvv span{font-size:12px;color:var(--tx2)}
.rrt{display:flex;gap:28px;flex-wrap:wrap;margin-bottom:14px}
.rrow{display:flex;align-items:center;gap:12px;margin-bottom:10px;font-size:13px;color:var(--tx2)}.rrow span{width:58px;flex:none}.rrow b{width:68px;text-align:right;color:var(--tx);font-weight:600}
.dg .dt .l{line-height:1.25}
@media (max-width:860px){.prh{grid-template-columns:1fr}.prcam{min-height:200px}.prs{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:12px}.ggs{gap:4px}.gg .gt .big{font-size:26px}.spools{grid-template-columns:repeat(2,minmax(0,1fr))}.seg{width:100%}.seg button{flex:1;justify-content:center}.fan span{width:104px}.rrt{gap:20px}.vh .seg{margin-top:4px}}
.mcol{display:flex;flex-direction:column;gap:8px}
.mpr{cursor:default;gap:10px;padding:10px 12px}.mpr .grow{flex:1;min-width:0;cursor:pointer}.mpr .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mpb{width:42px;height:42px;border-radius:14px;display:grid;place-items:center;background:rgba(var(--wh),.08);border:1px solid var(--line);flex:none;transition:.2s}
.spk{display:grid;grid-template-columns:56px minmax(0,1fr) auto;grid-template-areas:"art inf ctl" "vol vol vol";align-items:center;column-gap:12px;row-gap:10px;padding:12px;border-radius:20px;background:rgba(var(--wh),.05);border:1px solid var(--line);margin-bottom:8px;transition:.25s}
.spk.on{border-color:rgba(94,234,212,.4);background:linear-gradient(135deg,rgba(94,234,212,.12),rgba(129,140,248,.10))}
.spk .art{grid-area:art;width:56px;height:56px;border-radius:15px;background:rgba(var(--wh),.08) center/cover no-repeat;display:grid;place-items:center;color:var(--tx2);cursor:pointer}
.spk .inf{grid-area:inf;min-width:0;cursor:pointer}.spk .n{font-weight:600;font-size:14.5px;display:flex;align-items:center;gap:8px}.spk .s{font-size:12.5px;color:var(--tx2);margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.spk .ctl{grid-area:ctl;display:flex;gap:6px}.spk .vol{grid-area:vol;display:flex;align-items:center;gap:10px;color:var(--tx3)}.spk .vol input{margin:0;flex:1}.spk .vp{width:44px;text-align:right;font-size:12px;color:var(--tx2);font-variant-numeric:tabular-nums}
.eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px}.eq i{width:3px;border-radius:1px;background:#5eead4;animation:eqb 1s ease-in-out infinite}.eq i:nth-child(2){animation-delay:-.4s}.eq i:nth-child(3){animation-delay:-.7s}
@keyframes eqb{0%,100%{height:3px}50%{height:12px}}@media (prefers-reduced-motion:reduce){.eq i{animation:none;height:8px}}
.annt,.annp{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.annp{margin:10px 0 0}
.annt button,.annp button{padding:8px 13px;border-radius:999px;background:rgba(var(--wh),.06);border:1px solid var(--line);font-size:13px;color:var(--tx2);transition:.2s;min-height:36px}
.annt button.on{background:linear-gradient(135deg,rgba(94,234,212,.28),rgba(129,140,248,.28));color:var(--tx);border-color:rgba(var(--wh),.2)}.annp button{font-size:12.5px}.annp button:hover,.annt button:hover{color:var(--tx)}
.xr.mus{cursor:pointer;flex-wrap:nowrap;min-width:0;overflow:hidden;padding:12px;gap:12px}.xr.mus .grow{min-width:0}.xr.mus .s{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:359px){.spk{grid-template-columns:48px minmax(0,1fr);grid-template-areas:"art inf" "ctl ctl" "vol vol"}.spk .art{width:48px;height:48px}.spk .ctl:empty{display:none}}
.mpb:active{transform:scale(.92)}.mpb.main{background:linear-gradient(135deg,rgba(94,234,212,.28),rgba(129,140,248,.28));border-color:rgba(var(--wh),.2)}
@media (max-width:860px){.mpb{width:44px;height:44px}.mpr{flex-wrap:wrap}.mpr .grow{flex:1 1 calc(100% - 60px)}.ev{padding:10px}.dg .dt:last-child:nth-child(odd){grid-column:span 2}.alerts{gap:6px}.al{flex:none}.alerts{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:-14px;padding-inline:14px}.alerts::-webkit-scrollbar{display:none}.h .r{text-align:right}}
/* pz22: Einkaufsliste & Rezepte */
.todo .t{flex:1}.todo .ck.on{border-color:rgba(52,211,153,.55);background:rgba(52,211,153,.2);color:#6ee7b7}.todo.dn{opacity:.62}.todo.dn .t{text-decoration:line-through;color:var(--tx3)}
.shx{flex:none;font-size:12px;color:var(--tx2);padding:3px 9px;border-radius:999px;background:rgba(var(--wh),.08)}
.shdl{display:flex;align-items:center;justify-content:space-between;gap:8px}.shdl .vbt{letter-spacing:0;font-weight:500;display:inline-flex;align-items:center;gap:6px}
.shmore{width:100%;margin-top:4px;min-height:40px}.shq{margin:0 0 4px}.shq button{display:inline-flex;align-items:center;gap:4px}
.rcg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.rc{display:flex;flex-direction:column;text-align:left;border-radius:18px;background:rgba(var(--wh),.05);border:1px solid var(--line);overflow:hidden;padding:0 0 12px;transition:.2s}.rc:hover{background:rgba(var(--wh),.09)}
.rc .ri{aspect-ratio:4/3;background:rgba(var(--wh),.06) center/cover;display:grid;place-items:center;color:var(--tx3);margin-bottom:9px}
.rc .rn{font-size:14px;font-weight:600;padding:0 12px;line-height:1.25}.rc .rs{font-size:11.5px;color:var(--tx3);padding:3px 12px 0}
.rwk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.rwk button{display:flex;flex-direction:column;gap:4px;padding:8px 5px;border-radius:14px;background:rgba(var(--wh),.05);border:1px solid var(--line);text-align:center;min-height:64px;min-width:0}
.rwk b{font-size:11px;color:var(--tx3);letter-spacing:.08em}.rwk span{font-size:12px;line-height:1.2;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.rwk button.on{border-color:rgba(94,234,212,.5);background:rgba(94,234,212,.12)}.rwk button.no{opacity:.45}
.rcback{display:inline-flex;align-items:center;gap:6px;margin-bottom:12px}.rcback svg{transform:rotate(180deg)}
.rch{position:relative;height:190px;border-radius:20px;background:rgba(var(--wh),.06) center/cover;display:grid;place-items:center;color:var(--tx3);overflow:hidden}
.rct{position:absolute;left:0;right:0;bottom:0;padding:30px 16px 14px;background:linear-gradient(transparent,rgba(0,0,0,.75));color:#fff}.rct h3{margin:0 0 2px;font-size:20px;font-weight:600}.rct span{font-size:12.5px;opacity:.85}
.rsv{display:inline-flex;align-items:center;gap:8px;letter-spacing:0}.rsv b{font-size:13px;color:var(--tx);font-weight:500;white-space:nowrap}.lab2 .rsv .mpb,.ing .mpb{width:36px;height:36px;flex:none}
.ings{display:flex;flex-direction:column;gap:6px}
.ing{display:flex;align-items:center;gap:10px;padding:6px 6px 6px 12px;border-radius:14px;background:rgba(var(--wh),.045)}
.ing .q{flex:none;min-width:68px;font-size:13px;color:var(--tx2);font-variant-numeric:tabular-nums}.ing .n{flex:1;min-width:0;font-size:14px;overflow-wrap:anywhere}
.ing.on .mpb{color:#6ee7b7}.mpb[disabled]{pointer-events:none;opacity:.55}.rcall{width:100%}
.stp{margin:0;padding-left:24px;display:flex;flex-direction:column;gap:10px}.stp li{font-size:14px;line-height:1.5;padding-left:4px}.stp li::marker{color:var(--acc);font-weight:600}
/* pz23: Kalender-Woche */
.wkn{display:block;font-size:12px;font-weight:500;color:var(--tx3);text-transform:none}
.wk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.wkd{min-width:0;border-radius:16px;background:rgba(var(--wh),.04);border:1px solid var(--line);padding:8px 6px;min-height:150px}
.wkd.we{background:rgba(var(--wh),.065)}.wkd.past{opacity:.5}.wkd.today{border-color:rgba(94,234,212,.55);background:rgba(94,234,212,.1)}
.wkh{display:flex;align-items:baseline;justify-content:center;gap:5px;margin-bottom:8px}.wkh b{font-size:12px;letter-spacing:.06em;color:var(--tx3);text-transform:uppercase}.wkh span{font-size:16px;font-weight:650}.wkd.today .wkh b{color:#5eead4}
.wkl{display:flex;flex-direction:column;gap:5px}
.wke{position:relative;border-radius:10px;padding:5px 6px 5px 10px;background:rgba(var(--wh),.06);font-size:12px;line-height:1.25;overflow-wrap:break-word;hyphens:auto}
.wke i{position:absolute;left:3px;top:5px;bottom:5px;width:3px;border-radius:2px;background:var(--ec)}.wke b{display:block;font-size:11px;font-weight:600;color:var(--tx2);font-variant-numeric:tabular-nums}
.wke.ad{background:color-mix(in srgb,var(--ec) 22%,transparent)}.wk0{font-size:11.5px;color:var(--tx3);text-align:center;padding:6px 0}
@media (max-width:640px){.wk{grid-template-columns:1fr;gap:6px}.wkd{display:flex;gap:10px;min-height:0;padding:8px 10px;align-items:flex-start}
  .wkh{flex-direction:column;align-items:center;gap:0;width:38px;flex:none;margin:2px 0 0}.wkl{flex:1;min-width:0}.wk0{text-align:left;padding:4px 0}
  .wke{display:flex;gap:8px;align-items:baseline;font-size:13.5px;padding:7px 8px 7px 12px}.wke b{display:inline;font-size:12.5px;flex:none}}

/* pz34 Radio: Senderskala wie am alten Radio, Glas-Kacheln im Aurora-Stil */
.rx-vh{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}.rx-top{display:flex;align-items:center;gap:10px}
.rx-live{display:inline-flex;align-items:center;gap:8px;font-size:10px;letter-spacing:.17em;font-weight:800;color:var(--tx3);padding:8px 12px;border-radius:999px;background:rgba(var(--wh),.05);border:1px solid var(--line)}
.rx-live i{width:7px;height:7px;border-radius:50%;background:#64748b}.rx-live.on{color:#5eead4;border-color:rgba(94,234,212,.32);background:rgba(94,234,212,.08)}.rx-live.on i{background:#5eead4;box-shadow:0 0 10px rgba(94,234,212,.9)}
.rx{display:flex;flex-direction:column;gap:12px}.rx .h{margin:4px 0 -4px}
.rx-dial{padding:14px 18px}
.rx-scale{position:relative;height:96px;border-radius:14px;background:linear-gradient(180deg,rgba(94,234,212,.1),rgba(129,140,248,.06));border:1px solid rgba(94,234,212,.2);overflow:hidden}
.rx-nums{position:absolute;left:16px;right:16px;top:7px;display:flex;justify-content:space-between;font-size:12px;color:var(--tx2);font-variant-numeric:tabular-nums}
.rx-tk{position:absolute;left:16px;right:16px;top:30px;height:20px;background:repeating-linear-gradient(90deg,rgba(var(--wh),.4) 0 1px,transparent 1px 12px)}
.rx-tk2{position:absolute;left:16px;right:16px;top:25px;height:26px;background:repeating-linear-gradient(90deg,rgba(var(--wh),.75) 0 2px,transparent 2px 60px)}
.rx-marks{position:absolute;left:16px;right:16px;top:56px;height:34px}
.rxm{position:absolute;transform:translateX(-50%);max-width:130px;overflow:hidden;text-overflow:ellipsis;font:inherit;font-size:11px;letter-spacing:.06em;font-weight:700;color:var(--tx3);padding:6px 4px;white-space:nowrap;background:none;border:0;cursor:pointer}.rxm.on{color:#5eead4;text-shadow:0 0 10px rgba(94,234,212,.6)}
.rx-needle{position:absolute;top:0;bottom:0;width:3px;margin-left:-1px;background:#5eead4;box-shadow:0 0 14px #5eead4,0 0 30px rgba(94,234,212,.55);border-radius:2px;transition:left .7s cubic-bezier(.3,1.3,.5,1);pointer-events:none}
.rx-scale .rx-needle{left:calc(16px + (100% - 32px) * var(--p, 0))}
.rx-needle.idle{opacity:.35;box-shadow:none}
.rx-fm{position:absolute;left:12px;bottom:6px;font-size:10px;color:#5eead4;font-weight:800;letter-spacing:.2em;pointer-events:none}
.rx-mid{display:grid;grid-template-columns:1.25fr 1fr;gap:12px}
.rx-now{padding:16px 20px;display:flex;gap:16px;align-items:center;min-width:0}
.rx-logo{width:84px;height:84px;flex:none;border-radius:20px;display:grid;place-items:center;font-weight:900;font-size:21px;letter-spacing:-.01em;color:#fff;background:linear-gradient(145deg,rgba(94,234,212,.2),rgba(129,140,248,.18));border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 30px rgba(0,0,0,.3);text-align:center;line-height:1.05;padding:4px}
.rx-tr{min-width:0;flex:1}.rx-k{font-size:10px;letter-spacing:.16em;color:#5eead4;font-weight:800}.rx-t{font-size:clamp(19px,2.6vw,26px);font-weight:700;margin:3px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rx-a{color:var(--tx3);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rx-eq{display:flex;gap:3px;align-items:flex-end;height:36px;flex:none}.rx-eq i{width:5px;height:6px;border-radius:3px;background:linear-gradient(#5eead4,#818cf8);opacity:.5}
.rx-eq.on i{opacity:1;animation:rxeq .9s ease-in-out infinite alternate}.rx-eq.on i:nth-child(2n){animation-delay:-.4s}.rx-eq.on i:nth-child(3n){animation-delay:-.65s}
@keyframes rxeq{from{height:6px}to{height:36px}}
.rx-ctl{padding:14px 18px;display:flex;gap:16px;align-items:center;min-width:0}
.rx-knob{width:92px;height:92px;flex:none;border-radius:50%;display:grid;place-items:center;color:var(--tx3);background:radial-gradient(circle at 35% 30%,#334155,#0b1220 70%);border:2px solid rgba(var(--wh),.15);box-shadow:inset 0 2px 6px rgba(255,255,255,.12),0 8px 20px rgba(0,0,0,.35);cursor:pointer;transition:.25s}
.rx-knob.on{color:#5eead4;border-color:rgba(94,234,212,.6);box-shadow:0 0 0 6px rgba(94,234,212,.08),0 0 30px rgba(94,234,212,.35),inset 0 2px 6px rgba(255,255,255,.12)}.rx-knob.on svg{filter:drop-shadow(0 0 6px #5eead4)}.rx-knob:disabled{opacity:.4}
.rx-vol{flex:1;min-width:0}.rx-vh2{display:flex;justify-content:space-between;align-items:baseline;font-size:10px;letter-spacing:.14em;color:var(--tx3);font-weight:700}.rx-vh2 b{color:var(--tx);font-size:16px;letter-spacing:0}
input.rx-bar[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:14px;border-radius:99px;margin:12px 0 6px;background:linear-gradient(90deg,#22c55e,#a3e635 35%,#facc15 60%,#f97316 80%,#ef4444);outline:none;cursor:pointer}
input.rx-bar[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.15),0 4px 10px rgba(0,0,0,.5)}
input.rx-bar[type=range]::-moz-range-thumb{width:24px;height:24px;border:0;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.15),0 4px 10px rgba(0,0,0,.5)}input.rx-bar[type=range]:disabled{opacity:.35}
.rx-vr{display:flex;justify-content:space-between;font-size:11px;color:var(--tx3)}
.rx-qv{display:flex;gap:6px;margin-top:10px}.rx-qv button{flex:1;min-width:0;font:inherit;font-size:13px;color:var(--tx2);padding:8px 0;border-radius:12px;border:1px solid var(--line);background:rgba(var(--wh),.05);cursor:pointer}.rx-qv button:active{background:rgba(94,234,212,.15)}.rx-qv button:disabled{opacity:.4}
.rx-pls{display:flex;gap:8px;flex-wrap:wrap}
.rxp{display:flex;align-items:center;gap:8px;font:inherit;font-size:14px;font-weight:600;color:var(--tx);padding:10px 14px;border-radius:14px;border:1px solid var(--line);background:rgba(var(--wh),.05);cursor:pointer;transition:.2s}
.rxp i{width:8px;height:8px;border-radius:50%;background:#64748b}.rxp small{font-weight:500;color:var(--tx3);font-size:12px}
.rxp.pl i{background:#a78bfa;box-shadow:0 0 8px #a78bfa}
.rxp.on{border-color:rgba(94,234,212,.6);background:rgba(94,234,212,.12);box-shadow:0 0 18px rgba(94,234,212,.2)}.rxp.on i{background:#5eead4;box-shadow:0 0 8px #5eead4}
.rxp.off{opacity:.42;cursor:default}
.rx-st{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.rxs{container-type:inline-size;display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;border-radius:18px;font:inherit;color:var(--tx);cursor:pointer;text-align:center;min-width:0;transition:transform .2s,border-color .2s,box-shadow .2s}
.rxs:active{transform:scale(.97)}
.rxb{width:100%;height:58px;border-radius:12px;display:grid;place-items:center;font-weight:900;font-size:18px;letter-spacing:-.01em;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.35);overflow:hidden;padding:0 4px}
.rxb.lg{font-size:13px;font-size:min(16px,calc((100cqw - 32px) / (var(--n) * .72)));letter-spacing:0;white-space:nowrap}.rx-logo.lg{font-size:12px}.rxb.sm{width:52px;height:40px;font-size:12px;flex:none;border-radius:10px}
.rxn{font-size:12px;font-weight:700;letter-spacing:.05em;color:var(--tx2);text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.rxs.on{border-color:rgba(94,234,212,.7);box-shadow:0 0 0 1px rgba(94,234,212,.4),0 0 26px rgba(94,234,212,.25)}.rxs.on .rxn{color:#5eead4}
.rxadd .rxb{background:rgba(var(--wh),.04);border:1.5px dashed rgba(var(--wh),.22);color:var(--tx3);text-shadow:none}
.rxf{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}
.rxf input{height:46px;border-radius:15px;border:1px solid var(--line);background:rgba(var(--wh),.06);color:var(--tx);font:inherit;font-size:15px;padding:0 14px;outline:none}
.rxf input:focus{border-color:rgba(94,234,212,.6);background:rgba(var(--wh),.1)}.rxf input::placeholder{color:var(--tx3)}
.rxfb{display:flex;gap:8px;justify-content:flex-end}
.rxe{display:flex;align-items:center;gap:12px;padding:8px 6px;border-bottom:1px solid var(--line)}.rxe.on{background:rgba(94,234,212,.08);border-radius:12px}
.rxe .t{font-weight:650;font-size:15px}.rxe .s{font-size:12px;color:var(--tx3);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rxe .grow{min-width:0;flex:1}
.rxe .mpb.arm{background:rgba(248,113,113,.2);color:#fca5a5;border-color:rgba(248,113,113,.4)}
.rx-tabs{display:inline-flex;gap:4px;padding:4px;margin:-4px 0 14px;border-radius:15px;background:rgba(var(--wh),.05);border:1px solid var(--line)}
.rx-tabs button{display:flex;align-items:center;gap:7px;font:inherit;font-size:14px;font-weight:650;color:var(--tx3);padding:8px 16px;border-radius:11px;background:none;border:0;cursor:pointer}
.rx-tabs button.on{color:#5eead4;background:rgba(94,234,212,.14);box-shadow:inset 0 0 0 1px rgba(94,234,212,.4)}
.rx-hbar{display:flex;align-items:center;gap:16px;padding:12px 16px;min-width:0}
.rx-tp{display:flex;gap:8px;flex:none}.rx-tp .mpb{width:46px;height:46px;border-radius:15px}.rx-tp .mpb:disabled{opacity:.35}
.rx-hv{flex:0 1 260px}.rx-hv input.rx-bar[type=range]{margin:10px 0 0}
.rxc{position:relative;display:grid;place-items:center;width:100%;height:118px;border-radius:14px;overflow:hidden;color:#fff;background:rgba(var(--wh),.06)}
.rxc i{font-style:normal;font-size:46px;line-height:1;filter:drop-shadow(0 3px 8px rgba(0,0,0,.3))}
.rxc b{position:absolute;left:10px;right:10px;bottom:8px;font-size:15px;font-weight:900;text-align:left;text-shadow:0 1px 4px rgba(0,0,0,.5);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rxc.sm{width:56px;height:56px;flex:none;border-radius:12px}.rxc.sm i{font-size:26px}.rxc.xs{width:52px;height:40px;flex:none;border-radius:10px}.rxc.xs i{font-size:20px}
.rx-hs{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}
.rxh{display:flex;flex-direction:column;align-items:stretch;gap:7px;padding:12px;border-radius:20px;font:inherit;color:var(--tx);cursor:pointer;text-align:left;min-width:0;transition:transform .2s,border-color .2s,box-shadow .2s}
.rxh:active{transform:scale(.97)}.rxh .rxn{text-transform:none;letter-spacing:0;font-size:14px;color:var(--tx)}.rxg{font-size:12px;color:var(--tx3);margin-top:-4px}
.rxh.on{border-color:rgba(94,234,212,.7);box-shadow:0 0 0 1px rgba(94,234,212,.4),0 0 26px rgba(94,234,212,.25)}.rxh.on .rxn{color:#5eead4}
.rxc.dzc img{width:100%;height:100%;object-fit:cover;display:block}
.rxh.rxadd .rxc{background:rgba(var(--wh),.04);border:1.5px dashed rgba(var(--wh),.22);color:var(--tx3)}.rxh.rxadd .rxn{color:var(--tx3)}
.hs-top{display:flex;gap:8px;margin:4px 0 14px}.hs-top .vbt{flex:1;justify-content:center;height:52px;font-size:16px}
.hs-list{display:flex;flex-direction:column;gap:2px}
.hsr{display:flex;align-items:center;gap:12px;width:100%;padding:8px 6px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--tx);font:inherit;text-align:left;cursor:pointer;border-radius:10px}
.hsr:active{background:rgba(var(--wh),.06)}.hsr.on{background:rgba(94,234,212,.08)}.hsr.on b{color:#5eead4}
.hsr img{width:52px;height:52px;flex:none;border-radius:10px;object-fit:cover;background:rgba(var(--wh),.06)}.hsr .rxc.xs{width:52px;height:52px}
.hsr .grow{min-width:0;flex:1;display:flex;flex-direction:column}.hsr b{font-weight:650;font-size:14px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hsr small{font-size:12px;color:var(--tx3);margin-top:2px}.hsr>svg{flex:none;color:var(--tx3)}
.hs-more{width:100%;justify-content:center;margin-top:10px}
.rx-tabs.rx-cats{flex-wrap:wrap;gap:6px;margin:0 0 12px}.rx-tabs.rx-cats button{flex:0 0 auto;padding:6px 12px;font-size:13px}
@media(max-width:900px){.rx-hbar{flex-wrap:wrap}.rx-hbar .rx-tr{flex:1 1 140px}.rx-hv{flex:1 1 100%}.rx-hs{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}}
@media(max-width:640px){.rx-hs{grid-template-columns:repeat(2,minmax(0,1fr))}.rxc{height:96px}.rxc i{font-size:38px}.rxc b{font-size:13px}.rx-tabs{display:flex}.rx-tabs button{flex:1;justify-content:center}}
@media(max-width:900px){.rx-mid{grid-template-columns:1fr}.rx-st{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}}
@media(max-width:640px){.rx-dial{padding:10px}.rx-scale{height:84px}.rx-nums span:nth-child(2n){visibility:hidden}.rxm{font-size:9px;letter-spacing:0;max-width:62px}
  .rx-now{padding:12px 14px;gap:12px}.rx-logo{width:64px;height:64px;font-size:16px;border-radius:16px}.rx-ctl{padding:12px 14px;gap:12px}.rx-knob{width:70px;height:70px}
  .rx-qv{gap:4px}.rx-qv button{font-size:12px}.rxp{padding:8px 11px;font-size:13px}.rxb{height:48px;font-size:15px}.rxs{padding:9px;gap:6px}.rxn{font-size:10.5px}}
@media(prefers-reduced-motion:reduce){.rx-eq.on i{animation:none;height:24px}.rx-needle{transition:none}}
.chu{display:flex;gap:8px;margin-bottom:14px;overflow-x:auto;scrollbar-width:none}
.chu button{position:relative;flex:1 0 auto;min-width:92px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 12px;border-radius:16px;background:rgba(var(--wh),.05);border:1px solid var(--line);color:var(--tx2)}
.chu button b{font-size:14.5px;color:var(--tx)}.chu button span{font-size:12.5px}
.chu button.on{background:rgba(var(--wh),.13);border-color:rgba(var(--wh),.26);color:var(--tx)}
.chu button i{position:absolute;top:6px;right:8px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;font-size:11px;font-style:normal;line-height:18px;background:rgba(var(--wh),.16);color:var(--tx)}
.chu button i.w{background:#fbbf24;color:#1f1300}
.chr{display:flex;align-items:center;gap:10px;padding:9px 10px 9px 12px;border-radius:16px;background:rgba(var(--wh),.045);margin-bottom:6px;min-height:52px}
.chr .ico{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;flex:none;background:rgba(var(--wh),.07);color:var(--tx2)}
.chr .tx{flex:1;min-width:0}.chr .t{font-size:14.5px;overflow-wrap:anywhere}.chr .s{font-size:12px;color:var(--tx3);margin-top:1px}
.chr.late .s{color:#fb7185}.chr.wait{background:rgba(251,191,36,.09)}.chr.wait .s{color:#fcd34d}
.chr.dn .t{color:var(--tx3);text-decoration:line-through}.chr.off{opacity:.55}
.chp{flex:none;font-size:12.5px;color:#fcd34d;font-variant-numeric:tabular-nums}
.chb{flex:none;display:inline-flex;align-items:center;gap:5px;min-height:38px;padding:0 12px;border-radius:12px;font-size:13px;background:rgba(var(--wh),.08);border:1px solid var(--line);color:var(--tx)}
.chb.go{background:rgba(52,211,153,.14);border-color:rgba(52,211,153,.35);color:#6ee7b7}
.chb.ok{background:rgba(52,211,153,.22);border-color:rgba(52,211,153,.5);color:#a7f3d0}
.chb.no{padding:0 10px;color:#fda4af}.chb:disabled{opacity:.5}
.chd{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(52,211,153,.2);color:#6ee7b7}
.chbar{margin:0 0 10px}
.chpen{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}
.chpen button{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 10px;border-radius:14px;background:rgba(251,113,133,.08);border:1px solid rgba(251,113,133,.22);color:var(--tx);text-align:left;font-size:13px}
.chpen button b{flex:none;color:#fb7185;font-size:14px}.chpen button.arm{background:rgba(251,113,133,.28);border-color:#fb7185}
.chpts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.chpts button{min-width:46px;min-height:40px;border-radius:12px;background:rgba(var(--wh),.06);border:1px solid var(--line);color:var(--tx);font-size:14px}
.chpts span{flex:1;text-align:center;font-size:15px;color:#fcd34d;min-width:60px}
.ambm{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 18px;border-radius:22px;background:rgba(255,255,255,.05);max-width:min(92vw,860px)}
.ambmh{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--tx2);letter-spacing:.02em}
.ambmg{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px}
.ambmc{display:flex;align-items:center;gap:10px;text-align:left;color:var(--tx2)}.ambmc b{display:block;font-size:clamp(14px,1.9vw,17px);color:var(--tx);font-weight:500}.ambmc span{font-size:clamp(13px,1.7vw,15px)}
.ambmc.on .ico,.ambmc.on>svg{color:#7dd3fc}
.rwdg{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
.rwd{display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:16px;background:rgba(var(--wh),.045);border:1px solid transparent}
.rwd.ok{border-color:rgba(251,191,36,.35);background:rgba(251,191,36,.07)}.rwd.wait{border-color:rgba(251,191,36,.6);background:rgba(251,191,36,.12)}
.rwdt{display:flex;align-items:center;gap:9px;min-width:0}.rwdt .ico{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;flex:none;background:rgba(var(--wh),.07);color:#fcd34d}
.rwdt .tx{min-width:0}.rwdt .t{font-size:13.5px;line-height:1.25;overflow-wrap:anywhere}.rwdt .s{font-size:12px;color:var(--tx3)}.rwd.wait .s{color:#fcd34d}
.rwdb{height:5px;border-radius:3px;background:rgba(var(--wh),.08);overflow:hidden}.rwdb i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#f59e0b,#fcd34d)}
.rwd .chb{justify-content:center;width:100%}.rwd .chb.arm{background:rgba(251,191,36,.3);border-color:#fbbf24;color:#fde68a}
.rwda{display:flex;gap:6px;min-width:0}.rwda .chb{width:auto;min-width:0}.rwda .chb.ok{flex:1}.rwdn{font-size:12.5px;color:var(--tx3);text-align:center;min-height:38px;display:grid;place-items:center}

/* pz52: NINA-Warnungen, Filter, Family Link */
.nina{border-radius:18px;padding:14px 16px;margin-bottom:10px;border:1px solid var(--line);background:rgba(var(--wh),.05)}.nina.warn{border-color:rgba(251,191,36,.45);background:rgba(251,191,36,.08)}.nina.bad{border-color:rgba(251,113,133,.5);background:rgba(251,113,133,.1)}
.ninah{display:flex;align-items:center;gap:10px;margin-bottom:10px;font-size:15px}.nina.warn .ninah svg{color:#fbbf24}.nina.bad .ninah svg{color:#fb7185}.ninar{margin:10px 0 0;font-size:12.5px;line-height:1.5;color:var(--tx2)}
.ninal{display:inline-flex;align-items:center;gap:4px;margin-top:10px;font-size:13px;font-weight:600;color:var(--acc);text-decoration:none}
.fltb{height:5px;border-radius:99px;background:rgba(var(--wh),.1);margin-top:6px;overflow:hidden;max-width:220px}.fltb u{display:block;height:100%;border-radius:99px}.vst .fltb{max-width:none;margin-top:8px}
.fld{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.fld div{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 0;border-radius:12px;background:rgba(var(--wh),.05);font-size:12.5px}.fld b{font-size:11px;color:var(--tx3);font-weight:600}.fld .td{background:rgba(94,234,212,.12);outline:1px solid rgba(94,234,212,.4)}.fld .td b{color:var(--acc)}
/* pz53: Handy-Kopf – eine Hinweiszeile, Liste aller Hinweise, Szenen unter der Begrüßung */
.ban.info{background:rgba(56,189,248,.12);border-color:rgba(56,189,248,.4);color:#bae6fd}.ban.ok{background:rgba(52,211,153,.12);border-color:rgba(52,211,153,.4);color:#a7f3d0}
.app.light .ban.info{color:#075985;background:rgba(56,189,248,.16)}.app.light .ban.ok{color:#065f46;background:rgba(52,211,153,.18)}
.ban .bnm{flex:none;min-width:52px;padding:0 12px;font-weight:700;font-size:14px;color:inherit;border-left:1px solid rgba(var(--wh),.12)}
.hr1 .bmain{padding:9px 12px;gap:10px}.hr1 .bni{width:34px;height:34px;border-radius:11px}.hr1 .bnt b{font-size:14px}.hr1 .bnt b,.hr1 .bnt small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.alerts.hlist{flex-direction:column;flex-wrap:nowrap;overflow:visible;margin:0;padding:0}.alerts.hlist .al{width:100%;flex:none}
.hqa .qa{margin-bottom:0}@media (min-width:861px){.bento>.hqa{grid-row:2}}
/* pz53: Hinweise im Heizungsfenster */
.hns{display:flex;flex-direction:column;gap:2px;margin:12px 0 4px;padding:6px 12px;border-radius:16px;background:rgba(var(--wh),.04);border:1px solid var(--line)}
.hn{display:grid;grid-template-columns:18px minmax(0,1fr);gap:10px;align-items:start;padding:7px 0;font-size:13px;line-height:1.4;color:var(--tx2);border-bottom:1px solid var(--line)}.hn:last-of-type{border-bottom:0}.hn svg{margin-top:1px}
.hn.k0 svg{color:#fb7185}.hn.k0 span{color:var(--tx)}.hn.k1 svg{color:#fbbf24}.hn.k2 svg{color:#38bdf8}.hn.k3 svg{color:var(--tx3)}.hn.k4{color:var(--tx3);font-size:12.5px}.hn.k4 svg{color:var(--tx3)}
.hnm{display:inline-flex;align-items:center;gap:4px;align-self:flex-start;padding:8px 0 4px;font-size:12.5px;font-weight:600;color:var(--acc)}
`;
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
class HomeAurora extends HTMLElement {
  constructor() {
    super();
    this._v = 'home'; this._sheet = null; this._hist = {}; this._fc = null; this._need = new Set();
    this._enter = true; this._counted = false; this._sig = ''; this._fx = { kind: '', p: [] };
    this._cal = null; this._calOff = new Set(); this._wxMode = 'fc'; this._pw = null; this._sys = null; this._amb = false; this._rweb = false; this._lastAct = Date.now(); this._lastRender = 0;
    this.attachShadow({ mode: 'open' });
  }

  /* ───────────── Lebenszyklus ───────────── */
  setConfig(cfg) {
    const c = cfg || {};
    this._c = Object.assign({}, DEFAULTS, c, { outdoor: { ...DEFAULTS.outdoor, ...(c.outdoor || {}) }, stats: { ...DEFAULTS.stats, ...(c.stats || {}) }, extras: { ...DEFAULTS.extras, ...(c.extras || {}) }, bath: { ...DEFAULTS.bath, ...(c.bath || {}) }, station: { ...DEFAULTS.station, ...(c.station || {}) }, alerts: { ...DEFAULTS.alerts, ...(c.alerts || {}) }, plant: { ...DEFAULTS.plant, ...(c.plant || {}) }, printer: { ...DEFAULTS.printer, ...(c.printer || {}) }, power: { ...DEFAULTS.power, ...(c.power || {}) }, wasteNames: { ...DEFAULTS.wasteNames, ...(c.wasteNames || {}) }, shopping: { ...DEFAULTS.shopping, ...(c.shopping || {}) } });
    this._c.rooms = (this._c.rooms || []).map(r => ({ ...r })); // eigene Kopie: die Heizungserkennung ergänzt Räume
    try { this._themePref = localStorage.getItem('home-aurora-theme'); this._ambPref = localStorage.getItem('home-aurora-amb'); this._nightPref = localStorage.getItem('home-aurora-ambnight'); this._fuPref = localStorage.getItem('home-aurora-fully'); this._pzvPref = localStorage.getItem('home-aurora-pzview'); this._pzsPref = localStorage.getItem('home-aurora-pzshow'); this._shsPref = localStorage.getItem('home-aurora-shopshow'); this._chsPref = localStorage.getItem('home-aurora-choshow'); this._xmPref = localStorage.getItem('home-aurora-xmas'); } catch (e) { /* kein Speicher */ }
    const w = new Set();
    const walk = o => { if (typeof o === 'string') { if (/^[a-z_]+\.[a-z0-9_]+$/.test(o)) w.add(o); } else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
    walk(this._c);
    this._pid = this._c.printer.prefix.replace(/^sensor\./, '');
    this._watch = [...w];
    this._build();
  }
  set hass(h) { this._h = h; if (this._built) this._tick(); }
  get hass() { return this._h; }
  getCardSize() { return 12; }
  static getStubConfig() { return {}; }
  static getConfigElement() { return document.createElement('home-aurora-wide-editor'); }
  connectedCallback() {
    this._clk = setInterval(() => this._clockTick(), 1000); this._fxStart();
    this._actFn = () => { this._lastAct = Date.now(); };
    ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(t => window.addEventListener(t, this._actFn, { passive: true }));
  }
  disconnectedCallback() {
    clearInterval(this._clk); clearTimeout(this._camT); this._camBound = false; this._fxStop();
    ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(t => window.removeEventListener(t, this._actFn));
    this._ambOff(); this._rdr?.destroy(); this._rdr = null;
  }

  _build() {
    this.shadowRoot.innerHTML = `<style>${CSS}${CSS2}${CSS3}${CSS4}${CSSX}</style>
      <div class="app" data-tod="night">
        <div class="bg"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="blob b4"></div><canvas class="fx"></canvas><div class="grain"></div><div class="xk"></div><div class="xg"></div></div>
        <div class="shell"><nav></nav><main></main></div>
        <div class="ov"><div class="sheet"></div></div><div class="amb"></div><div class="toast"></div>
      </div>`;
    const r = this.shadowRoot;
    this._app = r.querySelector('.app'); this._nav = r.querySelector('nav'); this._main = r.querySelector('main');
    this._ov = r.querySelector('.ov'); this._sh = r.querySelector('.sheet'); this._cv = r.querySelector('canvas.fx'); this._tst = r.querySelector('.toast'); this._amb_el = r.querySelector('.amb');
    this._amb_el.addEventListener('pointerdown', ev => { this._swallow = Date.now() + 800; ev.preventDefault(); this._ambOff(true); });
    this._applyTheme();
    this._built = true;
    this._events(r);
    if (this._h) { this._sig = ''; this._tick(); }
    if (this.isConnected) this._fxStart();
  }

  _tick() {
    const h = this._h; let sig = this._isLight() + '|';
    for (const e of this._watch) sig += (h.states[e]?.last_updated || '-') + '|';
    for (const k of this._xIds()) sig += (h.states[k]?.last_updated || '-');
    const va = h.states[this._c.stats.vent]?.attributes?.raeume; if (va) for (const r of va) if (r.entity_id) sig += (h.states[r.entity_id]?.last_updated || '-');
    if (sig === this._sig) return;
    if (this._rweb && this._v === 'weather' && Date.now() - this._lastRender < 3e5) return;
    this._sig = sig;
    if (this._busy) { this._dirty = true; return; }
    const gap = Date.now() - this._lastRender;
    if (gap < 1200) { if (!this._rt) this._rt = setTimeout(() => { this._rt = 0; if (!this._busy) this._render(); else this._dirty = true; }, 1200 - gap); return; }
    cancelAnimationFrame(this._raf);
    this._raf = requestAnimationFrame(() => this._render());
  }

  /* Weitere Entitäten, deren Änderung neu zeichnet (Lichter, Timer, Batterien, Kontakte, Drucker, Putzplan, Thermostat-Pläne).
     Die Suche über alle Entitäten kostet bei ~2.500 Entitäten spürbar Zeit pro HA-Update, darum wird die Liste
     gemerkt und nur jede Minute (oder wenn eine gemerkte Entität verschwindet) neu aufgebaut. */
  _xIds() {
    const h = this._h, now = Date.now();
    if (this._xw && now - this._xwT < 6e4 && this._xw.every(k => k in h.states)) return this._xw;
    const l = [], dhs = [];
    for (const k in h.states) if (k.startsWith('sensor.') && h.states[k].attributes?.thermostat_setpoints) dhs.push(h.states[k]);
    l.push(...this._heatScan(dhs));
    this._loadPlans();
    for (const k in h.states) if (k.startsWith('light.') || (k.startsWith('sensor.') && k.includes('timer')) || this._isBat(k) || this._isContact(k) || k.includes(this._pid) || h.states[k].attributes?.putzplan_task || (k.startsWith('text.') && k.includes('_schedule_')) || (k.startsWith('sensor.') && k.includes('_choreops_')) || k.includes('.lichtsteuerung_') || k === 'input_select.hausmodus' || this._ninaHead(k) || (k.startsWith('sensor.') && /_(entfernung|bewegung)_von_/.test(k))) l.push(k);
    this._xw = l; this._xwT = now;
    return l;
  }

  /* ───────────── Daten-Helfer ───────────── */
  _s(e) { return this._h.states[e]; }
  _val(e) { const s = e && this._h.states[e]; return s ? s.state : undefined; }
  _num(e) { const v = parseFloat(this._val(e)); return isNaN(v) ? null : v; }
  _attr(e, a) { return this._h.states[e]?.attributes?.[a]; }
  _name(e) { const n = this._attr(e, 'friendly_name'); return n ? (String(n).replace(/^[A-Z0-9]{2,6}_[A-Z0-9]{10,}\s+(?=\S)/, '') || n) : e; }
  _unit(e) { return this._attr(e, 'unit_of_measurement') || ''; }
  _lights() { return this._memo('lights', () => Object.keys(this._h.states).filter(k => k.startsWith('light.') && this._h.states[k].state !== 'unavailable').sort((a, b) => this._name(a).localeCompare(this._name(b), 'de'))); }
  _lightsOn() { return this._lights().filter(e => this._val(e) === 'on'); }
  _glow(on) {
    const cs = on.map(e => this._attr(e, 'rgb_color')).filter(Boolean);
    if (!cs.length) return '251,191,36';
    return [0, 1, 2].map(i => Math.round(cs.reduce((a, c) => a + c[i], 0) / cs.length)).join(',');
  }
  /* Heizungssteuerung eines Raums – für jede Heizung gleich, egal welche Integration dahintersteckt:
     • „Dynamische Heizungssteuerung“ (dynamic_heating, Schlüssel heat): regelt mehrere Thermostate, Ziel und Status kommen vom Sensor.
     • Blueprint „Advanced Heating Control“: Automatik = Automation an, Ziel steht direkt am Thermostat.
     • sonst nur das Thermostat (Manuell/Aus).
     Ergebnis: auto (Automatik aktiv), mode (heat/off), act (heating/idle), target, label, trv (alle Thermostate),
     kind ('dh' | 'ahc' | null) und sw (Schalter bzw. Automation der Automatik). */
  _dh(r) {
    if (!r.climate) return null;
    const trv = [r.climate, ...(r.climate_more || [])].map(e => this._s(e)).filter(Boolean);
    const heating = trv.some(s => { const x = s.attributes; return x.hvac_action === 'heating' || (x.hvac_action == null && s.state !== 'off' && x.temperature != null && x.current_temperature != null && x.temperature > x.current_temperature + 0.2); });
    const mode = trv.length && trv.every(s => s.state === 'off') ? 'off' : 'heat', act = heating ? 'heating' : 'idle', t0 = trv[0]?.attributes.temperature;
    if (r.heat) {
      const st = this._s(r.heat.status), a = st?.attributes || {}, auto = this._val(r.heat.switch) === 'on' && a.enabled !== false;
      // neuere Integration: Betriebsart-Auswahl + eigenes Raum-Thermostat (Ziel und „heizt gerade“ kommen von dort)
      const X = r.heat.status ? this._dhX(r.heat.status) : null, sel = X ? this._val(X.mode) : null;
      if (X && okv(sel)) {
        const rx = (X.cl && this._s(X.cl)?.attributes) || {}, aut = auto && sel === 'Automatik', off = auto ? sel === 'Aus' : mode === 'off';
        const act2 = rx.hvac_action ? (rx.hvac_action === 'heating' ? 'heating' : 'idle') : act;
        return { kind: 'dh', x: X, sel, on: auto, sw: r.heat.switch, st, a, auto: aut, trv, mode: off ? 'off' : 'heat', act: off ? 'idle' : act2, target: rx.temperature ?? a.current_setpoint ?? a.target_temperature ?? t0, label: st && okv(st.state) ? st.state : '' };
      }
      const target = auto ? (a.current_setpoint ?? a.target_temperature ?? t0) : t0;
      return { kind: 'dh', sw: r.heat.switch, st, a, auto, trv, mode, act, target, label: st && okv(st.state) ? st.state : '' };
    }
    const p = this._plans?.map[r.id], auto = !!p && this._val(p.auto) === 'on';
    let label = '';
    if (auto) { const P = this._plan(r); if (P?.mode) label = 'Plan ' + P.mode; }
    return { kind: p ? 'ahc' : null, sw: p?.auto || null, st: null, a: {}, auto, trv, mode, act, target: t0, label };
  }
  _room(r) {
    let cl = r.climate ? this._s(r.climate) : null;
    const dh = cl ? this._dh(r) : null;
    if (dh) cl = { ...cl, state: dh.mode, attributes: { ...cl.attributes, temperature: dh.target, current_temperature: (r.temp && this._num(r.temp)) ?? cl.attributes.current_temperature, hvac_action: dh.act } };
    const lights = (r.lights || []).filter(e => this._s(e) && this._val(e) !== 'unavailable');
    const on = lights.filter(e => this._val(e) === 'on');
    const win = (r.window || []).filter(e => this._s(e));
    return {
      temp: r.temp ? this._num(r.temp) : null, hum: r.hum ? this._num(r.hum) : null, cl, lights, on, win,
      open: win.some(e => this._val(e) === 'on'), stale: r.temp ? this._stale(r.temp) : null, target: cl?.attributes?.temperature, act: cl?.attributes?.hvac_action, mode: cl?.state, glow: this._glow(on), dh,
    };
  }
  _openRooms() { return this._c.rooms.filter(r => this._room(r).open).map(r => r.name); }
  _openSince() { let t = null; for (const r of this._c.rooms) for (const e of (r.window || [])) { const s = this._s(e); if (s && s.state === 'on') { const x = new Date(s.last_changed).getTime(); if (!isNaN(x) && (t == null || x < t)) t = x; } } return t; }
  _since(t) {
    if (t == null) return '';
    const m = Math.max(0, Math.round((Date.now() - t) / 6e4));
    if (m < 2) return 'gerade geöffnet';
    if (m < 60) return `seit ${m} Min.`;
    if (m < 1440) { const h = Math.floor(m / 60), r = m % 60; return `seit ${h} Std.${r >= 5 ? ' ' + r + ' Min.' : ''}`; }
    const d = Math.floor(m / 1440); return `seit ${d} ${d === 1 ? 'Tag' : 'Tagen'}`;
  }
  _winSub(open) { if (!open.length) return 'Alles zu'; const sn = this._since(this._openSince()); return (sn ? sn + ' · ' : '') + esc(open.join(', ')); }
  _devBat() {
    const out = [];
    for (const b of this._batteries().all) {
      const pf = this._h.entities?.[b.e]?.platform;
      if (pf !== 'mobile_app' && pf !== 'fully_kiosk') continue;
      const base = b.e.replace(/_battery(_level)?$/, ''), bin = 'binary_sensor.' + base.slice(base.indexOf('.') + 1);
      const st = this._val(base + '_battery_state');
      out.push({ ...b, n: String(b.n).replace(/\s*battery( level)?\s*$/i, '').trim(), charging: st === 'charging' || st === 'full' || this._val(bin + '_is_charging') === 'on' || this._val(bin + '_plugged_in') === 'on' });
    }
    return out;
  }
  _wxNow() {
    const c = this._c, w = this._s(c.weather);
    const o = c.outdoor;
    return {
      cond: w?.state || 'cloudy',
      temp: this._num(o.temp) ?? w?.attributes?.temperature ?? null,
      hum: this._num(o.hum) ?? w?.attributes?.humidity ?? null,
      wind: this._num(o.wind) ?? w?.attributes?.wind_speed ?? null, windU: (o.wind && this._unit(o.wind)) || w?.attributes?.wind_speed_unit || 'km/h',
      rain: this._num(o.rain), rainU: (o.rain && this._unit(o.rain)) || 'mm/h',
      press: w?.attributes?.pressure ?? null,
    };
  }
  _wxGlow(c) {
    return ({ sunny: 'rgba(251,191,36,.38)', 'clear-night': 'rgba(129,140,248,.38)', rainy: 'rgba(56,189,248,.32)', pouring: 'rgba(59,130,246,.38)', lightning: 'rgba(250,204,21,.28)', 'lightning-rainy': 'rgba(250,204,21,.28)', snowy: 'rgba(186,230,253,.3)', partlycloudy: 'rgba(125,211,252,.32)', fog: 'rgba(203,213,225,.25)' })[c] || 'rgba(148,163,184,.3)';
  }

  /* ───────────── Verlauf & Vorhersage ───────────── */
  _resample(raw, t0, t1, n) {
    if (!raw.length) return [];
    raw.sort((a, b) => a[0] - b[0]);
    const out = []; let j = 0, last = raw[0][1];
    for (let i = 0; i < n; i++) {
      const t = t0 + (t1 - t0) * i / (n - 1);
      while (j < raw.length && raw[j][0] <= t) { last = raw[j][1]; j++; }
      out.push([t, last]);
    }
    return out;
  }
  async _loadHist() {
    if (this._hl) return;
    const need = [...this._need].filter(e => !this._hist[e] || Date.now() - this._hist[e].t > 6e5);
    this._need.clear();
    if (!need.length) return;
    this._hl = true;
    const end = Date.now(), start = end - 24 * 3600e3;
    try {
      const res = await this._h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: need, minimal_response: true, no_attributes: true, significant_changes_only: false });
      for (const e of need) {
        const raw = (res[e] || []).map(x => [x.lu != null ? x.lu * 1000 : (x.last_updated ? new Date(x.last_updated).getTime() : start), parseFloat(x.s !== undefined ? x.s : x.state)]).filter(p => !isNaN(p[1]));
        this._hist[e] = { t: Date.now(), pts: this._resample(raw, start, end, 72) };
      }
    } catch (err) { for (const e of need) this._hist[e] = { t: Date.now(), pts: [] }; }
    this._hl = false;
    this._renderSoon();
  }
  async _loadFc() {
    if (this._fcb || (this._fc && Date.now() - this._fc.t < 9e5)) return;
    this._fcb = true;
    const w = this._c.weather;
    const get = async type => {
      try { const r = await this._h.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type }, target: { entity_id: w }, return_response: true }); return r?.response?.[w]?.forecast || []; } catch (e) { return []; }
    };
    const [daily, hourly] = await Promise.all([get('daily'), get('hourly')]);
    this._fc = { t: Date.now(), daily: daily.length ? daily : (this._attr(w, 'forecast') || []), hourly };
    this._fcb = false;
    this._renderSoon();
  }

  /* ───────────── Bausteine ───────────── */
  _ring(t) {
    if (t == null) return '';
    const f = clamp((t - 10) / 20, 0, 1), C = 2 * Math.PI * 26, col = tempCol(t);
    return `<svg class="ring" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="rgba(${WH},.09)" stroke-width="5"/><circle cx="32" cy="32" r="26" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(C * f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 32 32)" style="filter:drop-shadow(0 0 5px ${col})"/></svg>`;
  }
  _spark(e) {
    const d = this._hist[e];
    if (!d) { this._need.add(e); return '<div class="sk"></div>'; }
    if (d.pts.length < 2) return '';
    const vs = d.pts.map(p => p[1]), mn = Math.min(...vs), mx = Math.max(...vs), rg = Math.max(mx - mn, 1);
    const pts = d.pts.map((p, i) => [i / (d.pts.length - 1) * 200, 40 - (p[1] - mn) / rg * 32]);
    const path = smooth(pts), col = tempCol(vs[vs.length - 1]);
    return `<svg class="spark" viewBox="0 0 200 46" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${path}L200 46L0 46z" fill="url(#sg)"/><path d="${path}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>`;
  }
  _chart(series, opt = {}) {
    const H = opt.h || 200;
    series.forEach(s => { if (!this._hist[s.e]) this._need.add(s.e); });
    const data = series.map(s => ({ ...s, pts: this._hist[s.e]?.pts || [] }));
    if (data.some(s => !this._hist[s.e])) return `<div class="sk" style="height:${H}px"></div>`;
    const all = data.flatMap(s => s.pts.map(p => p[1]));
    // ohne Verlauf (Recorder schließt die Sensoren aus, frisch eingerichtet): wenigstens die aktuellen Werte zeigen
    if (!all.length) {
      const now = series.map(s => [s, this._num(s.e)]).filter(x => x[1] != null);
      return now.length ? `<div class="chips nowv">${now.map(([s, v]) => `<span class="chip"><i class="cdot" style="background:${s.color}"></i>${esc(s.name)} <b>${de(v, opt.dec ?? 1)}${opt.unit ?? '°'}</b></span>`).join('')}</div><div class="empty sm">Noch kein Verlauf aufgezeichnet</div>` : '<div class="empty sm">Noch kein Verlauf aufgezeichnet</div>';
    }
    let mn = Math.min(...all), mx = Math.max(...all);
    if (mx - mn < 2) { mn -= 1; mx += 1; }
    const pad = (mx - mn) * .1; mn -= pad; mx += pad;
    const first = data.find(s => s.pts.length) || data[0];
    const t0 = first.pts[0][0], t1 = first.pts[first.pts.length - 1][0];
    const X = t => (t - t0) / (t1 - t0) * 100, Y = v => (1 - (v - mn) / (mx - mn)) * 100;
    let svg = '', lab = '';
    for (let i = 0; i < 4; i++) { const v = mn + (mx - mn) * i / 3, y = Y(v); svg += `<line x1="0" x2="100" y1="${y}" y2="${y}" stroke="rgba(${WH},.07)" vector-effect="non-scaling-stroke"/>`; lab += `<span class="yl" style="top:${y}%">${de(v, opt.dec ?? 0)}</span>`; }
    const tk = new Date(t0); tk.setMinutes(0, 0, 0);
    for (let t = tk.getTime() + 3600e3; t < t1; t += 3600e3) { const hh = new Date(t).getHours(); if (hh % 6 === 0) { svg += `<line x1="${X(t)}" x2="${X(t)}" y1="0" y2="100" stroke="rgba(${WH},.045)" vector-effect="non-scaling-stroke"/>`; lab += `<span class="xl" style="left:${X(t)}%">${String(hh).padStart(2, '0')}:00</span>`; } }
    data.forEach(s => {
      if (s.pts.length < 2) return;
      const pts = s.pts.map(p => [X(p[0]), Y(p[1])]), last = pts[pts.length - 1];
      svg += `<path d="${smooth(pts)}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 4px ${s.color})"/>`;
      lab += `<span class="cd" style="left:${last[0]}%;top:${last[1]}%;background:${s.color};color:${s.color}"></span>`;
    });
    const leg = series.length > 1 ? `<div class="leg">${series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>` : '';
    return `<div class="chw" style="height:${H}px"><div class="plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${svg}</svg>${lab}</div></div>${leg}`;
  }
  _rings() {
    const c = this._c, L = this._lights(), on = this._lightsOn().length;
    const wr = c.rooms.filter(r => (r.window || []).some(e => this._s(e))), closed = wr.filter(r => !this._room(r).open).length;
    const cr = c.rooms.filter(r => r.climate && this._s(r.climate)), heat = cr.filter(r => this._room(r).act === 'heating').length;
    const temps = c.rooms.map(r => this._room(r).temp).filter(t => t != null), avg = temps.length ? temps.reduce((a, b) => a + b, 0) / temps.length : null;
    const R = [[72, on / Math.max(L.length, 1), '#fbbf24', 'Lichter an', `${on}/${L.length}`], [56, closed / Math.max(wr.length, 1), '#34d399', 'Fenster zu', `${closed}/${wr.length}`], [40, heat / Math.max(cr.length, 1), '#fb923c', 'Heizung aktiv', `${heat}/${cr.length}`]];
    const svg = R.map(r => `<circle cx="88" cy="88" r="${r[0]}" fill="none" stroke="rgba(${WH},.08)" stroke-width="9"/>${r[1] > 0 ? `<path d="${arc(88, 88, r[0], -90, -90 + Math.min(r[1], .9999) * 360)}" fill="none" stroke="${r[2]}" stroke-width="9" stroke-linecap="round" style="filter:drop-shadow(0 0 6px ${r[2]})"/>` : ''}`).join('');
    return `<div class="rings"><div style="position:relative"><svg class="rgsvg" viewBox="0 0 176 176">${svg}</svg>
      <div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><div class="big" style="font-size:26px">${de(avg)}<small class="u">°</small></div><div style="font-size:10.5px;color:var(--tx3);margin-top:2px">Ø innen</div></div></div></div>
      <div class="rl">${R.map(r => `<div style="color:${r[2]}"><i style="background:${r[2]}"></i><span style="color:var(--tx2)">${r[3]}</span><b>${r[4]}</b></div>`).join('')}</div></div>`;
  }
  _sunArc() {
    const s = this._s(this._c.sun);
    if (!s) return '';
    const a = s.attributes, up = s.state === 'above_horizon', now = Date.now();
    const nr = new Date(a.next_rising).getTime(), ns = new Date(a.next_setting).getTime();
    if (isNaN(nr) || isNaN(ns)) return '';
    let f = .5;
    if (up) { const st = nr - 864e5; f = clamp((now - st) / (ns - st), 0, 1); } else { const st = ns - 864e5; f = clamp((now - st) / (nr - st), 0, 1); }
    const ang = 180 + 180 * f, cx = 100, cy = 92, r = 80;
    const px = cx + r * Math.cos(ang * Math.PI / 180), py = cy + r * Math.sin(ang * Math.PI / 180);
    const col = up ? '#fbbf24' : '#a5b4fc';
    return `<svg class="sunarc" viewBox="0 0 200 104"><defs><linearGradient id="sa" x1="0" x2="1"><stop offset="0" stop-color="${col}" stop-opacity=".1"/><stop offset="1" stop-color="${col}"/></linearGradient></defs>
      <path d="${arc(cx, cy, r, 180, 360)}" fill="none" stroke="rgba(${WH},.1)" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>
      <path d="${arc(cx, cy, r, 180, Math.max(180.5, ang))}" fill="none" stroke="url(#sa)" stroke-width="4" stroke-linecap="round"/>
      <line x1="8" x2="192" y1="${cy}" y2="${cy}" stroke="rgba(${WH},.12)"/>
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="14" fill="${col}" opacity=".18"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="${col}" style="filter:drop-shadow(0 0 8px ${col})"/></svg>
      <div class="srow"><span>${ic('sun', 14)} Aufgang <b>${hhmm(nr)}</b></span><span>Untergang <b>${hhmm(ns)}</b> ${ic('moon', 14)}</span></div>`;
  }
  _lightTile(e) {
    const s = this._s(e); if (!s) return '';
    const on = s.state === 'on', at = s.attributes, lc = at.rgb_color ? at.rgb_color.join(',') : '251,191,36';
    const dim = (at.supported_color_modes || []).some(m => m !== 'onoff');
    const pct = at.brightness != null ? Math.round(at.brightness / 2.55) : null;
    return `<div class="lt ${on ? 'on' : ''}" style="--lc:${lc}" data-act="toggle" data-e="${e}" data-hold>
      <div class="bub">${ic('bulb', 22)}</div><div class="n">${esc(at.friendly_name || e)}</div><div class="s">${on ? (pct != null ? pct + ' %' : 'An') : 'Aus'}</div>
      ${on && dim ? `<input type="range" min="1" max="100" value="${pct ?? 100}" style="--v:${pct ?? 100}%" data-act="bright" data-e="${e}">` : ''}</div>`;
  }
  /* compact (Wandtablet-Startseite): eine Infozeile ohne Umbruch – zuerst Heizen/Soll, Luftfeuchte nur wenn auffällig, Lichter nur wenn welche an sind */
  _roomTile(r, big, i, compact) {
    const I = this._room(r);
    const flame = I.act === 'heating';
    const hl = this._humLevel(I);
    const stl = I.stale != null ? `<span class="stl" title="Sensor ohne Meldung">${ic('clock', 14)}${this._agoTxt(I.stale)}</span>` : '';
    const hum = I.hum != null && (!compact || hl || I.hum < 35) ? `<span class="${hl ? 'hw hw' + hl : ''}">${ic('drop', 14)}${de(I.hum, 0)}%</span>` : '';
    const lit = I.lights.length && (!compact || I.on.length) ? `<span class="${I.on.length ? 'on' : ''}">${ic('bulb', 14)}${I.on.length}/${I.lights.length}</span>` : '';
    const heat = flame ? `<span class="heat">${ic('flame', 14)}heizt</span>` : (I.target != null && I.mode !== 'off' ? `<span>${ic('thermo', 14)}${de(I.target)}°</span>` : '');
    return `<div class="c tap rm ${I.on.length ? 'lit' : ''} ${I.stale != null ? 'stale' : ''}" style="--glow:${I.glow};--i:${i}" data-act="room" data-room="${r.id}">
      <div class="rt"><span>${esc(r.name)}</span>${I.open ? `<span class="wbd" title="Fenster offen">${ic('window', 18)}</span>` : ''}</div>
      <div class="rmid"><div class="rw ${I.temp == null ? 'nr' : ''}">${this._ring(I.temp)}<span class="ri">${ic(r.icon, 22)}</span></div>
        <div class="rv big">${I.temp != null ? de(I.temp) + '<small class="u">°</small>' : I.on.length + '<small class="u">an</small>'}</div></div>
      ${big && r.temp ? this._spark(r.temp) : ''}
      <div class="rb">${compact ? stl + heat + hum + lit : stl + hum + lit + heat}</div>
      ${big && I.lights.length ? `<div><button class="qb ${I.on.length ? 'on' : ''}" data-act="room-lights" data-room="${r.id}">${ic('bulb', 14)}${I.on.length ? 'Alle aus' : 'Alle an'}</button></div>` : ''}
    </div>`;
  }
  _stat(i, icon, label, value, cls, sub, act, extra = '') {
    const num = typeof value === 'number';
    return `<div class="c st s3 ${act ? 'tap' : ''} ${cls}" style="--i:${i}" ${act ? `data-act="${act}" ${extra}` : ''}>
      <div class="top"><div class="ico">${ic(icon, 22)}</div></div>
      <div><div class="v big" ${num ? `data-count="${value}" data-d="0"` : 'style="font-size:30px;font-weight:300"'}>${num ? value : esc(value)}</div><div class="l">${label}</div><div class="sub">${sub || '&nbsp;'}</div></div></div>`;
  }
  _persons() {
    return this._c.persons.filter(e => this._s(e)).map(e => {
      const s = this._s(e), home = s.state === 'home', nm = s.attributes.friendly_name || e, pic = s.attributes.entity_picture;
      return `<div class="pc tap ${home ? '' : 'away'}" data-act="persons"><div class="av" ${pic ? `style="background-image:url('${esc(pic)}')"` : ''}>${pic ? '' : esc(nm[0] || '?')}</div><div>${esc(nm)}<small>${home ? 'Zuhause' : (s.state === 'not_home' ? 'Unterwegs' : esc(s.state))}</small></div></div>`;
    }).join('');
  }
  _greet() { const h = new Date().getHours(); return h < 5 ? 'Gute Nacht' : h < 11 ? 'Guten Morgen' : h < 17 ? 'Guten Tag' : h < 22 ? 'Guten Abend' : 'Gute Nacht'; }
  _clockStr() { const d = new Date(); return String(d.getHours()).padStart(2, '0') + '<span>:</span>' + String(d.getMinutes()).padStart(2, '0'); }

  /* ───────────── Ansicht: Zuhause ───────────── */
  _homeBits() {
    const c = this._c, L = this._lightsOn().length, open = this._openRooms(), V = this._num(c.stats.vent) || 0, vr = (this._val(c.stats.ventRoom) || '').trim(); const VD = this._ventData();
    const w = this._wxNow(), fc = this._fc?.daily || [];
    const sentence = `${L ? `<b class="w">${L} ${L === 1 ? 'Licht brennt' : 'Lichter brennen'}</b>` : 'Alle Lichter sind <b>aus</b>'}, ${open.length ? `<b class="r">${open.length === 1 ? 'ein Fenster' : open.length + ' Fenster'} offen</b> (${esc(open.join(', '))}${this._since(this._openSince()) ? ', ' + this._since(this._openSince()) : ''})` : 'alle Fenster sind <b>geschlossen</b>'}${V > 0 && vr && vr !== 'unknown' ? `. Im Raum <b>${esc(vr)}</b> sollte gelüftet werden.` : '.'}`;
    const mini = fc.slice(0, 5).map((d, i) => `<div>${i === 0 ? 'Heute' : new Date(d.datetime).toLocaleDateString('de-DE', { weekday: 'short' })}${wx(d.condition, 30)}<b>${de(d.temperature, 0)}°</b></div>`).join('');
    const ex = c.extras;
    const xr = [];
    if (this._s(ex.waste)) { const WL = this._waste(); xr.push(`<button class="xr" data-act="waste"><div class="ico">${ic('trash', 19)}</div><div><div class="t">Müllabfuhr</div><div class="s">${WL && WL.length ? WL.slice(0, 2).map(x => this._dayTxt(x) + ' ' + esc(x.name)).join(' · ') : esc(this._val(ex.waste))}</div></div></button>`); }
    if (this._s(ex.fuel)) xr.push(`<button class="xr" data-act="fuel"><div class="ico">${ic('fuel', 19)}</div><div><div class="t">Tanken · günstigster Preis</div><div class="s">${esc(this._val(ex.fuel))} ${esc(this._unit(ex.fuel))}${this._s(ex.fuelName) && okv(this._val(ex.fuelName)) ? ' · ' + esc(this._val(ex.fuelName)) : ''}</div></div></button>`);
    const tvR = this._tvRows(); if (tvR.length) xr.push(...tvR); else if (this._s(ex.kids)) xr.push(`<button class="xr" data-act="toggle" data-e="${ex.kids}"><div class="ico">${ic('shield', 19)}</div><div><div class="t">Kindersicherung TV</div><div class="s">${this._val(ex.kids) === 'on' ? 'Aktiv' : 'Aus'}</div></div><span class="sw ${this._val(ex.kids) === 'on' ? 'on' : ''}"></span></button>`);
    { const sr = this._shopRow(); if (sr) xr.splice(Math.min(xr.length, 1), 0, sr); }
    { const cr = this._choRow(); if (cr) xr.splice(Math.min(xr.length, 1), 0, cr); }
    xr.splice(Math.min(xr.length, 2), 0, ...this._cleanRows());
    xr.push(...this._kidRows(), ...this._flRows());
    { const mr = this._musicRow(); if (mr) xr.push(mr); }
    if (this._s(ex.winter)) xr.push(`<button class="xr" data-act="more" data-e="${ex.winter}"><div class="ico">${ic(this._val(ex.winter) === 'on' ? 'thermo' : 'sun', 19)}</div><div><div class="t">Heizmodus</div><div class="s">${this._val(ex.winter) === 'on' ? 'Wintermodus aktiv' : 'Sommerbetrieb'}</div></div></button>`);
    const sa = this._s(c.sun)?.attributes, sUp = this._val(c.sun) === 'above_horizon';
    const sunChip = sa ? `<span class="chip">${ic(sUp ? 'moon' : 'sun', 14)}<b>${hhmm(sUp ? sa.next_setting : sa.next_rising)}</b></span>` : '';
    const bathB = this._bathState();
    const bathState = bathB ? bathB.txt : '–';
    const bathBusy = !!bathB && !bathB.free;
    const bathSub = this._bathSub(bathBusy);
    return { c, L, open, V, vr, VD, w, fc, sentence, mini, ex, xr, sunChip, bathState, bathBusy, bathSub };
  }
  _vHome() {
    const { c, L, open, V, vr, VD, w, fc, sentence, mini, ex, xr, sunChip, bathState, bathBusy, bathSub } = this._homeBits();
    const AL = this._alerts();
    /* pz53: Kopf entschlackt – eine Hinweiszeile (wichtigster Hinweis ausgeschrieben, Rest als „+N“ → Liste), Szenen unter der Begrüßung */
    return `${this._hintRow(AL)}<div class="bento">
      <div class="c hero s8" style="--i:0">${WALL_UI ? '' : this._xmasMini('xtmh')}<div class="hl"><div><div class="hello">${this._greet()}</div><div class="clock big" id="clk">${this._clockStr()}</div>
        <div class="date">${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div><div class="sum">${sentence}</div>${this._xmasMsg()}</div>
        <div class="pp" style="margin-top:20px">${this._persons()}</div></div>${this._rings()}</div>
      <div class="s12 hqa">${this._quick()}</div>
      <div class="c wxh s4 tap" style="--i:1;--wglow:${this._wxGlow(w.cond)}" data-act="nav" data-v="weather">
        <div class="wtop"><div><div class="wtemp big" data-count="${w.temp ?? 0}" data-d="1">${de(w.temp)}<small class="u">°C</small></div><div class="wcond">${COND[w.cond] || w.cond}</div></div>${wx(w.cond, 88)}</div>
        <div><div class="chips"><span class="chip">${ic('drop', 14)}<b>${de(w.hum, 0)}</b>%</span><span class="chip">${ic('wind', 14)}<b>${de(w.wind, 0)}</b> ${esc(w.windU)}</span>${w.rain ? `<span class="chip">${ic('rain', 14)}<b>${de(w.rain)}</b> ${esc(w.rainU)}</span>` : ''}${sunChip}</div>${mini ? `<div class="mini">${mini}</div>` : ''}</div></div>
      ${this._stat(2, 'bulb', 'Lichter an', L, L ? 'hot' : '', L ? esc(this._lightsOn().slice(0, 2).map(e => this._name(e)).join(', ')) + (L > 2 ? ' …' : '') : 'Alles aus', 'lights')}
      ${this._stat(3, 'window', 'Fenster offen', open.length, open.length ? 'bad' : 'cool', this._winSub(open), 'doors')}
      ${(() => { const nv = VD.rooms.length ? VD.prio.length : V; return this._stat(4, 'wind', 'Räume zu lüften', nv, nv ? 'hot' : 'cool', nv ? (VD.prio.slice(0, 2).map(r => esc(r.name)).join(', ') + (VD.prio.length > 2 ? ' …' : '')) : (VD.paused.length ? VD.paused.length + ' später empfohlen' : 'Luft ist gut'), 'vent'); })()}
      ${this._stat(5, 'bath', 'Badezimmer', bathState, bathBusy ? 'bad' : 'cool', bathSub, 'nav', 'data-v="bath"')}
      <div class="s8 col">${this._pzCard(5, 5)}<div><div class="h">${ic('grid', 14)}Räume<span class="r">${this._c.rooms.length} Räume</span></div><div class="rg">${c.rooms.map((r, i) => this._roomTile(r, false, 6 + i)).join('')}</div></div>
        <div class="c" style="--i:10"><div class="h">${ic('thermo', 14)}Temperaturen<span class="r">letzte 24 Stunden</span></div>${this._chart(this._tempSeries(false), { h: 190, dec: 1 })}</div>
        <div class="c" style="--i:11"><div class="h">${ic('star', 14)}Alltag</div><div class="ex two">${xr.join('')}${this._plantRow()}${this._sysRow()}${this._ambRow()}${this._setRow()}</div></div></div>
      <div class="s4 col">${this._calCard(8)}${this._powerCard(9) || `<div class="c" style="--i:9"><div class="h">${ic('sun', 14)}Sonne</div>${this._sunArc()}</div>`}</div>
    </div>`;
  }

  /* ───────────── Ansicht: Räume ───────────── */
  _vRooms() {
    const c = this._c, L = this._lightsOn().length;
    return `<div class="vh"><div><h1>Räume</h1><p>${L ? L + ' Lichter an' : 'Alle Lichter aus'} · ${this._openRooms().length ? this._openRooms().length + ' Fenster offen' : 'alle Fenster zu'}</p></div><button class="qb ${L ? 'on' : ''}" data-act="lights">${ic('bulb', 14)}Alle Lichter</button></div>
      <div class="rg big">${c.rooms.map((r, i) => this._roomTile(r, true, i)).join('')}</div>
      ${this._batCard(21, 's12') ? `<div class="bento" style="margin-top:16px">${this._batCard(21, 's12')}</div>` : ''}`;
  }

  /* ───────────── Ansicht: Klima ───────────── */
  _dial(r, i) {
    const I = this._room(r), cl = I.cl; if (!cl) return '';
    const cur = cl.attributes.current_temperature ?? I.temp, tg = cl.attributes.temperature, heat = I.act === 'heating', off = I.mode === 'off', auto = !off && I.dh?.auto;
    const fc = clamp(((cur ?? 10) - 10) / 20, 0, 1), ft = clamp(((tg ?? 10) - 10) / 20, 0, 1), a1 = 135 + 270 * fc, at = 135 + 270 * ft;
    const col = cur != null ? tempCol(cur) : '#94a3b8';
    const tx = 100 + 84 * Math.cos(at * Math.PI / 180), ty = 100 + 84 * Math.sin(at * Math.PI / 180);
    return `<div class="c dial ${heat ? 'heat' : ''}" style="--i:${i}">
      <div class="dn">${ic(r.icon, 18)}<span>${esc(r.name)}</span><button class="pw ${off ? '' : 'on'}" data-act="hvac" data-e="${r.climate}">${ic('power', 17)}</button></div>
      <div class="dctr"><svg class="dsvg" viewBox="0 0 200 170"><path d="${arc(100, 100, 84, 135, 405)}" fill="none" stroke="rgba(${WH},.09)" stroke-width="12" stroke-linecap="round"/>
        ${cur != null ? `<path d="${arc(100, 100, 84, 135, Math.max(135.5, a1))}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" style="filter:drop-shadow(0 0 10px ${col});opacity:${off ? .35 : 1}"/>` : ''}
        ${tg != null && !off ? `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="9" fill="${FG}" style="filter:drop-shadow(0 0 8px rgba(${WH},.8))"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3.500" fill="${col}"/>` : ''}</svg>
        <div class="mid htap" data-act="heat" data-room="${r.id}"><div class="cur big">${de(cur)}<small class="u">°</small></div><div class="tg">${off ? 'Heizung aus' : (auto ? 'Automatik' : 'Ziel') + ' <b>' + de(tg) + '°</b>'}</div></div></div>
      <div class="dst ${heat ? 'heat' : ''}">${heat ? ic('flame', 14) + 'Heizt gerade' : (off ? 'Aus' : esc(I.dh?.label || 'Bereit'))}</div>${this._planLine(r)}
      <div class="dbt">${auto ? `<button class="qb on" data-act="heat" data-room="${r.id}">${ic('clock', 14)}Automatik</button>` : `<button class="rbn" data-act="temp" data-e="${r.climate}" data-d="-0.5">${ic('minus', 22)}</button><button class="rbn" data-act="temp" data-e="${r.climate}" data-d="0.5">${ic('plus', 22)}</button>`}</div></div>`;
  }
  /* Klima-Kachel: Heizdauer heute und nächster Wechsel laut Plan */
  _planLine(r) {
    const P = this._plan(r), ht = this._heatTime(r), parts = [];
    if (ht != null) parts.push('heute ' + this._durTxt(ht) + ' geheizt');
    if (P?.next && P.on !== false) parts.push(P.nextMode ? `${P.nextMode} ab ${this._whenTxt(P.next)}` : `Wechsel ${this._whenTxt(P.next)}`);
    return parts.length ? `<div class="dpl">${esc(parts.join(' · '))}</div>` : '';
  }
  _tempSeries(out = true) {
    const c = this._c, pal = ['#fb923c', '#a78bfa', '#f472b6', '#34d399', '#38bdf8', '#facc15', '#94a3b8'];
    const series = c.rooms.filter(r => r.temp).map((r, i) => ({ e: r.temp, name: r.name, color: pal[i % pal.length] }));
    if (out && c.outdoor.temp) series.push({ e: c.outdoor.temp, name: 'Draußen', color: '#e2e8f0' });
    return series;
  }
  _vClimate() {
    const c = this._c, rooms = c.rooms.filter(r => r.climate && this._s(r.climate)), w = this._wxNow();
    const heating = rooms.filter(r => this._room(r).act === 'heating').length;
    const series = this._tempSeries();
    return `<div class="vh"><div><h1>Klima</h1><p>${heating ? heating + (heating === 1 ? ' Heizung läuft' : ' Heizungen laufen') : 'Keine Heizung aktiv'} · draußen ${de(w.temp)} °C</p></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="qb" data-act="vent">${ic('wind', 14)}Lüften</button><button class="qb" data-act="sched">${ic('clock', 14)}Heizungsplan</button>${this._s(c.extras.winter) ? `<span class="chip">${ic(this._val(c.extras.winter) === 'on' ? 'thermo' : 'sun', 14)}<b>${this._val(c.extras.winter) === 'on' ? 'Wintermodus' : 'Sommerbetrieb'}</b></span>` : ''}</div></div>
      <div class="dials">${rooms.map((r, i) => this._dial(r, i)).join('')}</div>
      ${this._airCard(6)}
      <div class="c" style="margin-top:16px;--i:7"><div class="h">${ic('thermo', 14)}Temperaturverlauf<span class="r">letzte 24 Stunden</span></div>${this._chart(series, { dec: 0, h: 260 })}</div>`;
  }

  /* ───────────── Ansicht: Bad ───────────── */
  _vBath() {
    const c = this._c, b = c.bath, room = c.rooms.find(r => r.id === b.room) || c.rooms[0], I = this._room(room);
    const bB = this._bathState(), st = bB ? bB.txt : '–', busy = !!bB && !bB.free;
    const hum = I.hum, hf = clamp((hum ?? 0) / 100, 0, 1), hcol = hum > 65 ? '#fb7185' : hum > 55 ? '#fbbf24' : '#38bdf8';
    const P = this._bathP(), G = P ? P.G : [], tab = G.find(g => g.k === this._bathTab) || G[0];
    const tile = (e, l, u, d) => `<div class="bs"><div class="v big">${de(this._num(e), d)}<small class="u">${u}</small></div><div class="l">${l}</div></div>`;
    const tiles = tab
      ? [['anzahl_heute', 'Heute', ''], ['minuten_heute', 'Minuten heute', 'min'], ['anzahl_woche', 'Diese Woche', ''], ['minuten_woche', 'Minuten Woche', 'min'],
        ['letzte_dauer', 'Letzte Dauer', 'min'], ['durchschnittsdauer', 'Ø Dauer', 'min'], ['anzahl_monat', 'Dieser Monat', ''], ['anzahl', 'Insgesamt', '']]
        .map(f => [`sensor.${P.p}_${tab.k}_${f[0]}`, f[1], f[2]]).filter(f => this._num(f[0]) != null)
        .map(f => tile(f[0], f[1], f[2], f[2] && this._num(f[0]) < 10 ? 1 : 0)).join('')
      : b.stats.filter(s => this._s(s[0])).map(s => tile(s[0], s[1], s[2], s[0].includes('durchschnitt') ? 1 : 0)).join('');
    const seg = G.length > 1 ? `<div class="seg wide" style="margin-bottom:12px">${G.map(g => `<button class="${g === tab ? 'on' : ''}" data-act="bathtab" data-m="${g.k}">${ic(g.i, 15)}${g.n}</button>`).join('')}</div>` : '';
    const lid = P && P.lid && this._val(P.lid) === 'on', man = P && P.man && this._val(P.man) === 'on';
    const btns = P && (P.man || P.rel) ? `<div class="vbs">${P.man ? `<button class="vbt${man ? ' on' : ''}" data-act="toggle" data-e="${P.man}">${ic(man ? 'lock' : 'unlock', 15)}${man ? 'Von Hand belegt' : 'Als belegt markieren'}</button>` : ''}${P.rel && (busy || man) ? `<button class="vbt" data-act="press" data-e="${P.rel}" data-msg="Bad freigegeben">${ic('check', 15)}Freigeben</button>` : ''}</div>` : '';
    return `<div class="vh"><div><h1>Badezimmer</h1><p>${busy ? 'Gerade in Benutzung' : 'Frei'} · ${I.open ? 'Fenster offen' : 'Fenster zu'}</p></div></div>
      <div class="bento">
        <div class="c bstatus s5" style="--i:0"><div class="h">${ic('bath', 14)}Status</div><div><div style="display:flex;align-items:center;gap:12px;margin-bottom:12px"><span class="pulse ${busy ? 'busy' : ''}"></span><span style="color:var(--tx2);font-size:13px">${busy ? 'Belegt' + (this._bathT() ? ` · <span class="bsn" data-t="${this._bathT()}">${this._sinceMin(this._bathT())}</span>` : '') : 'Verfügbar'}</span></div><div class="v">${esc(st)}</div></div>
          <div class="chips"><span class="chip">${ic('window', 14)}Fenster <b>${I.open ? 'offen' : 'zu'}</b></span>${I.lights.length ? `<span class="chip">${ic('bulb', 14)}Licht <b>${I.on.length ? 'an' : 'aus'}</b></span>` : ''}${I.act === 'heating' ? `<span class="chip">${ic('flame', 14)}<b>heizt</b></span>` : ''}${lid ? `<span class="chip bwarn">${ic('toilet', 14)}Klodeckel <b>zu lange offen</b></span>` : ''}</div>${btns}</div>
        <div class="c s7" style="--i:1"><div class="h">${ic('drop', 14)}Raumklima</div><div class="twocol">
          <div class="gwrap"><svg viewBox="0 0 200 110" style="width:100%;overflow:visible"><path d="${arc(100, 100, 84, 180, 360)}" fill="none" stroke="rgba(${WH},.09)" stroke-width="14" stroke-linecap="round"/><path d="${arc(100, 100, 84, 180, Math.max(180.5, 180 + 180 * hf))}" fill="none" stroke="${hcol}" stroke-width="14" stroke-linecap="round" style="filter:drop-shadow(0 0 10px ${hcol})"/></svg><div class="gv"><div class="big" data-count="${hum ?? 0}" data-d="0">${de(hum, 0)}</div><div style="font-size:12px;color:var(--tx2)">Luftfeuchte %</div></div></div>
          <div style="text-align:center"><div class="big" style="font-size:64px;color:${I.temp != null ? tempCol(I.temp) : 'inherit'}" data-count="${I.temp ?? 0}" data-d="1">${de(I.temp)}</div><div style="font-size:12px;color:var(--tx2);margin-top:6px">Temperatur °C</div></div></div></div>
        <div class="c s12" style="--i:2"><div class="h">${ic('drop', 14)}${tab && G.length > 1 ? 'Statistik' : 'Duschstatistik'}</div>${seg}<div class="bstat">${tiles}</div></div>
        <div class="c s12" style="--i:3"><div class="h">${ic('thermo', 14)}Temperatur &amp; Luftfeuchte<span class="r">24 h</span></div>${this._trend({ id: 'bath', temp: room.temp, hum: room.hum }, '#fb923c', { bare: true })}</div>
        ${I.lights.length ? `<div class="c s12" style="--i:5"><div class="h">${ic('bulb', 14)}Licht</div><div class="lg">${I.lights.map(e => this._lightTile(e)).join('')}</div>${this._ls(room) ? `<div style="margin-top:14px">${this._lsCard(room, 1)}</div>` : ''}</div>` : ''}
      </div>`;
  }

  /* ───────────── Ansicht: Wetter ───────────── */
  _sky(cond, night) {
    const m = { sunny: night ? ['#0b1230', '#1b2a5e'] : ['#1d5fb4', '#58b0ea'], 'clear-night': ['#090d24', '#1c2760'], partlycloudy: night ? ['#0e1634', '#2a3a6e'] : ['#2b6cb8', '#7bb6e6'], cloudy: ['#34425e', '#66789a'], rainy: ['#1f2a40', '#3c4f6e'], pouring: ['#161e30', '#2e3d58'], lightning: ['#171630', '#3b2f63'], 'lightning-rainy': ['#171630', '#3b2f63'], snowy: ['#4b5d7e', '#9db2cf'], 'snowy-rainy': ['#44566f', '#8ea3bd'], fog: ['#4b5668', '#8793a6'], hail: ['#34425e', '#7d8fae'], windy: ['#2c4a73', '#6aa0cf'], 'windy-variant': ['#2c4a73', '#6aa0cf'], exceptional: ['#3a2f4a', '#7a5f8a'] };
    const c = m[cond] || m.cloudy;
    return `linear-gradient(160deg,${c[0]} 0%,${c[1]} 100%)`;
  }
  _feels(t, h, w) {
    if (t == null) return null;
    const sf = this._num(this._c.station.feels); if (sf != null) return sf;
    const a = this._attr(this._c.weather, 'apparent_temperature'); if (a != null) return a;
    if (h == null) return t;
    const e = h / 100 * 6.105 * Math.exp(17.27 * t / (237.7 + t));
    return t + 0.33 * e - 0.70 * ((w || 0) / 3.6) - 4;
  }
  _dew(t, h) { const sd = this._num(this._c.station.dew); if (sd != null) return sd; if (t == null || h == null) return null; const g = Math.log(h / 100) + 17.62 * t / (243.12 + t); return 243.12 * g / (17.62 - g); }
  _moonSvg(p, size = 56) {
    const r = 24, c = 28, f = p > .5 ? 1 - p : p, k = Math.cos(2 * Math.PI * f), rx = Math.abs(k) * r;
    const lit = f < .25 ? `M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A${rx.toFixed(2)} ${r} 0 0 0 ${c} ${c - r}z` : `M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A${rx.toFixed(2)} ${r} 0 0 1 ${c} ${c - r}z`;
    return `<svg width="${size}" height="${size}" viewBox="0 0 56 56" style="flex:none"><defs><radialGradient id="mg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c7d2fe"/></radialGradient></defs><circle cx="28" cy="28" r="24" fill="rgba(${WH},.07)" stroke="rgba(${WH},.14)"/><g transform="${p > .5 ? 'translate(56 0) scale(-1 1)' : ''}"><path d="${lit}" fill="url(#mg)" style="filter:drop-shadow(0 0 8px rgba(199,210,254,.6))"/></g></svg>`;
  }
  _moon() {
    const age = (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588853 + 29.530588853) % 29.530588853, p = age / 29.530588853;
    const name = p < .03 || p > .97 ? 'Neumond' : p < .22 ? 'Zunehmende Sichel' : p < .28 ? 'Erstes Viertel' : p < .47 ? 'Zunehmender Mond' : p < .53 ? 'Vollmond' : p < .72 ? 'Abnehmender Mond' : p < .78 ? 'Letztes Viertel' : 'Abnehmende Sichel';
    return { p, name, ill: (1 - Math.cos(2 * Math.PI * p)) / 2 };
  }
  _compass(w) {
    const b = this._num(this._c.station.dir) ?? this._attr(this._c.weather, 'wind_bearing'), sp = w.wind;
    const dirs = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'], from = b != null ? dirs[Math.round(b / 45) % 8] : null;
    const word = sp == null ? '' : sp < 2 ? 'Windstill' : sp < 12 ? 'Leichte Brise' : sp < 29 ? 'Mäßiger Wind' : sp < 50 ? 'Frischer Wind' : sp < 75 ? 'Starker Wind' : 'Sturm';
    const ticks = Array.from({ length: 24 }, (_, i) => `<line x1="65" y1="8" x2="65" y2="${i % 6 === 0 ? 15 : 12}" stroke="rgba(${WH},${i % 6 === 0 ? .5 : .2})" stroke-width="1.5" transform="rotate(${i * 15} 65 65)"/>`).join('');
    const arrow = b != null ? `<g transform="rotate(${(b + 180) % 360} 65 65)"><path d="M65 20 L74 58 L65 52 L56 58z" fill="#5eead4" style="filter:drop-shadow(0 0 6px rgba(94,234,212,.8))"/><path d="M65 110 L65 60" stroke="rgba(94,234,212,.35)" stroke-width="2" stroke-linecap="round"/></g>` : '';
    const gust = this._num(this._c.station.maxGust) ?? this._attr(this._c.weather, 'wind_gust_speed');
    return `<div class="cmp"><svg width="130" height="130" viewBox="0 0 130 130"><circle cx="65" cy="65" r="56" fill="rgba(${WH},.04)" stroke="rgba(${WH},.12)"/>${ticks}
      <text x="65" y="28" text-anchor="middle" fill="rgba(${WH},.7)" font-size="10" font-weight="600">N</text><text x="106" y="69" text-anchor="middle" fill="rgba(${WH},.45)" font-size="10">O</text><text x="65" y="112" text-anchor="middle" fill="rgba(${WH},.45)" font-size="10">S</text><text x="24" y="69" text-anchor="middle" fill="rgba(${WH},.45)" font-size="10">W</text>${arrow}</svg>
      <div class="t"><b>${de(sp, 0)} <small class="u" style="font-size:13px">${esc(w.windU)}</small></b>${word}${from ? '<br>aus ' + from : ''}${gust != null ? '<br>Max. Böe heute ' + de(gust, 0) + ' ' + esc(w.windU) : ''}</div></div>`;
  }
  _meteo() {
    const hr = (this._fc?.hourly || []).slice(0, 24);
    if (hr.length < 4) return this._fc ? '<div class="empty sm">Keine stündliche Vorhersage verfügbar</div>' : '<div class="sk" style="height:200px"></div>';
    const N = hr.length, T = hr.map(d => d.temperature), mn = Math.min(...T), mx = Math.max(...T), rg = Math.max(mx - mn, 2);
    const X = i => (i + .5) / N * 100, Y = t => (1 - (t - mn) / rg) * 66 + 14;
    const pts = hr.map((d, i) => [X(i), Y(d.temperature)]), path = smooth(pts);
    const col = tempCol((mn + mx) / 2);
    let html = `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="mga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".38"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${path}L${X(N - 1)} 100L${X(0)} 100z" fill="url(#mga)"/><path d="${path}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 6px ${col})"/></svg>`;
    hr.forEach((d, i) => {
      const hh = new Date(d.datetime).getHours(), prob = d.precipitation_probability != null ? d.precipitation_probability : Math.min(100, (d.precipitation || 0) * 50);
      if (i % 2 === 0) html += `<span class="ab" style="left:${X(i)}%;top:0">${wx(d.condition, 30)}</span>`;
      if (i % 3 === 0) html += `<span class="ab tl" style="left:${X(i)}%;top:${76 + Y(d.temperature) - 12}px">${de(d.temperature, 0)}°</span>`;
      if (prob >= 5) html += `<i class="rb2" style="left:${X(i)}%;height:${Math.max(4, prob * .36)}px"></i>`;
      if (prob >= 25 && i % 2 === 0) html += `<span class="ab" style="left:${X(i)}%;bottom:${34 + prob * .36 + 6}px;color:#7dd3fc;font-size:11px">${Math.round(prob)}%</span>`;
      if (i % 2 === 0) html += `<span class="ab" style="left:${X(i)}%;bottom:6px">${String(hh).padStart(2, '0')}</span>`;
    });
    return `<div class="mgw"><div class="mg">${html}</div></div>`;
  }
  _vWeather() {
    if (this._wxMode === 'station') return this._vStation();
    const c = this._c, w = this._wxNow(), fc = this._fc?.daily || [], night = this._app?.dataset.tod === 'night';
    const wa = this._s(c.weather)?.attributes || {};
    const st = c.station, feels = this._feels(w.temp, w.hum, w.wind), dew = this._num(st.dew) ?? wa.dew_point ?? this._dew(w.temp, w.hum), d0 = fc[0];
    const uv = this._num(st.uv) ?? wa.uv_index ?? null, sol = this._num(st.solar), dayRain = this._num(st.dayRain), gm = this._num(st.maxGust), strikes = this._num(st.strikes), lastStrike = this._val(st.lastStrike), sDist = this._num(st.strikeDist);
    const WA = this._alerts().filter(a => ['warn', 'pre', 'bolt'].includes(a.id));
    const cloudy = ['partlycloudy', 'cloudy', 'rainy', 'pouring', 'lightning', 'lightning-rainy', 'snowy', 'snowy-rainy', 'fog', 'hail'].includes(w.cond);
    const clouds = (cloudy ? '<i class="cl c1"></i><i class="cl c2"></i><i class="cl c3"></i>' : '') + (w.cond === 'sunny' && !night ? '<i class="sunglow"></i>' : '');
    const lows = fc.map(d => d.templow ?? d.temperature - 5), gmn = Math.min(...lows, 99), gmx = Math.max(...fc.map(d => d.temperature), -99), g = Math.max(gmx - gmn, 1);
    const days = fc.slice(0, 7).map((d, i) => {
      const lo = d.templow ?? d.temperature - 5, l = (lo - gmn) / g * 100, wd = Math.max((d.temperature - lo) / g * 100, 8);
      return `<div class="dr ${i === 0 ? 'f' : ''}"><span class="dd">${i === 0 ? 'Heute' : new Date(d.datetime).toLocaleDateString('de-DE', { weekday: 'short' })}</span>${wx(d.condition, 30)}<span class="dp">${d.precipitation_probability != null && d.precipitation_probability >= 10 ? ic('drop', 11) + d.precipitation_probability + '%' : ''}</span><span class="dlo">${de(lo, 0)}°</span><div class="dbar"><i style="left:${l.toFixed(0)}%;width:${wd.toFixed(0)}%;background:linear-gradient(90deg,${tempCol(lo)},${tempCol(d.temperature)})"></i></div><span class="dhi">${de(d.temperature, 0)}°</span></div>`;
    }).join('');
    const sun = this._s(c.sun)?.attributes || {}, up = this._val(c.sun) === 'above_horizon';
    const nr = new Date(sun.next_rising).getTime(), ns = new Date(sun.next_setting).getTime(), left = Math.max(0, (up ? ns : nr) - Date.now()), lh = Math.floor(left / 36e5), lm = Math.floor(left % 36e5 / 6e4);
    const mo = this._moon();
    const rad = this._s(c.radar), pic = rad?.attributes?.entity_picture;
    const tile = (v, l, icon) => `<div class="dt"><div class="v">${v}</div><div class="l">${ic(icon, 13)}${l}</div></div>`;
    return `<div class="vh"><div><h1>Wetter</h1><p>${COND[w.cond] || w.cond}${feels != null ? ' · gefühlt ' + de(feels, 0) + '°' : ''}</p></div>${this._seg()}</div>
      ${WA.length ? `<div class="alerts">${WA.map(a => this._alertHtml(a)).join('')}</div>` : ''}<div class="bento">
        <div class="c sky s8" style="--i:0;background:${this._sky(w.cond, night)}">${clouds}<div class="skyin">
          <div class="wtop"><div><div class="hello" style="color:rgba(255,255,255,.75)">Jetzt bei dir</div><div class="wtemp big" data-count="${w.temp ?? 0}" data-d="1">${de(w.temp)}<small class="u" style="color:rgba(255,255,255,.8)">°</small></div><div class="wcond">${COND[w.cond] || w.cond}${feels != null ? ' · gefühlt ' + de(feels, 0) + '°' : ''}</div>${d0 ? `<div class="hl2">Höchstwert ${de(d0.temperature, 0)}° · Tiefstwert ${de(d0.templow ?? d0.temperature - 5, 0)}°</div>` : ''}</div>${wx(w.cond, 150)}</div>
          <div class="chips"><span class="chip">${ic('drop', 14)}Luftfeuchte <b>${de(w.hum, 0)} %</b></span><span class="chip">${ic('wind', 14)}Wind <b>${de(w.wind, 0)} ${esc(w.windU)}</b></span><span class="chip">${ic('rain', 14)}Regen <b>${de(w.rain ?? 0)} ${esc(w.rainU)}</b></span>${w.press ? `<span class="chip">${ic('radar', 14)}<b>${de(w.press, 0)} hPa</b></span>` : ''}</div></div></div>
        <div class="c s4" style="--i:1"><div class="h">${ic('sun', 14)}Sonne &amp; Mond</div>${this._sunArc()}
          ${isNaN(lh) ? '' : `<div class="srow" style="margin-top:8px"><span>${up ? 'Noch <b>' + lh + ' h ' + lm + ' min</b> Tageslicht' : 'Sonne in <b>' + lh + ' h ' + lm + ' min</b>'}</span></div>`}
          <div class="moon">${this._moonSvg(mo.p)}<div><b>${mo.name}</b>${Math.round(mo.ill * 100)} % beleuchtet</div></div></div>
        <div class="c s12 wxcard" style="--i:5">${this._wxCard() || `<div class="h">${ic('thermo', 14)}Die nächsten 24 Stunden<span class="r">Temperatur &amp; Regenwahrscheinlichkeit</span></div>${this._meteo()}`}</div>
        <div class="c s12 trcard" style="--i:6">${this._trCard() || `<div class="h">${ic('cloudsun', 14)}Die nächsten Tage</div>${days || (this._fc ? '<div class="empty sm">Keine Vorhersage verfügbar</div>' : '<div class="sk" style="height:200px"></div>')}`}</div>
        ${this._radarCard(7, 's12')}
      </div>`;
  }

  /* ───────────── Lüften (Smart Ventilation) ───────────── */
  _roomByName(n) {
    n = (n || '').trim().toLowerCase();
    return this._c.rooms.find(r => r.name.toLowerCase() === n || (r.id === 'bad' && /bad/.test(n)));
  }
  _ventData() {
    const s = this._s(this._c.stats.vent), a = s?.attributes || {};
    const rooms = (a.raeume || []).map(r => {
      const sen = r.entity_id ? this._s(r.entity_id) : null, at = sen?.attributes || {}, k = at.karte || {};
      return { ...r, name: (r.raum || '').trim(), k, ent: k.entitaeten || at.entitaeten || {}, best: at.bester_zeitpunkt || k.bester_zeitpunkt, rest: at.rest_minuten ?? k.rest_minuten, why: k.entscheidungsgrund || '' };
    });
    const live = r => r.laeuft || (r.lueften && !r.pausiert);
    const prio = rooms.filter(live).sort((x, y) => (y.laeuft - x.laeuft) || (y.dringlichkeit - x.dringlichkeit));
    const paused = rooms.filter(r => !live(r) && r.lueften).sort((x, y) => y.dringlichkeit - x.dringlichkeit);
    const ok = rooms.filter(r => !live(r) && !r.lueften);
    
    return { rooms, prio, paused, ok, sum: a.summe || {}, trend: a.trend_tage || [] };
  }
  _sVent() {
    const V = this._ventData(), su = V.sum, RC = { niedrig: '45,212,191', beobachten: '251,191,36', hoch: '251,113,133' };
    const risk = r => ({ niedrig: ['ok', 'Schimmelrisiko niedrig'], beobachten: ['warn', 'Schimmel beobachten'], hoch: ['bad', 'Schimmelrisiko hoch'] })[r] || ['', ''];
    const card = r => {
      const cfg = this._roomByName(r.name), col = RC[r.schimmelrisiko] || RC.niedrig, k = r.k;
      const open = (cfg && this._room(cfg).open) || k.fenster_offen > 0, C = 2 * Math.PI * 34;
      const frac = r.laeuft ? clamp((k.fortschritt || 0) / 100, 0, 1) : clamp((r.minuten || 0) / 20, 0, 1);
      const num = r.laeuft ? (r.rest ?? k.rest_minuten ?? 0) : r.minuten, lab = r.laeuft ? 'Min. rest' : 'Minuten';
      const rk = risk(r.schimmelrisiko), snooze = r.ent.snooze && this._s(r.ent.snooze), skip = r.ent.skip && this._s(r.ent.skip);
      return `<div class="vc ${r.entity_id ? 'tap' : ''}" style="--rc:${col}" ${r.entity_id ? `data-act="vroom" data-e="${r.entity_id}"` : ''}>
        <div class="vm"><svg viewBox="0 0 78 78"><circle cx="39" cy="39" r="34" fill="none" stroke="rgba(${WH},.12)" stroke-width="6"/><circle cx="39" cy="39" r="34" fill="none" stroke="rgb(${col})" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(C * frac).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 39 39)" style="filter:drop-shadow(0 0 6px rgb(${col}))"/></svg><div class="n"><div><b>${num}</b><span>${lab}</span></div></div></div>
        <div class="vb"><h3>${esc(r.name)}${r.laeuft ? '<span class="tag live">lüftet gerade</span>' : ''}</h3>
          <p>${esc(r.empfehlung || '')}</p>${r.why && r.why !== r.empfehlung ? `<p class="why">${esc(r.why)}</p>` : ''}
          <div class="tags">${rk[0] ? `<span class="tag ${rk[0]}">${rk[1]}</span>` : ''}${open && !r.laeuft ? `<span class="tag live">Fenster offen</span>` : ''}${k.innen_t != null ? `<span class="tag">innen ${de(k.innen_t)}° · ${de(k.innen_rh, 0)} %</span><span class="tag">außen ${de(k.aussen_t)}°</span>` : ''}${r.heute_kwh_netto ? `<span class="tag">${de(r.heute_kwh_netto, 2)} kWh heute</span>` : ''}</div>
          ${!r.laeuft && (snooze || skip) ? `<div class="vbs">${snooze ? `<button class="vbt" data-act="press" data-e="${r.ent.snooze}" data-msg="Erinnerung für ${esc(r.name)} 30 Min. ausgesetzt">${ic('play', 11)} 30 Min. später</button>` : ''}${skip ? `<button class="vbt" data-act="press" data-e="${r.ent.skip}" data-msg="${esc(r.name)}: heute nicht mehr erinnern">Heute nicht mehr</button>` : ''}</div>` : ''}
          ${r.laeuft ? `<div class="vbar"><i style="width:${(frac * 100).toFixed(0)}%"></i></div>` : ''}</div></div>`;
    };
    const row = r => {
      const cfg = this._roomByName(r.name);
      return `<div class="vr ${r.entity_id ? 'tap' : ''}" ${r.entity_id ? `data-act="vroom" data-e="${r.entity_id}"` : ''}><div class="ico">${ic(cfg?.icon || 'wind', 19)}</div><div><div class="t">${esc(r.name)}</div><div class="s">${ic('alert', 11)} ${esc(r.pausiert)}</div></div><div class="m">${r.minuten} Min.<small>${r.best ? 'Beste Zeit: ' + esc(r.best) : esc(r.empfehlung || '')}</small></div></div>`;
    };
    const mx = Math.max(...V.trend.map(t => t.anzahl), 1);
    const bars = V.trend.map((t, i) => `<div class="${i === V.trend.length - 1 ? 'today' : ''}"><b>${t.anzahl ? t.anzahl + '×' : ''}</b><i style="height:${Math.max(4, t.anzahl / mx * 78)}px"></i>${i === V.trend.length - 1 ? 'Heute' : new Date(t.datum).toLocaleDateString('de-DE', { weekday: 'short' })}</div>`).join('');
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('wind', 24)}</div><div><h2>Lüften</h2><p>${V.prio.length} jetzt · ${V.paused.length} später · ${V.ok.length} in Ordnung</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="vsum"><div class="vk hot"><div class="big">${V.prio.length}</div><div class="l">${V.prio.length === 1 ? 'Raum' : 'Räume'} jetzt zu lüften</div></div><div class="vk"><div class="big">${de(su.heute_eur_netto ?? 0, 2)}<small class="u">€</small></div><div class="l">Wärmeverlust heute · ${de(su.heute_kwh_netto ?? 0, 2)} kWh</div></div></div>
      <div class="lab2">PRIORITÄT · ${V.prio.length}</div>${V.prio.length ? V.prio.map(card).join('') : '<div class="empty">✨ Gerade muss nirgends gelüftet werden</div>'}
      ${V.paused.length ? `<div class="lab2">SPÄTER EMPFOHLEN · ${V.paused.length}</div>${V.paused.map(row).join('')}` : ''}
      ${V.ok.length ? `<div class="lab2">ALLES GUT · ${V.ok.length}</div><div class="okc">${V.ok.map(r => `<span ${r.entity_id ? `class="tap" data-act="vroom" data-e="${r.entity_id}"` : ''}>${ic('check', 14)}${esc(r.name)}</span>`).join('')}</div>` : ''}
      ${V.trend.length ? `<div class="lab2">LETZTE 7 TAGE</div><div class="sctl" style="display:block;margin-bottom:0"><div class="tr">${bars}</div></div>` : ''}`;
  }

  /* ───────────── Batterien, Kontakte, Hinweise ───────────── */
  _isBat(k) { const s = this._h.states[k]; return !!s && k.startsWith('sensor.') && s.attributes.device_class === 'battery'; }
  _isContact(k) {
    if (!k.startsWith('binary_sensor.')) return false;
    const dc = this._h.states[k]?.attributes?.device_class;
    return (dc === 'window' || dc === 'door' || dc === 'opening') && !/_status$|_window_open$|p2s_|klodeckel|^binary_sensor\.fenster_und_turen$/.test(k);
  }
  _clean(n) { return String(n || '').replace(/\s*(contact|kontakt|battery( level)?|batterie(stand)?|akku(stand)?)\s*$/i, '').trim(); }
  _batteries() { return this._memo('bat', () => this._batteries0()); }
  _batteries0() {
    const out = [];
    for (const k in this._h.states) if (this._isBat(k)) { const v = parseFloat(this._h.states[k].state); if (!isNaN(v)) out.push({ e: k, v, n: this._clean(this._name(k)) }); }
    out.sort((a, b) => a.v - b.v || a.n.localeCompare(b.n, 'de'));
    return { all: out, low: out.filter(b => b.v <= this._c.batteryLow) };
  }
  _contacts() {
    const all = [];
    for (const k in this._h.states) if (this._isContact(k) && this._val(k) !== 'unavailable') { const n = this._clean(this._name(k)); all.push({ e: k, n, open: this._val(k) === 'on', door: /fenster|window/i.test(n) ? false : /t(ü|ue)r|door/i.test(n) ? true : this._attr(k, 'device_class') === 'door', since: this._s(k)?.last_changed }); }
    all.sort((a, b) => (b.open - a.open) || a.n.localeCompare(b.n, 'de'));
    return { all, open: all.filter(x => x.open) };
  }
  _rel(ts) {
    const m = Math.round((Date.now() - new Date(ts).getTime()) / 6e4);
    if (isNaN(m)) return '–';
    return m < 2 ? 'gerade eben' : m < 60 ? `vor ${m} Min.` : m < 1440 ? `vor ${Math.round(m / 60)} Std.` : `vor ${Math.round(m / 1440)} ${Math.round(m / 1440) === 1 ? 'Tag' : 'Tagen'}`;
  }
  _plant() {
    const p = this._c.plant, s = this._s(p.entity);
    if (!s || !okv(s.state)) return null;
    const d = new Date(String(s.state).replace(' ', 'T'));
    if (isNaN(d)) return null;
    const days = Math.max(0, Math.floor((Date.now() - d) / 864e5));
    return { days, due: days >= p.days, last: d, a: s.attributes };
  }
  _printerInfo() {
    const s = this._s(this._c.printer.prefix + 'druckstatus');
    if (!s) return null;
    const st = s.state, offline = !okv(st) || st === 'offline';
    return { st, offline, running: st === 'running' || st === 'pause', pct: this._num(this._c.printer.prefix + 'druckfortschritt'), end: this._val(this._c.printer.prefix + 'endzeit') };
  }
  _alerts() {
    const c = this._c, A = [], wn = this._num(c.alerts.now) || 0, wp = this._num(c.alerts.pre) || 0;
    const LV = ['', 'Wetterwarnung', 'Markante Wetterwarnung', 'Unwetterwarnung', 'Extreme Unwetterwarnung'];
    if (wn > 0) A.push({ id: 'warn', crit: wn >= 3, cls: wn >= 3 ? 'bad' : 'warn', icon: 'alert', text: LV[Math.min(wn, 4)], sub: 'Stufe ' + wn, act: 'nav', attrs: 'data-v="weather"' });
    else if (wp > 0) A.push({ id: 'pre', cls: 'info', icon: 'alert', text: 'Vorabinformation Wetter', sub: 'Stufe ' + wp, act: 'nav', attrs: 'data-v="weather"' });
    const st = c.station, ls = this._val(st.lastStrike);
    if (okv(ls) && Date.now() - new Date(ls).getTime() < 90 * 6e4 && Date.now() >= new Date(ls).getTime() - 6e4) {
      const dist = this._num(st.strikeDist);
      A.push({ id: 'bolt', crit: true, cls: 'warn', icon: 'bolt', text: 'Blitze' + (dist != null ? ' in ' + de(dist, 0) + ' km' : ' in der Nähe'), sub: this._rel(ls), act: 'nav', attrs: 'data-v="weather"' });
    }
    const WL = this._waste();
    if (WL && WL.length && WL[0].days <= 1) { const nx = WL.filter(x => x.days === WL[0].days); A.push({ id: 'waste', cls: 'info', icon: 'trash', text: (WL[0].days === 0 ? 'Heute' : 'Morgen') + ': ' + nx.map(x => x.name).join(' + '), sub: '', act: 'waste', attrs: '' }); }
    const B = this._batteries(), DB = this._devBat(), dset = new Set(DB.map(d => d.e)), dis = DB.filter(d => d.v <= c.batteryLow && !d.charging);
    const gl = B.low.filter(b => !dset.has(b.e));
    if (gl.length) A.push({ id: 'bat', cls: gl[0].v <= 10 ? 'bad' : 'warn', icon: 'battery', text: `${gl.length} ${gl.length === 1 ? 'Batterie' : 'Batterien'} schwach`, sub: `${gl[0].n} ${de(gl[0].v, 0)} %`, act: 'bat' });
    if (dis.length) A.unshift({ id: 'devbat', crit: dis[0].v <= 10, cls: dis[0].v <= 10 ? 'bad' : 'warn', icon: 'battery', text: dis.length === 1 ? `Tablet-Akku ${de(dis[0].v, 0)} %` : `${dis.length} Geräte-Akkus schwach`, sub: dis[0].n, act: 'bat' });
    const pr = this._printerInfo();
    if (pr && !pr.offline && pr.running) A.push({ id: 'prn', cls: pr.st === 'pause' ? 'warn' : 'info', icon: 'printer', text: pr.st === 'pause' ? 'Druck pausiert' : `Druck läuft ${de(pr.pct, 0)} %`, sub: pr.end && okv(pr.end) ? 'fertig ' + hhmm(pr.end) : '', pct: pr.pct, act: 'nav', attrs: 'data-v="printer"' });
    else if (pr && !pr.offline && pr.st === 'failed') A.push({ id: 'prn', cls: 'bad', icon: 'printer', text: 'Druck fehlgeschlagen', sub: '', act: 'nav', attrs: 'data-v="printer"' });
    else if (pr && !pr.offline && pr.st === 'finish') { const ag = this._age(this._c.printer.prefix + 'druckstatus'); if (ag != null && ag < 3 * 36e5) A.push({ id: 'prn', cls: 'ok', icon: 'check', text: 'Druck fertig', sub: 'vor ' + this._agoTxt(ag), act: 'nav', attrs: 'data-v="printer"' }); }
    if (pr && !pr.offline && !(pr.st === 'failed') && (this._val(c.printer.error) === 'on' || this._val(c.printer.hms) === 'on')) A.push({ id: 'prerr', crit: true, cls: 'bad', icon: 'alert', text: 'Druckerfehler gemeldet', sub: '', act: 'nav', attrs: 'data-v="printer"' });
    const BP = this._bathP();
    if (BP && BP.lid && this._val(BP.lid) === 'on') A.push({ id: 'lid', cls: 'warn', icon: 'toilet', text: 'Klodeckel zu lange offen', sub: 'Badezimmer', act: 'nav', attrs: 'data-v="bath"' });
    const MS = this._missing();
    if (MS.length) A.push({ id: 'miss', cls: 'warn', icon: 'alert', text: MS.length === 1 ? 'Gerät fehlt' : `${MS.length} Geräte fehlen`, sub: MS[0], act: 'sys' });
    A.push(...this._alertsHome());
    A.push(...this._ninaAlerts(), ...this._bkAlerts(), ...this._fltAlerts());
    A.unshift(...this._tmrAlerts());
    /* Wichtiges zuerst, damit es in einer vollen Leiste nie hinten landet: kritisch → Fehler → Warnung/laufender Timer → Info → OK (sonst Reihenfolge wie oben) */
    const rk = a => a.crit ? 0 : a.cls === 'bad' ? 1 : a.cls === 'warn' || a.tmr ? 2 : a.cls === 'info' ? 3 : 4;
    return A.map((a, i) => [rk(a), i, a]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map(x => x[2]);
  }
  _alertHtml(a) { return `<button class="al ${a.cls}${a.crit ? ' crit' : ''}" data-act="${a.act}" ${a.attrs || ''}>${ic(a.icon, 16)}<span>${esc(a.text)}${a.sub ? ` <small${a.tmr ? ` data-tmr="${a.tmr}"` : ''}>${esc(a.sub)}</small>` : ''}</span>${a.pct != null && !isNaN(a.pct) ? `<i class="alb"><u style="width:${clamp(a.pct, 0, 100)}%"></u></i>` : ''}</button>`; }

  /* ───────────── Termine ───────────── */
  async _loadCal() {
    if (this._calB || (this._cal && Date.now() - this._cal.t < 6e5)) return;
    this._calB = true;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const y0 = t0.getFullYear(), mo0 = t0.getMonth(), m0 = new Date(y0, mo0, 1 - ((new Date(y0, mo0, 1).getDay() + 6) % 7)), m2 = new Date(y0, mo0 + 3, 8);
    const t1 = new Date(Math.max(+t0 + this._c.calendarDays * 864e5, +m2)), evs = [];
    const old = this._cal?.evs || []; let fails = 0;
    await Promise.all(this._c.calendars.map(async c => {
      if (!this._s(c[0]) || this._s(c[0]).state === 'unavailable') { fails++; evs.push(...old.filter(x => x.cal === c[0])); return; }
      try {
        const r = await this._h.callApi('GET', `calendars/${c[0]}?start=${encodeURIComponent(m0.toISOString())}&end=${encodeURIComponent(t1.toISOString())}`);
        for (const ev of r || []) {
          const allDay = !!(ev.start && ev.start.date), s = new Date(allDay ? ev.start.date + 'T00:00:00' : ev.start.dateTime);
          if (isNaN(s)) continue;
          let e = new Date(allDay ? (ev.end?.date || ev.start.date) + 'T00:00:00' : (ev.end?.dateTime || ev.start.dateTime));
          if (isNaN(e) || e <= s) e = new Date(+s + (allDay ? 864e5 : 36e5));
          evs.push({ cal: c[0], col: c[2], calName: c[1], title: ev.summary || '(ohne Titel)', loc: ev.location || '', allDay, s, e });
        }
      } catch (err) { fails++; evs.push(...old.filter(x => x.cal === c[0])); /* Kalender nicht erreichbar */ }
    }));
    this._cal = { t: fails ? Date.now() - 6e5 + 25e3 : Date.now(), evs };
    this._calB = false;
    if (fails) { clearTimeout(this._calRt); this._calRt = setTimeout(() => this._loadCal(), 26e3); }
    this._renderSoon();
  }
  _calList() {
    const now = new Date(), t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const horizon = +t0 + this._c.calendarDays * 864e5, list = [], cnt = {};
    for (const ev of this._cal.evs) {
      cnt[ev.cal] = (cnt[ev.cal] || 0) + 1;
      if (this._calOff.has(ev.cal)) continue;
      if (ev.allDay) { for (const d = new Date(Math.max(+ev.s, +t0)); d < ev.e && +d < horizon; d.setDate(d.getDate() + 1)) list.push({ ...ev, dk: +d, day: new Date(d) }); }
      else if (ev.e >= now && +ev.s < horizon) { const d = new Date(ev.s); d.setHours(0, 0, 0, 0); list.push({ ...ev, dk: Math.max(+d, +t0), day: new Date(Math.max(+d, +t0)) }); }
    }
    list.sort((a, b) => a.dk - b.dk || (b.allDay - a.allDay) || a.s - b.s);
    return { list, cnt, t0 };
  }
  _calGroups(list, t0) {
    let html = '', last = null;
    for (const ev of list) {
      if (ev.dk !== last) {
        last = ev.dk;
        const diff = Math.round((ev.dk - +t0) / 864e5);
        html += `<div class="dh"><b>${diff === 0 ? 'Heute' : diff === 1 ? 'Morgen' : ev.day.toLocaleDateString('de-DE', { weekday: 'long' })}</b>${ev.day.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}</div>`;
      }
      const tm = ev.allDay ? 'Ganztägig' : `${hhmm(ev.s)}<br><span style="color:var(--tx3)">${hhmm(ev.e)}</span>`;
      html += `<div class="ev" style="--ec:${ev.col}"><i></i><div style="min-width:0"><div class="t">${esc(ev.title)}</div><div class="s">${esc(ev.calName)}${ev.loc ? ' · ' + esc(ev.loc) : ''}</div></div><div class="tm">${tm}</div></div>`;
    }
    return html;
  }
  _calMap() {
    const M = new Map(); if (!this._cal) return M;
    for (const ev of this._cal.evs) {
      if (this._calOff.has(ev.cal)) continue;
      const d = new Date(ev.s); d.setHours(0, 0, 0, 0);
      const end = ev.allDay ? +ev.e : (ev.e > ev.s ? +ev.e - 1 : +ev.s);
      for (let n = 0; n < 70 && (ev.allDay ? +d < end : +d <= end); n++, d.setDate(d.getDate() + 1)) { const k = +d; if (!M.has(k)) M.set(k, []); M.get(k).push(ev); }
    }
    for (const a of M.values()) a.sort((x, y) => (y.allDay - x.allDay) || x.s - y.s);
    return M;
  }
  _calCard(i, n, fit = 0) {
    if (!this._c.calendars.some(c => this._s(c[0]))) return '';
    const open = `data-act="cal"`;
    if (!this._cal) return `<div class="c" style="--i:${i}"><div class="h">${ic('cal', 14)}Termine</div><div class="sk" style="height:140px"></div></div>`;
    const { list, t0 } = this._calList(), W = this._waste(), skipW = !!(W && W.length);
    const L = list.filter(ev => !(skipW && /müll|muell|abfall/i.test(ev.cal + ' ' + ev.calName))), lim = n || 4, shown = L.slice(0, lim + fit), more = L.length - shown.length;
    let body = '', last = null;
    shown.forEach((ev, k) => {
      const fx = k >= lim ? ` fi fh" data-fp="${k - lim < 2 ? 1 : 3}" data-fg="cal${k}` : '';
      if (ev.dk !== last) {
        last = ev.dk; const diff = Math.round((ev.dk - +t0) / 864e5);
        body += `<div class="ccd${fx}"><b>${diff === 0 ? 'Heute' : diff === 1 ? 'Morgen' : ev.day.toLocaleDateString('de-DE', { weekday: 'long' })}</b>${ev.day.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' })}</div>`;
      }
      body += `<div class="cc2${fx}" style="--ec:${ev.col}"><i></i><div class="t">${esc(ev.title)}</div><div class="w">${ev.allDay ? esc(ev.calName) : hhmm(ev.s)}</div></div>`;
    });
    if (!shown.length) body = `<div class="empty">🗓️ Keine Termine in den nächsten ${this._c.calendarDays} Tagen</div>`;
    return `<div class="c calc tap" style="--i:${i}" ${open}><div class="h">${ic('cal', 14)}Termine<span class="r">Kalender${ic('chevron', 13)}</span></div>${body}${more > 0 || fit ? `<div class="ccm fm" data-n="${more}" data-full="1">${more > 0 ? `+ ${more} weitere` : ''}</div>` : ''}</div>`;
  }
  /* pz23: Woche ab heute (sieben Tage, keine schon vergangenen), Tablet in sieben Spalten, Handy als Tagesliste (auch freie Tage) */
  _calWeek(t0) {
    const wo = clamp(this._calWk || 0, 0, 8), mon = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() + 7 * wo), M = this._calMap();
    const sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
    const fmt = (d, o) => d.toLocaleDateString('de-DE', o);
    let n = 0, days = '';
    for (let k = 0; k < 7; k++) {
      const d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + k), key = +d, evs = M.get(key) || [];
      n += evs.length;
      const rows = evs.map(ev => `<div class="wke${ev.allDay ? ' ad' : ''}" style="--ec:${ev.col}" title="${esc(ev.calName)}"><i></i>${ev.allDay ? '' : `<b>${hhmm(ev.s)}</b>`}<span>${esc(ev.title)}</span></div>`).join('');
      days += `<div class="wkd${key === +t0 ? ' today' : ''}${key < +t0 ? ' past' : ''}${d.getDay() % 6 === 0 ? ' we' : ''}"><div class="wkh"><b>${key === +t0 ? 'Heute' : fmt(d, { weekday: 'short' }).replace('.', '')}</b><span>${d.getDate()}.</span></div><div class="wkl">${rows || '<div class="wk0">frei</div>'}</div></div>`;
    }
    const nav = `<div class="cmh"><button data-act="calwk" data-n="-1" ${wo === 0 ? 'disabled' : ''} aria-label="Vorherige Woche">${ic('chevron', 18).replace('<svg', '<svg style="transform:rotate(180deg)"')}</button><b>${wo === 0 ? 'Nächste 7 Tage' : wo === 1 ? 'Danach' : 'In ' + wo + ' Wochen'}<small class="wkn">${fmt(mon, { day: 'numeric', month: mon.getMonth() === sun.getMonth() ? undefined : 'short' })}–${fmt(sun, { day: 'numeric', month: 'short' })} · ${n ? n + (n === 1 ? ' Termin' : ' Termine') : 'keine Termine'}</small></b><button class="cmt" data-act="calwk" data-n="0" ${wo === 0 ? 'disabled' : ''}>Heute</button><button data-act="calwk" data-n="1" ${wo === 8 ? 'disabled' : ''} aria-label="Nächste Woche">${ic('chevron', 18)}</button></div>`;
    return nav + `<div class="wk" lang="de">${days}</div>`;
  }
  _sCal() {
    const head = `<div class="grab"></div><div class="sh"><div class="ico">${ic('cal', 24)}</div><div><h2>Kalender</h2><p>${this._calMode === 'list' ? `nächste ${this._c.calendarDays} Tage` : this._calMode === 'month' ? 'Monatsansicht' : 'Wochenansicht'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    if (!this._cal) return head + '<div class="sk" style="height:220px"></div>';
    const mode = ['list', 'month'].includes(this._calMode) ? this._calMode : 'week';
    const tabs = `<div class="cal2tabs"><button class="${mode === 'week' ? 'on' : ''}" data-act="calmode" data-m="week">${ic('grid', 14)}Woche</button><button class="${mode === 'month' ? 'on' : ''}" data-act="calmode" data-m="month">${ic('cal', 14)}Monat</button><button class="${mode === 'list' ? 'on' : ''}" data-act="calmode" data-m="list">${ic('list', 14)}Liste</button></div>`;
    const { list, cnt, t0 } = this._calList();
    const chips = this._c.calendars.filter(c => cnt[c[0]]).map(c => `<button class="${this._calOff.has(c[0]) ? '' : 'on'}" style="--ec:${c[2]}" data-act="calf" data-e="${c[0]}"><i></i>${esc(c[1])}</button>`).join('');
    const chipsH = chips ? `<div class="calf">${chips}</div>` : '';
    if (mode === 'list') return head + tabs + chipsH + (list.length ? this._calGroups(list, t0) : `<div class="empty">🗓️ Keine Termine</div>`);
    if (mode === 'week') return head + tabs + this._calWeek(t0) + (chipsH ? `<div style="margin-top:14px">${chipsH}</div>` : '');
    const mo = Math.max(0, Math.min(2, this._calMo || 0)), first = new Date(t0.getFullYear(), t0.getMonth() + mo, 1);
    const lead = (first.getDay() + 6) % 7, nd = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate(), weeks = Math.ceil((lead + nd) / 7);
    const M = this._calMap(), sel = this._calSel != null ? this._calSel : +t0;
    let cells = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(d => `<div class="cmw">${d}</div>`).join('');
    for (let k = 0; k < weeks * 7; k++) {
      const d = new Date(first.getFullYear(), first.getMonth(), 1 - lead + k), key = +d, evs = M.get(key) || [], cols = [...new Set(evs.map(e => e.col))].slice(0, 3);
      cells += `<button class="cmd${d.getMonth() !== first.getMonth() ? ' out' : ''}${key === +t0 ? ' today' : ''}${key === sel ? ' sel' : ''}" data-act="calday" data-d="${key}" aria-label="${d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}"><span class="n">${d.getDate()}</span><span class="dots">${cols.map(c => `<i style="--ec:${c}"></i>`).join('')}</span></button>`;
    }
    const sd = new Date(sel), sev = M.get(sel) || [], diff = Math.round((sel - +t0) / 864e5);
    const rows = sev.map(ev => `<div class="ev" style="--ec:${ev.col}"><i></i><div style="min-width:0"><div class="t">${esc(ev.title)}</div><div class="s">${esc(ev.calName)}${ev.loc ? ' · ' + esc(ev.loc) : ''}</div></div><div class="tm">${ev.allDay ? 'Ganztägig' : `${hhmm(ev.s)}<br><span style="color:var(--tx3)">${hhmm(ev.e)}</span>`}</div></div>`).join('');
    const nav = `<div class="cmh"><button data-act="calmo" data-n="-1" ${mo === 0 ? 'disabled' : ''} aria-label="Vorheriger Monat">${ic('chevron', 18).replace('<svg', '<svg style="transform:rotate(180deg)"')}</button><b>${first.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}</b><button class="cmt" data-act="calmo" data-n="0">Heute</button><button data-act="calmo" data-n="1" ${mo === 2 ? 'disabled' : ''} aria-label="Nächster Monat">${ic('chevron', 18)}</button></div>`;
    return head + tabs + nav + `<div class="cmg">${cells}</div><div class="cmsel"><b>${diff === 0 ? 'Heute' : diff === 1 ? 'Morgen' : sd.toLocaleDateString('de-DE', { weekday: 'long' })}</b> · ${sd.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })}</div>${rows || `<div class="empty">Keine Termine</div>`}${chipsH ? `<div style="margin-top:14px">${chipsH}</div>` : ''}`;
  }

  /* ───────────── Pflanze, Batterien, Fenster ───────────── */
  _plantRow() {
    const P = this._plant(), L = this._plantsData(); if (!P && !L.length) return '';
    const dry = L.filter(x => x.dry).length, due = P && P.due, bad = dry > 0 || due;
    const sub = L.length ? (dry ? `<b style="color:#fbbf24">${dry} ${dry === 1 ? 'Pflanze braucht' : 'Pflanzen brauchen'} Wasser</b>` : 'Alle Pflanzen versorgt') + (P ? ' · gegossen ' + (P.days === 0 ? 'heute' : 'vor ' + P.days + (P.days === 1 ? ' Tag' : ' Tagen')) : '') : (P.days === 0 ? 'Heute gegossen' : 'zuletzt vor ' + P.days + (P.days === 1 ? ' Tag' : ' Tagen'));
    return `<div class="xr tapx" data-act="plants"><div class="ico" style="${bad ? 'background:rgba(251,191,36,.2);color:#fbbf24' : 'background:rgba(52,211,153,.14);color:#34d399'}">${ic('leaf', 19)}</div><div><div class="t">${esc(this._c.plant.name)}${!L.length && due ? ' · gießen' : ''}</div><div class="s">${sub}</div></div>${P ? `<button class="mpb main" style="margin-left:auto" data-act="plant" aria-label="Gegossen">${ic('drop', 18)}</button>` : ''}</div>`;
  }
  _batRow(b) {
    const cls = b.v <= 10 ? 'low' : b.v <= this._c.batteryLow ? 'mid' : '', col = b.v <= 10 ? '#fb7185' : b.v <= this._c.batteryLow ? '#fbbf24' : '#34d399';
    return `<div class="bt ${cls}" data-act="more" data-e="${b.e}" style="cursor:pointer"><div class="t">${esc(b.n)}</div><div class="pc2"><i style="width:${clamp(b.v, 2, 100)}%;background:${col}"></i></div><b>${de(b.v, 0)} %</b></div>`;
  }
  _batCard(i, cls = 's4') {
    const B = this._batteries(); if (!B.all.length) return '';
    const rows = (B.low.length ? B.low : B.all).slice(0, 4);
    return `<div class="c ${cls} tap" style="--i:${i}" data-act="bat"><div class="h">${ic('battery', 14)}Batterien<span class="r">${B.low.length ? B.low.length + ' schwach' : 'Alle okay'}</span></div>${rows.map(b => this._batRow(b)).join('')}<div class="card-note">${B.all.length} Geräte · tippen für alle</div></div>`;
  }
  _doorCard(i, cls = 's4') {
    const K = this._contacts(); if (!K.all.length) return '';
    const rows = K.open.slice(0, 5).map(k => `<div class="vr"><div class="ico" style="color:#fb923c">${ic(k.door ? 'door' : 'window', 19)}</div><div><div class="t">${esc(k.n)}</div></div><div class="m" style="color:#fb923c">offen</div></div>`).join('');
    return `<div class="c ${cls} tap" style="--i:${i}" data-act="doors"><div class="h">${ic('window', 14)}Fenster &amp; Türen<span class="r">${K.open.length ? K.open.length + ' offen' : 'Alles zu'}</span></div>${rows || `<div class="okc"><span>${ic('check', 14)}Alles geschlossen</span></div>`}<div class="card-note">${K.all.length} Kontakte · tippen für alle</div></div>`;
  }

  /* ───────────── Drucker (Bambu Lab) ───────────── */
  _pe(s) { return this._c.printer.prefix + s; }
  _pv(s) { const v = this._val(this._pe(s)); return okv(v) && v !== '' ? v : null; }
  _pn(s) { return this._num(this._pe(s)); }
  _hm(h) { if (h == null) return '–'; const m = Math.round(h * 60); return m >= 60 ? Math.floor(m / 60) + ' Std ' + String(m % 60).padStart(2, '0') + ' Min' : m + ' Min'; }
  _gauge(l, cur, tgt, mx, col) {
    const f = clamp((cur ?? 0) / mx, 0, 1), at = 135 + 270 * clamp((tgt ?? 0) / mx, 0, 1), tx = 60 + 46 * Math.cos(at * Math.PI / 180), ty = 60 + 46 * Math.sin(at * Math.PI / 180);
    return `<div class="gg"><svg viewBox="0 0 120 120"><path d="${arc(60, 60, 46, 135, 405)}" fill="none" stroke="rgba(${WH},.09)" stroke-width="9" stroke-linecap="round"/>${cur != null && f > .01 ? `<path d="${arc(60, 60, 46, 135, Math.max(135.5, 135 + 270 * f))}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" style="filter:drop-shadow(0 0 6px ${col})"/>` : ''}${tgt ? `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="5.500" fill="${FG}" style="filter:drop-shadow(0 0 5px rgba(${WH},.8))"/>` : ''}</svg><div class="gt"><div class="big">${cur != null ? de(cur, 0) : '–'}<small class="u">°</small></div></div><div class="gl">${l}${tgt ? '<span>Ziel ' + de(tgt, 0) + '°</span>' : ''}</div></div>`;
  }
  _tile(v, l, icon) { return `<div class="dt"><div class="v">${v}</div><div class="l">${ic(icon, 13)}${l}</div></div>`; }
  /* ───────────── Drucker: mehrere AMS + Live-Kamera ───────────── */
  _amsList() {
    const S = this._h.states, out = [];
    for (const k in S) {
      const m = /^sensor\.(.+)_slot_1$/.exec(k); if (!m || !S[`sensor.${m[1]}_slot_2`] || S[k].attributes?.empty === undefined && S[k].attributes?.filament_id === undefined && S[k].attributes?.type === undefined && !/ams/i.test(k)) continue;
      const b = m[1], f = (dom, ...n) => { for (const x of n) if (S[`${dom}.${b}_${x}`]) return `${dom}.${b}_${x}`; return `${dom}.${b}_${n[0]}`; };
      const num = /ams_?(\d+)$/i.exec(b);
      out.push({ b, num: num ? +num[1] : null, slot: n => `sensor.${b}_slot_${n}`, hum: f('sensor', 'luftfeuchtigkeit', 'humidity'), temp: f('sensor', 'temperatur', 'temperature'), dry: f('binary_sensor', 'trocknen', 'trocknen_2', 'drying'), on: S[`binary_sensor.${b}_aktiv`]?.state === 'on', alive: S[k].state !== 'unavailable' });
    }
    if (out.some(x => x.num == null) && !out.some(x => x.num === 1)) { const z = out.find(x => x.num == null); if (z) z.num = 1; }
    out.sort((a, b) => (a.num ?? 99) - (b.num ?? 99) || a.b.localeCompare(b.b));
    out.forEach((x, i) => { x.name = out.length > 1 ? 'AMS ' + (x.num ?? i + 1) : 'AMS'; });
    return out;
  }
  _camSrc(cam) {
    const a = cam.attributes || {}, ep = a.entity_picture; if (!this._camBound) this._camInit();
    if (this._c.printer.stream && a.access_token && !this._h.config?.mock) return `/api/camera_proxy_stream/${this._c.printer.camera}?token=${a.access_token}`;
    return this._camLast || ep || null;
  }
  /* Live-Bild: nächstes Einzelbild erst laden, wenn das vorige angekommen ist (so schnell, wie die Kamera liefert) */
  _camInit() {
    this._camBound = true;
    const step = async () => {
      if (!this._camBound) return;
      const cam = this._s(this._c.printer.camera), ep = cam?.attributes?.entity_picture, im = this._main?.querySelector('.camimg');
      if (this._v !== 'printer' || document.hidden || !im || !ep || ep[0] !== '/' || this._c.printer.stream) { this._camT = setTimeout(step, 1000); return; }
      try {
        const ac = new AbortController(), to = setTimeout(() => ac.abort(), 8000);
        let r; try { r = await fetch(ep + (ep.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store', signal: ac.signal }); } finally { clearTimeout(to); }
        if (!r.ok) throw 0;
        const u = URL.createObjectURL(await r.blob()), old = this._camLast; this._camLast = u; this._camAt = Date.now(); this._camFail = 0;
        { const bd = this._main.querySelector('.camstale'); if (bd) bd.innerHTML = this._camBadge(); }
        const el = this._main.querySelector('.camimg'); if (el) el.src = u;
        if (old) setTimeout(() => URL.revokeObjectURL(old), 3000);
        this._camT = setTimeout(step, 150);
      } catch (e) { this._camFail = (this._camFail || 0) + 1; const bd = this._main?.querySelector('.camstale'); if (bd) bd.innerHTML = this._camBadge(); this._camT = setTimeout(step, 2500); }
    };
    this._camT = setTimeout(step, 50);
  }
  _vPrinter() {
    const p = this._c.printer, P = this._printerInfo(), offline = !P || P.offline;
    const L = { running: 'Druckt', pause: 'Pausiert', finish: 'Fertig', failed: 'Fehlgeschlagen', idle: 'Bereit', prepare: 'Bereitet vor', slicing: 'Wird berechnet', init: 'Startet' };
    const SP = { silent: 'Leise', standard: 'Standard', sport: 'Sport', ludicrous: 'Rennmodus' };
    const pw = this._s(p.power) ? this._val(p.power) : null, lt = this._s(p.light) && this._val(p.light) !== 'unavailable' ? p.light : null;
    const cam = this._s(p.camera), pic = !offline && cam && cam.state !== 'unavailable' ? this._camSrc(cam) : null;
    const job = this._pv('name_der_aufgabe') || this._pv('gcode_dateiname'), stage = this._pv('aktueller_arbeitsschritt');
    const pct = P?.pct, lay = this._pn('aktuelle_schicht'), lays = this._pn('gesamtzahl_der_schichten'), rem = this._pn('verbleibende_zeit');
    const cls = !P || offline ? '' : P.st === 'running' ? 'live' : P.st === 'failed' ? 'bad' : P.st === 'pause' ? 'warn' : 'ok';
    const label = offline ? 'Offline' : (L[P.st] || P.st);
    const cost = this._num(p.cost), eJ = this._num(p.energyJob), eT = this._num(p.energyTotal), eY = this._num(p.energyYear), pW = this._num(p.powerW), vV = this._num(p.volt), fC = this._num(p.filamentCost);
    const hasErr = this._val(p.error) === 'on' || this._val(p.hms) === 'on';
    const toggles = `${pw != null && pw !== 'unavailable' ? `<button class="qb ${pw === 'on' ? 'on' : ''}" data-act="toggle" data-e="${p.power}">${ic('power', 14)}${pw === 'on' ? 'Steckdose an' : (offline ? 'Drucker einschalten' : 'Steckdose aus')}</button>` : ''}${lt ? `<button class="qb ${this._val(lt) === 'on' ? 'on' : ''}" data-act="toggle" data-e="${lt}">${ic('bulb', 14)}Druckraumlicht</button>` : ''}`;
    const hero = `<div class="c s8 prh" style="--i:0"><div class="prcam">${pic ? `<img class="camimg" src="${esc(pic)}" alt="Kamera">` : `<div class="prnone">${ic('printer', 54)}<span>${offline ? 'Drucker offline' : 'Keine Kamera'}</span></div>`}<span class="tag ${cls} prpill">${label}</span><span class="camstale">${pic ? this._camBadge() : ''}</span></div>
      <div class="prinfo"><div class="h" style="margin-bottom:8px">${ic('printer', 14)}${esc(p.name)}${hasErr ? '<span class="r" style="color:var(--bad)">Fehler gemeldet</span>' : ''}</div>
        ${offline ? `<div class="prtitle">Gerade nicht erreichbar</div><div class="hello">${pw === 'off' ? 'Die Steckdose ist ausgeschaltet.' : 'Keine Verbindung zum Drucker.'}</div>` : `<div class="prtitle">${esc(job || 'Kein aktiver Auftrag')}</div><div class="hello">${esc(stage ? stage.replace(/_/g, ' ') : (L[P.st] || ''))}</div>
          <div class="pbar"><i style="width:${clamp(pct ?? 0, 0, 100)}%"></i></div>
          <div class="prs"><div><b>${pct != null ? de(pct, 0) + ' %' : '–'}</b><span>Fortschritt</span></div><div><b>${lay != null ? de(lay, 0) + (lays != null ? ' / ' + de(lays, 0) : '') : '–'}</b><span>Schicht</span></div><div><b>${this._hm(rem)}</b><span>Rest</span></div><div><b>${P.end && okv(P.end) ? hhmm(P.end) : '–'}</b><span>Fertig um</span></div></div>`}
        <div class="prctl">${toggles}</div></div></div>`;
    const power = `<div class="c s4" style="--i:1"><div class="h">${ic('bolt', 14)}Strom &amp; Kosten</div><div class="dg" style="grid-template-columns:1fr 1fr">${this._tile(pW != null ? de(pW, 0) + '<small class="u">W</small>' : '–', 'Leistung', 'bolt')}${this._tile(vV != null ? de(vV, 0) + '<small class="u">V</small>' : '–', 'Spannung', 'plug')}${this._tile(eJ != null ? de(eJ, 2) + '<small class="u">kWh</small>' : '–', 'Aktueller Job', 'bolt')}${this._tile(cost != null ? de(cost, 2) + '<small class="u">€</small>' : '–', 'Kosten Druck', 'fuel')}${this._tile(eT != null ? de(eT, 0) + '<small class="u">kWh</small>' : '–', 'Gesamt', 'gauge')}${this._tile(eY != null ? de(eY, 0) + '<small class="u">kWh</small>' : '–', 'Dieses Jahr', 'cal')}</div>${fC ? `<div class="card-note">Filament: ${de(fC, 2)} €</div>` : ''}</div>`;
    const temps = `<div class="c s7" style="--i:2"><div class="h">${ic('thermo', 14)}Temperaturen</div><div class="ggs">${this._gauge('Düse', this._pn('temperatur_der_duse'), this._pn('zieltemperatur_der_duse'), 300, '#fb923c')}${this._gauge('Druckbett', this._pn('druckbetttemperatur'), this._pn('zieltemperatur_vom_druckbett'), 120, '#f472b6')}${this._gauge('Druckraum', this._pn('temperatur_im_druckraum'), null, 60, '#38bdf8')}</div></div>`;
    const fans = [['Bauteillüfter', 'bauteillufterdrehzahl'], ['Druckraumlüfter', 'druckraumlufterdrehzahl'], ['Druckkopflüfter', 'druckkopflufterdrehzahl'], ['Hotendlüfter', 'hotendlufterdrehzahl']].map(f => { const v = this._pn(f[1]); return `<div class="fan"><span>${f[0]}</span><div class="pc2"><i style="width:${clamp(v ?? 0, 0, 100)}%;background:#5eead4"></i></div><b>${v != null ? de(v, 0) + ' %' : '–'}</b></div>`; }).join('');
    const sp = this._pv('geschwindigkeitsprofil'), wifi = this._pn('wi_fi_signalqualitat');
    const fanc = `<div class="c s5" style="--i:3"><div class="h">${ic('wind', 14)}Lüfter &amp; Tempo</div>${fans}<div class="tags" style="margin-top:14px"><span class="tag">${ic('gauge', 12)}${esc(SP[sp] || sp || '–')}</span><span class="tag">WLAN ${wifi != null ? de(wifi, 0) + ' dBm' : '–'}</span>${this._val(p.door) === 'on' ? '<span class="tag warn">Gehäusetür offen</span>' : ''}</div></div>`;
    const AL = this._amsList();
    const amsCard = (A, cls, i) => {
      const slots = [1, 2, 3, 4].map(n => {
        const e = A.slot(n), s = this._s(e), a = s?.attributes || {}, ok = s && okv(s.state) && s.state !== 'empty' && a.empty !== true;
        const col = a.color ? '#' + String(a.color).replace('#', '').slice(0, 6) : null, rm = a.remain ?? a.remaining;
        return `<div class="spool ${a.active ? 'act' : ''}"><div class="sp-c" style="${ok && col ? `background:${col};box-shadow:0 0 22px ${col}66` : ''}">${ic('spool', 34)}</div><b>${ok ? esc(a.type || a.name || s.state) : (offline && !A.alive ? '–' : 'Leer')}</b><span>${ok && rm != null && rm >= 0 ? de(rm, 0) + ' %' : 'Slot ' + n}</span></div>`;
      }).join('');
      const ah = this._num(A.hum), at = this._num(A.temp), dry = this._val(A.dry) === 'on';
      return `<div class="c ${cls}" style="--i:${4 + i}"><div class="h">${ic('spool', 14)}${esc(A.name)}<span class="r">${dry ? 'Trocknet' : (A.on ? 'Aktiv' : '')}</span></div><div class="spools">${slots}</div><div class="tags" style="margin-top:14px"><span class="tag">${ic('drop', 12)}${ah != null ? de(ah, 0) + ' %' : '–'}</span><span class="tag">${ic('thermo', 12)}${at != null ? de(at, 1) + ' °C' : '–'}</span></div></div>`;
    };
    const many = AL.length > 1;
    const ams = AL.map((A, i) => amsCard(A, many ? 's6' : 's8', i)).join('');
    const wt = this._pn('gewicht_des_drucks'), ln = this._pn('drucklange'), tot = this._pn('gesamtnutzung'), nz = this._pv('dusentyp'), nzs = this._pn('dusengrosse');
    const facts = `<div class="c ${many ? 's12' : 's4'}" style="--i:6"><div class="h">${ic('list', 14)}Druckdaten</div><div class="dg" style="grid-template-columns:${many ? 'repeat(auto-fit,minmax(150px,1fr))' : '1fr 1fr'}">${this._tile(wt != null ? de(wt, 0) + '<small class="u">g</small>' : '–', 'Gewicht', 'gauge')}${this._tile(ln != null ? de(ln, 1) + '<small class="u">m</small>' : '–', 'Länge', 'list')}${this._tile(tot != null ? de(tot, 0) + '<small class="u">h</small>' : '–', 'Betriebszeit', 'cal')}${this._tile(nz ? esc(nz) + (nzs != null ? ' ' + de(nzs, 1) : '') : '–', 'Düse', 'printer')}</div></div>`;
    return `<div class="vh"><div><h1>Drucker</h1><p>${offline ? 'Offline' : label}${P && P.running && P.end && okv(P.end) ? ' · fertig um ' + hhmm(P.end) : ''}</p></div></div><div class="bento">${hero}${power}${temps}${fanc}${ams}${facts}</div>`;
  }

  /* ───────────── Wetterstation (Ecowitt) ───────────── */
  _sv(k) { return this._num(this._c.station[k]); }
  _enum(k) { const e = this._c.station[k], v = this._val(e); return !okv(v) || v === 'outside_calculable_range' ? '' : (ENUM[v] || String(v).replace(/_/g, ' ')); }
  _seg() { return `<div class="seg"><button class="${this._wxMode === 'fc' ? 'on' : ''}" data-act="wxmode" data-m="fc">${ic('cloudsun', 16)}Vorhersage</button><button class="${this._wxMode === 'station' ? 'on' : ''}" data-act="wxmode" data-m="station">${ic('radar', 16)}Wetterstation</button></div>`; }
  async _loadRain7() {
    const e = this._c.station.dayRain;
    if (!e || this._rb || (this._rn7t && Date.now() - this._rn7t < 6e5)) return;
    this._rb = true;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0); t0.setDate(t0.getDate() - 6);
    try {
      const r = await this._h.callWS({ type: 'recorder/statistics_during_period', start_time: t0.toISOString(), statistic_ids: [e], period: 'day', types: ['change'] });
      const m = {}; for (const x of (r?.[e] || [])) m[new Date(x.start).toDateString()] = (m[new Date(x.start).toDateString()] || 0) + (x.change || 0);
      this._rn7 = Array.from({ length: 7 }, (_, i) => { const d = new Date(+t0 + i * 864e5); return { d, v: m[d.toDateString()] || 0 }; });
    } catch (err) { this._rn7 = null; }
    this._rn7t = Date.now(); this._rb = false; this._renderSoon();
  }
  _gring(f, col, val, unit, label, sub) {
    const a1 = 135 + 270 * clamp(f, 0.015, 1);
    return `<div class="gr"><svg viewBox="0 0 120 120"><path d="${arc(60, 60, 48, 135, 405)}" fill="none" stroke="rgba(${WH},.09)" stroke-width="9" stroke-linecap="round"/>${f != null ? `<path d="${arc(60, 60, 48, 135, a1)}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" style="filter:drop-shadow(0 0 6px ${col})"/>` : ''}</svg><div class="gv"><b>${val}</b><small>${unit}</small></div><div class="gl2">${label}</div><div class="gs">${sub || '&nbsp;'}</div></div>`;
  }
  _vStation() {
    const c = this._c, st = c.station, w = this._wxNow(), night = this._app?.dataset.tod === 'night';
    const t = this._sv('temp') ?? w.temp, hum = this._sv('hum') ?? w.hum, feels = this._sv('feels'), dew = this._sv('dew');
    const cond = this._val(c.stationWeather) && okv(this._val(c.stationWeather)) ? this._val(c.stationWeather) : w.cond;
    this._need.add(st.temp); this._need.add(st.hum); this._need.add(st.press);
    const hpts = (this._hist[st.temp]?.pts || []).filter(p => !isNaN(p[1])), ht = hpts.map(p => p[1]);
    const mn = ht.length ? Math.min(...ht) : null, mx = ht.length ? Math.max(...ht) : null;
    const tOf = v => { const p = hpts.find(q => q[1] === v); return p ? hhmm(p[0]) : ''; };
    const hp = this._hist[st.press]?.pts?.map(p => p[1]) || [], dP = hp.length > 4 ? hp[hp.length - 1] - hp[0] : null;
    const upd = this._s(st.temp)?.last_updated, comf = this._enum('humidexL') || this._enum('dewL');
    const spd = this._sv('speed') ?? w.wind, uv = this._sv('uv'), sol = this._sv('solar'), lux = this._sv('lux');
    const uvL = uv == null ? '' : uv < 3 ? 'Niedrig' : uv < 6 ? 'Mäßig' : uv < 8 ? 'Hoch' : uv < 11 ? 'Sehr hoch' : 'Extrem';
    const uvC = uv == null ? '#94a3b8' : uv < 3 ? '#34d399' : uv < 6 ? '#fbbf24' : uv < 8 ? '#fb923c' : uv < 11 ? '#fb7185' : '#c084fc';
    const T = (v, d, u) => v == null ? '–' : de(v, d) + (u ? '<small class="u">' + u + '</small>' : '');
    const dirs = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'], bear = this._sv('dir'), dTxt0 = bear != null ? dirs[Math.round(bear / 45) % 8] + ' · ' + de(bear, 0) + '°' : '';
    const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
    const inR = c.rooms.filter(r => r.temp && !st.innen.exclude.includes(r.id)).map(r => [r.temp, r.hum, null, r.name]).concat(st.innen.extra.map(x => [x[1], x[2], null, x[0]])).filter(r => this._s(r[0]) && okv(this._val(r[0])));
    const inT = avg(inR.map(r => this._num(r[0])).filter(v => v != null)), inH = avg(inR.map(r => this._num(r[1])).filter(v => v != null));
    this._loadRain7();
    const r7 = this._rn7 && this._rn7.length ? this._rn7 : null;
    const spread = t != null && dew != null ? t - dew : null, fr = this._sv('frost');
    const warn = t != null && (t <= 2 || (fr != null && fr < 0 && t < 4)) ? ['Frostgefahr', '#93c5fd'] : spread != null && spread <= 1.5 && hum >= 95 ? ['Nebel möglich', '#cbd5e1'] : null;
    const batLow = st.batteryBin.some(e => this._val(e) === 'on');
    const hero = `<div class="c sky s5" style="--i:0;background:${this._sky(cond, night)}"><div class="skyin">
        <div class="wtop"><div><div class="hello" style="color:rgba(255,255,255,.75)">${esc(st.name)}</div><div class="wtemp big" data-count="${t ?? 0}" data-d="1">${de(t)}<small class="u" style="color:rgba(255,255,255,.8)">°</small></div><div class="wcond">${feels != null ? 'Gefühlt ' + de(feels, 1) + '°' : (COND[cond] || cond)}${comf ? ' · ' + esc(comf) : ''}</div></div>${wx(cond, 110)}</div>
        ${mn != null ? `<div class="hlr"><span style="color:#93c5fd">${ic('thermo', 14)}Tief <b>${de(mn, 1)}°</b><i>${tOf(mn)}</i></span><span style="color:#fda4af">${ic('thermo', 14)}Hoch <b>${de(mx, 1)}°</b><i>${tOf(mx)}</i></span></div>` : ''}
        <div class="chips">${dew != null ? `<span class="chip">${ic('thermo', 14)}Taupunkt <b>${de(dew, 1)}°</b></span>` : ''}${upd && this._rel(upd) !== '–' ? (this._stale(st.temp, 60) != null ? `<span class="chip stc">${ic('clock', 14)}Keine Daten seit <b>${this._agoTxt(this._stale(st.temp, 60))}</b></span>` : `<span class="chip">Aktualisiert <b>${this._rel(upd)}</b></span>`) : ''}${warn ? `<span class="chip" style="color:${warn[1]}">${ic('thermo', 14)}<b>${warn[0]}</b></span>` : ''}${batLow ? `<span class="chip stc">${ic('battery', 14)}<b>Batterie schwach</b></span>` : ''}</div></div></div>`;
    const rings = `<div class="c s7" style="--i:1"><div class="h">${ic('gauge', 14)}Jetzt<span class="r">Außen · Innen</span></div><div class="grs">
        ${this._gring(t == null ? 0 : clamp((t + 10) / 50, 0, 1), t == null ? '#94a3b8' : tempCol(t), de(t, 1), '°C', 'Außen', feels != null ? 'Gefühlt ' + de(feels, 1) + '°' : '')}
        ${this._gring(hum == null ? 0 : hum / 100, '#38bdf8', de(hum, 0), '%', 'Luftfeuchte', dew != null ? 'Taupunkt ' + de(dew, 1) + '°' : '')}
        ${this._gring(spd == null ? 0 : clamp(spd / 60, 0, 1), '#5eead4', de(spd, 1), 'km/h', 'Wind', dTxt0)}
        ${this._gring(inT == null ? 0 : clamp((inT - 5) / 30, 0, 1), inT == null ? '#94a3b8' : tempCol(inT), de(inT, 1), '°C', inR.length > 1 ? 'Innen Ø' : 'Innen', inH != null ? 'ohne Bad · ' + de(inH, 0) + ' %' : 'ohne Bad')}</div>
        ${inR.length ? `<div class="ins">${inR.map(r => `<div class="inc"><span class="n">${ic('home', 14)}${esc(r[3] || this._name(r[0]).replace(/^HP2550A_Pro_V[\d.]+\s*/i, '') || 'Innen')}</span><b>${de(this._num(r[0]), 1)}°</b><span class="hm">${this._num(r[1]) != null ? de(this._num(r[1]), 0) + ' %' : ''}</span></div>`).join('')}</div>` : ''}</div>`;
    const sunc = `<div class="c s4" style="--i:2"><div class="h">${ic('sun', 14)}Sonne &amp; Licht<span class="r" style="color:${uvC}">UV ${uv != null ? de(uv, 0) : '–'} · ${uvL || '–'}</span></div>${this._sunArc()}
        <div class="dg" style="grid-template-columns:1fr 1fr;margin-top:10px">${this._tile(T(sol, 0, 'W/m²'), 'Strahlung', 'sun')}${this._tile(lux == null ? '–' : lux >= 1000 ? de(lux / 1000, 1) + '<small class="u">klx</small>' : de(lux, 0) + '<small class="u">lx</small>', 'Helligkeit', 'bulb')}</div></div>`;
    const rr = [['Stunde', 'rainHour'], ['Heute', 'dayRain'], ['Woche', 'rainWeek'], ['Monat', 'rainMonth'], ['Jahr', 'rainYear']].map(r => [r[0], this._sv(r[1])]), rmax = Math.max(...rr.map(r => r[1] ?? 0), 1);
    const rate = this._sv('rainRate') || 0;
    const rain = `<div class="c s4" style="--i:3"><div class="h">${ic('rain', 14)}Regen<span class="r">${rate > 0 ? 'Es regnet' : 'Trocken'}</span></div>
        <div class="rrt"><div><div class="big" style="font-size:40px">${T(rate, 1)}</div><div class="l" style="font-size:12px;color:var(--tx2);margin-top:4px">mm/h · Rate</div></div><div><div class="big" style="font-size:40px">${T(this._sv('rainEvent') ?? 0, 1)}</div><div class="l" style="font-size:12px;color:var(--tx2);margin-top:4px">mm · Ereignis</div></div></div>
        ${rr.map(r => `<div class="rrow"><span>${r[0]}</span><div class="pc2" style="width:auto;flex:1"><i style="width:${clamp((r[1] ?? 0) / rmax * 100, r[1] ? 3 : 0, 100)}%;background:linear-gradient(90deg,#38bdf8,#818cf8)"></i></div><b>${r[1] != null ? de(r[1], r[0] === 'Jahr' ? 0 : 1) + ' mm' : '–'}</b></div>`).join('')}${r7 ? `<div class="r7h">Letzte 7 Tage</div><div class="r7">${r7.map(d => `<div><b>${d.v >= 0.05 ? de(d.v, 1) : ''}</b><i style="height:${Math.max(d.v >= 0.05 ? 4 : 2, d.v / Math.max(...r7.map(x => x.v), 1) * 38).toFixed(0)}px"></i><span>${d.d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '')}</span></div>`).join('')}</div>` : ''}</div>`;
    const dT = dP == null ? '' : Math.abs(dP) < 1 ? 'Stabil' : dP > 0 ? 'Steigend' : 'Fallend';
    const d3 = hp.length > 12 ? hp[hp.length - 1] - hp[hp.length - 10] : null;
    const pTxt = d3 == null ? '' : d3 <= -3 ? 'Druck fällt schnell – Sturm oder Unwetter möglich' : d3 <= -1 ? 'Druck fällt – Wetter wird unbeständiger' : d3 >= 3 ? 'Druck steigt schnell – rasche Besserung' : d3 >= 1 ? 'Druck steigt – Wetter beruhigt sich' : 'Druck stabil – kaum Änderung';
    const press = `<div class="c s4" style="--i:4"><div class="h">${ic('radar', 14)}Luftdruck<span class="r">${dT ? dT + ' · ' + (dP > 0 ? '+' : '') + de(dP, 1) + ' hPa' : ''}</span></div><div class="big" style="font-size:40px;margin-bottom:6px">${T(this._sv('press'), 1, 'hPa')}</div>${this._chart([{ e: st.press, name: 'Luftdruck', color: '#a78bfa' }], { h: 140, dec: 0 })}${pTxt ? `<div class="card-note" style="margin-top:8px">${pTxt} <small>(3 h: ${d3 > 0 ? '+' : ''}${de(d3, 1)} hPa)</small></div>` : ''}</div>`;
    const mgS = this._s(st.maxGust), gT = mgS && (this._sv('maxGust') || 0) > 0 && new Date(mgS.last_changed).toDateString() === new Date().toDateString() ? ' · ' + hhmm(mgS.last_changed) : '';
    const wind = `<div class="c s4" style="--i:6"><div class="h">${ic('wind', 14)}Wind</div>${this._compass({ ...w, wind: spd })}<div class="dg" style="margin-top:12px;grid-template-columns:1fr 1fr">${this._tile(T(this._sv('gust'), 0, 'km/h'), 'Böe jetzt', 'wind')}${this._tile(T(this._sv('maxGust'), 0, 'km/h'), (gT ? 'Max. Böe' + gT : 'Stärkste heute'), 'wind')}</div></div>`;
    const ls = this._val(st.lastStrike), dist = this._sv('strikeDist'), recent = okv(ls) && Date.now() - new Date(ls).getTime() < 90 * 6e4;
    const bolt = `<div class="c s4" style="--i:7"><div class="h">${ic('bolt', 14)}Blitze<span class="r" style="${recent ? 'color:var(--warm)' : ''}">${recent ? 'Aktiv in der Nähe' : 'Ruhig'}</span></div><div class="dg" style="grid-template-columns:1fr 1fr">${this._tile(T(this._sv('strikes'), 0), 'Heute', 'bolt')}${this._tile(T(dist, 0, 'km'), 'Entfernung', 'radar')}</div>${okv(ls) ? `<div class="card-note" style="margin-top:8px">Letzter Blitz: ${this._rel(ls)}</div>` : ''}</div>`;
    const hx = this._sv('humidex'), hxF = hx == null ? null : clamp((hx - 10) / 40, 0, 1);
    const hband = hxF == null ? '' : `<div class="hb"><div class="hbt"><i style="left:${(hxF * 100).toFixed(1)}%"></i></div><div class="hbl"><span>Kühl</span><span>Angenehm</span><span>Schwül</span><span>Hitze</span><span>Gefahr</span></div></div>`;
    const heat = `<div class="c s4" style="--i:8"><div class="h">${ic('flame', 14)}Hitze &amp; Komfort<span class="r">${esc(this._enum('humidexL') || '')}</span></div>${hband}<div class="dg heatg" style="margin-top:12px">${this._tile(T(feels, 1, '°'), 'Gefühlt', 'thermo')}${this._tile(T(this._sv('humidex'), 1, '°'), 'Humidex', 'sun')}${this._tile(T(this._sv('heat'), 1, '°'), 'Hitzeindex', 'flame')}</div></div>`;
    const bat = st.batteryPct.filter(e => this._s(e) && okv(this._val(e))).map(e => `<span class="bch"><i style="background:${this._num(e) < 25 ? '#fb7185' : '#34d399'}"></i>${esc(this._clean(this._name(e)).replace(/^HP2550A_Pro_V[\d.]+\s*/i, ''))} <b>${de(this._num(e), 0)} %</b></span>`);
    const bin = st.batteryBin.filter(e => this._s(e) && okv(this._val(e))).map(e => `<span class="bch"><i style="background:${this._val(e) === 'on' ? '#fb7185' : '#34d399'}"></i>${esc(this._name(e).replace(/^HP2550A_Pro_V[\d.]+\s*/i, ''))} <b>${this._val(e) === 'on' ? 'schwach' : 'OK'}</b></span>`);
    const sens = `<div class="c s4" style="--i:9"><div class="h">${ic('battery', 14)}Sensor-Batterien</div><div class="bchs">${bat.concat(bin).join('') || '<div class="empty">Keine Daten</div>'}</div></div>`;
    return `<div class="vh"><div><h1>Wetter</h1><p>${esc(st.name)}${upd && this._rel(upd) !== '–' ? ' · ' + this._rel(upd) : ''}</p></div>${this._seg()}</div>
      <div class="bento">${hero}${rings}${sunc}${rain}${press}
        <div class="c s8" style="--i:5"><div class="h">${ic('thermo', 14)}Temperatur &amp; Luftfeuchte<span class="r">24 h</span></div>${this._trend({ id: 'stn', temp: st.temp, hum: st.hum }, '#fb923c', { bare: true, h: 170 })}</div>
        ${wind}${heat}${bolt}${sens}</div>`;
  }

  /* ───────────── Sheets ───────────── */
  _sBat() {
    const B = this._batteries();
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('battery', 24)}</div><div><h2>Batterien</h2><p>${B.low.length ? B.low.length + ' schwach · ' : ''}${B.all.length} Geräte</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      ${B.low.length ? `<div class="lab2">SCHWACH · ${B.low.length}</div>${B.low.map(b => this._batRow(b)).join('')}` : '<div class="empty">✨ Alle Batterien sind in Ordnung</div>'}
      ${B.all.length > B.low.length ? `<div class="lab2">OKAY · ${B.all.length - B.low.length}</div>${B.all.filter(b => b.v > this._c.batteryLow).map(b => this._batRow(b)).join('')}` : ''}`;
  }
  _sDoors() {
    const K = this._contacts(), closed = K.all.filter(k => !k.open), nw = K.all.filter(k => !k.door).length, nd = K.all.length - nw, ow = K.open.filter(k => !k.door).length, od = K.open.length - ow;
    const tile = k => `<div class="ct ${k.open ? 'open' : ''}" data-act="more" data-e="${k.e}"><div class="bub">${ic(k.door ? 'door' : 'window', k.open ? 22 : 19)}</div><div class="tx"><div class="n">${esc(k.n)}</div><div class="s">${k.open ? 'offen' + (k.since && this._rel(k.since) !== '–' ? ' · ' + this._rel(k.since).replace('vor ', 'seit ').replace('gerade eben', 'gerade eben') : '') : 'zu'}</div></div></div>`;
    const part = (n, w, d) => n ? `${w ? `<span><b>${w}</b> ${w === 1 ? 'Fenster' : 'Fenster'}</span>` : ''}${d ? `<span><b>${d}</b> ${d === 1 ? 'Tür' : 'Türen'}</span>` : ''}` : '';
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('window', 24)}</div><div><h2>Fenster &amp; Türen</h2><p>${K.open.length ? K.open.length + ' von ' + K.all.length + ' offen' : 'Alles geschlossen'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="sum2"><div class="sbig cs ${K.open.length ? '' : 'ok'}">${K.open.length ? `<div class="big">${K.open.length}</div><span>von ${K.all.length} offen</span>` : `<span class="okl">${ic('check', 22)}Alles geschlossen</span>`}</div>
        <div class="cbox">${K.open.length ? part(1, ow, od) || '' : part(1, nw, nd)}<small>${K.open.length ? 'jetzt offen' : 'Kontakte gesamt'}</small></div></div>
      ${K.open.length ? `<div class="lab2">OFFEN · ${K.open.length}</div><div class="lg">${K.open.map(tile).join('')}</div>` : ''}
      ${closed.length ? `<div class="lab2">GESCHLOSSEN · ${closed.length}</div><div class="lg ctg">${closed.map(tile).join('')}</div>` : ''}`;
  }
  _sLights() {
    const ls = this._lights(), on = ls.filter(e => this._val(e) === 'on'), off = ls.filter(e => this._val(e) !== 'on');
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('bulb', 24)}</div><div><h2>Lichter</h2><p>${on.length} von ${ls.length} eingeschaltet</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="sum2"><div class="sbig"><div class="big">${on.length}</div><span>von ${ls.length} Lichtern an</span></div><button class="alloff" data-act="alloff">${ic('power', 22)}${this._armed ? 'Sicher?' : 'Alle aus'}</button></div>
      ${this._lsHouse()}
      <div class="lab2">EINGESCHALTET · ${on.length}</div>${on.length ? `<div class="lg">${on.map(e => this._lightTile(e)).join('')}</div>` : '<div class="empty">✨ Alle Lichter sind aus</div>'}
      <div class="lab2">AUSGESCHALTET · ${off.length}</div>${off.length ? `<div class="lg">${off.map(e => this._lightTile(e)).join('')}</div>` : '<div class="empty">💡 Alle Lichter sind an</div>'}`;
  }
  _roomVent(r) {
    const V = this._ventData(), x = V.rooms.find(q => this._roomByName(q.name)?.id === r.id);
    if (!x) return '';
    const live = x.laeuft || (x.lueften && !x.pausiert);
    return `<div class="vr tap" style="margin-top:8px" data-act="vroom" data-e="${x?.entity_id || ''}"><div class="ico" style="${live ? 'color:#7dd3fc;background:rgba(56,189,248,.18)' : ''}">${ic('wind', 19)}</div><div><div class="t">${x.laeuft ? 'Lüftet gerade' : live ? 'Jetzt lüften' : x.lueften ? 'Später lüften' : 'Lüften nicht nötig'}</div><div class="s">${esc(x.empfehlung || '')}</div></div><div class="m">${x.minuten ? x.minuten + ' Min.' : ''}<small>Smart Ventilation</small></div></div>`;
  }
  /* Medien-Fähigkeiten nach HA-supported_features (PAUSE=1, VOLUME_SET=4, STOP=4096, VOLUME_STEP=1024, PLAY=16384) */
  _mpCaps(e) {
    const f = this._attr(e, 'supported_features') || 0;
    return { pause: !!(f & 1), play: !!(f & 16384), stop: !!(f & 4096), vol: !!(f & (4 | 1024)), pp: !!(f & 1) && !!(f & 16384) };
  }
  _mpBtns(e, pl) {
    const c = this._mpCaps(e), b = (s, ico, l, main) => `<button class="mpb${main ? ' main' : ''}" data-act="mp" data-e="${e}" data-s="${s}" aria-label="${l}">${ic(ico, 18)}</button>`;
    let main = '';
    if (pl) main = c.pause ? b('media_pause', 'pause', 'Pause', 1) : c.stop ? b('media_stop', 'close', 'Stopp', 1) : '';
    else if (c.play) main = b('media_play', 'play', 'Wiedergabe', 1);
    return (c.vol ? b('volume_down', 'minus', 'Leiser') : '') + main + (c.vol ? b('volume_up', 'plus', 'Lauter') : '');
  }
  _sRoom(r) {
    const I = this._room(r), cl = I.cl, heat = I.act === 'heating', off = I.mode === 'off', auto = !off && I.dh?.auto;
    const rank = { playing: 0, paused: 1, buffering: 1, idle: 2, on: 3, standby: 4, off: 5 }, groups = new Map();
    (r.media || []).forEach((item, gi) => {
      for (const e of (Array.isArray(item) ? item : [item])) {
        const s = this._s(e); if (!s || s.state === 'unavailable') continue;
        const k = Array.isArray(item) ? 'g' + gi : 'n:' + (s.attributes.friendly_name || e);
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(e);
      }
    });
    // pro Gerät den Eintrag mit dem größten Funktionsumfang (Play/Pause) nehmen, danach den aktivsten Zustand
    const score = e => (this._mpCaps(e).pp ? 0 : 20) + (rank[this._val(e)] ?? 9);
    const seenM = new Map([...groups].map(([k, l]) => [k, l.slice().sort((a, b) => score(a) - score(b))[0]]));
    const media = [...seenM.values()].map(e => {
      const s = this._s(e), st = s.state, t = s.attributes.media_title, live = ['playing', 'paused', 'idle', 'on', 'standby', 'buffering'].includes(st), pl = st === 'playing';
      return `<div class="xr mpr"><div class="ico" style="${pl ? 'background:rgba(94,234,212,.2);color:#5eead4' : ''}">${ic(/tv/.test(e) ? 'tv' : 'play', 19)}</div><div class="grow" data-act="more" data-e="${e}"><div class="t">${esc(s.attributes.friendly_name || e)}</div><div class="s">${esc(t || ({ playing: 'Spielt', paused: 'Pausiert', idle: 'Bereit', off: 'Aus', standby: 'Standby', on: 'An' })[st] || st)}</div></div>
        ${live ? this._mpBtns(e, pl) : ''}</div>`;
    }).join('');
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic(r.icon, 24)}</div><div><h2>${esc(r.name)}</h2><p>${I.temp != null ? de(I.temp) + ' °C' : ''}${I.hum != null ? ' · ' + de(I.hum, 0) + ' % Luftfeuchte' : ''}${I.open ? ' · Fenster offen' : ''}${I.stale != null ? ` · <span class="stl">Sensor seit ${this._agoTxt(I.stale)} ohne Meldung</span>` : ''}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      ${cl ? `<div class="sctl"><div class="htap" data-act="heat" data-room="${r.id}" role="button" aria-label="Heizung öffnen">${off ? `<div class="big" style="font-size:46px">Aus</div>` : `<div class="big">${de(I.target)}<small class="u">°</small></div>`}<div class="l">${off ? 'Heizung ist ausgeschaltet' : auto ? 'Automatik' + (I.dh.label ? ' · ' + esc(I.dh.label) : '') : heat ? 'Heizt auf Zieltemperatur' : 'Zieltemperatur'}<span class="hmore">Heizung ${ic('chevron', 12)}</span></div></div>
        <div style="display:flex;gap:10px;align-items:center">${off ? `<button class="qb on" data-act="hvac" data-e="${r.climate}">${ic('power', 16)}Einschalten</button>` : auto ? `<button class="rbn" style="color:#fb923c;background:rgba(251,146,60,.2)" data-act="hvac" data-e="${r.climate}">${ic('power', 20)}</button>` : `<button class="rbn" data-act="temp" data-e="${r.climate}" data-d="-0.5">${ic('minus', 22)}</button><button class="rbn" data-act="temp" data-e="${r.climate}" data-d="0.5">${ic('plus', 22)}</button><button class="rbn" style="color:#fb923c;background:rgba(251,146,60,.2)" data-act="hvac" data-e="${r.climate}">${ic('power', 20)}</button>`}</div></div>` : ''}
      ${this._humHint(r, I)}${this._trend(r, I.temp != null ? tempCol(I.temp) : '#fb923c')}
      ${this._roomVent(r)}
      ${this._lsCard(r)}
      ${I.lights.length ? `<div class="lab2">LICHTER · ${I.on.length}/${I.lights.length}</div><div class="lg">${I.lights.map(e => this._lightTile(e)).join('')}</div>` : ''}
      ${media ? `<div class="lab2">MEDIEN</div><div class="mcol">${media}</div>` : ''}`;
  }

  /* ───────────── v5: Theme ───────────── */
  _isLight() {
    const p = this._themePref || this._c?.theme || 'dark';
    if (p === 'light') return true;
    if (p === 'auto') return this._h?.themes?.darkMode === false;
    return false;
  }
  _applyTheme() {
    const l = this._isLight(); this._light = l;
    WH = l ? '15,23,42' : '255,255,255'; FG = l ? '#334155' : '#fff';
    if (this._app) this._app.classList.toggle('light', l);
    this._xmasApply();
  }

  /* ───────────── v5: Müll ───────────── */
  _waste() {
    const s = this._s(this._c.extras.waste); if (!s) return null;
    const N = this._c.wasteNames, t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const list = [];
    for (const k in N) {
      const v = s.attributes[k]; if (!v) continue;
      const d = new Date(String(v).slice(0, 10) + 'T00:00:00'); if (isNaN(d)) continue;
      const days = Math.round((d - t0) / 864e5);
      if (days >= 0) list.push({ k, name: N[k][0], col: N[k][1], d, days });
    }
    return list.sort((a, b) => a.days - b.days);
  }
  _sWaste() {
    const WL = this._waste() || [], ico = { papier: 'news', gelbe_tonne: 'recycle', biomuell: 'flower', restmuell: 'trash', schadstoffe: 'truck' };
    const rgb = hex => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return '148,163,184'; const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); };
    const rel = x => x.days === 0 ? 'Heute' : x.days === 1 ? 'Morgen' : `in ${x.days} Tagen`;
    const dt = x => x.d.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
    const head = `<div class="grab"></div><div class="sh"><div class="ico">${ic('trash', 24)}</div><div><h2>Abfallkalender</h2><p>${WL.length ? 'Nächste Abholung: ' + (WL[0].days === 0 ? 'heute' : WL[0].days === 1 ? 'morgen' : 'in ' + WL[0].days + ' Tagen') : 'Keine Termine bekannt'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    if (!WL.length) return head + `<div class="empty">🗑️ Keine kommenden Abholtermine gefunden${this._s(this._c.extras.waste) ? '' : ' (Sensor ' + esc(this._c.extras.waste) + ' fehlt)'}</div>`;
    const nx = WL.filter(x => x.days === WL[0].days), tip = WL[0].days === 1 ? 'Tonne heute Abend rausstellen.' : WL[0].days === 0 ? 'Heute ist Abholung – Tonne sollte draußen stehen.' : '';
    const hero = WL[0].days <= 1 ? `<div class="big sm">${WL[0].days === 0 ? 'Heute' : 'Morgen'}</div><span>${esc(nx.map(x => x.name).join(' + '))}</span>` : `<div class="big">${WL[0].days}</div><span>Tage bis ${esc(nx.map(x => x.name).join(' + '))}</span>`;
    const card = x => `<div class="wc ${x.days === WL[0].days ? 'nx' : ''}" style="--c:${rgb(x.col)}"><div class="bub">${ic(ico[x.k] || 'trash', 24)}</div><div class="tx"><div class="n">${esc(x.name)}</div><div class="s">${dt(x)}${x.days <= 1 ? '' : ' · ' + rel(x)}</div></div>${x.days <= 1 ? `<div class="bd">${x.days === 0 ? 'Heute' : 'Morgen'}</div>` : ''}</div>`;
    return head + `<div class="sum2"><div class="sbig wh" style="--c:${rgb(WL[0].col)}">${hero}</div><div class="cbox"><b>${dt(WL[0])}</b><small>nächster Termin</small></div></div>
      ${tip ? `<div class="card-note" style="margin-top:4px">${tip}</div>` : ''}
      <div class="lab2">ALLE TERMINE · ${WL.length}</div><div class="wl">${WL.map(card).join('')}</div>`;
  }
  _dayName(d) { const t0 = new Date(); t0.setHours(0, 0, 0, 0); const x = new Date(d); x.setHours(0, 0, 0, 0); const n = Math.round((x - t0) / 864e5); return n <= 0 ? 'Heute' : n === 1 ? 'Morgen' : x.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' }); }
  _dayTxt(x) { return x.days === 0 ? 'Heute' : x.days === 1 ? 'Morgen' : x.d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' }); }

  /* ───────────── v5: Schnellaktionen ───────────── */
  _quick() {
    const q = this._quickList().filter(x => x[0].startsWith('builtin:') || this._s(x[0])), TG = /^(light|switch|input_boolean|fan)\./;
    return `<div class="qa">${q.map(x => `<button class="qp${TG.test(x[0]) && this._val(x[0]) === 'on' ? ' on' : ''}" data-act="quick" data-e="${esc(x[0])}" title="${esc(x[1])}">${ic(x[2] || 'sparkle', 16)}<span>${esc(x[1])}</span></button>`).join('')}<button class="qp qe" data-act="qedit" aria-label="Schnellaktionen anpinnen oder bearbeiten">${ic(q.length ? 'plus' : 'sparkle', 16)}${q.length ? '' : '<span>Schnellaktionen anpinnen</span>'}</button></div>`;
  }
  _quickRun(e) {
    const h = this._h;
    if (e === 'builtin:goodnight') {
      const on = this._lightsOn().filter(l => l !== this._c.printer.light), open = this._openRooms();
      if (on.length) h.callService('light', 'turn_off', { entity_id: on });
      this._toast(`Gute Nacht 🌙 · ${on.length ? on.length + (on.length === 1 ? ' Licht aus' : ' Lichter aus') : 'alle Lichter aus'}${open.length ? ' · Fenster offen: ' + open.join(', ') : ' · alle Fenster zu'}`, open.length ? 5200 : 3200);
      return;
    }
    const d = dom(e), nm = this._name(e);
    if (d === 'button' || d === 'input_button') h.callService(d, 'press', { entity_id: e });
    else if (['light', 'switch', 'input_boolean', 'fan', 'humidifier'].includes(d)) { const on = this._val(e) === 'on'; h.callService(d, on ? 'turn_off' : 'turn_on', { entity_id: e }); this._toast(nm + (on ? ' aus' : ' an')); return; }
    else if (d === 'cover') h.callService('cover', 'toggle', { entity_id: e });
    else if (d === 'automation') h.callService('automation', 'trigger', { entity_id: e });
    else h.callService(d, 'turn_on', { entity_id: e });
    this._toast(nm + ' ausgeführt');
  }

  /* ───────────── v5: Systemstatus ───────────── */
  async _loadSys(force) {
    if (this._sysB || (!force && this._sys && Date.now() - this._sys.t < 3e5)) return;
    this._sysB = true;
    let issues = [];
    try { const r = await this._h.callWS({ type: 'repairs/list_issues' }); issues = (r?.issues || []).filter(i => !i.ignored); } catch (e) { issues = []; }
    this._sys = { t: Date.now(), issues };
    this._sysB = false;
    this._renderSoon();
  }
  /* Geräte-Check: eingetragene Entitäten, die es in Home Assistant nicht (mehr) gibt – umbenannt oder gelöscht.
     Ohne diese Prüfung verschwinden Räume, Lichter oder Thermostate still aus dem Dashboard. */
  _missing() {
    const h = this._h; if (!h) return [];
    const n = Object.keys(h.states).length;
    if (this._missC && this._missC.n === n && this._missC.w === this._watch.length && Date.now() - this._missC.t < 6e4) return this._missC.v;
    const v = n ? this._watch.filter(e => /^[a-z_]+\.[a-z0-9_]*[a-z0-9]$/.test(e) && !e.startsWith('builtin') && !(e in h.states) && !this._autoRepl?.has(e)) : [];
    this._missC = { n, w: this._watch.length, t: Date.now(), v };
    return v;
  }
  _sysData() {
    const h = this._h, crit = new Set(this._c.critical), ig = this._c.ignore || [], ups = [], cr = [], other = {}, plat = {};
    for (const k in h.states) {
      if (ig.some(x => k.includes(x))) continue;
      const s = h.states[k], d = dom(k);
      if (d === 'update') { if (s.state === 'on') ups.push({ e: k, n: this._name(k).replace(/\s*(Update|update)$/, ''), cur: s.attributes.installed_version, lat: s.attributes.latest_version }); continue; }
      if (s.state !== 'unavailable') continue;
      const pl = h.entities?.[k]?.platform || '–'; plat[pl] = (plat[pl] || 0) + 1;
      if (crit.has(d)) cr.push(k); else other[d] = (other[d] || 0) + 1;
    }
    cr.sort((a, b) => this._name(a).localeCompare(this._name(b), 'de'));
    const iss = this._sys?.issues || [], nOther = Object.values(other).reduce((a, b) => a + b, 0);
    const bad = iss.some(i => i.severity === 'critical' || i.severity === 'error');
    const lvl = bad ? 'bad' : (ups.length || iss.length || cr.length) ? 'warn' : 'ok';
    const miss = this._missing();
    return { ups, cr, other, nOther, iss, lvl: lvl === 'ok' && miss.length ? 'warn' : lvl, plat, miss };
  }
  _sysRow() {
    const D = this._sysData(), parts = [];
    if (D.miss.length) parts.push(`${D.miss.length} Gerät${D.miss.length === 1 ? '' : 'e'} fehl${D.miss.length === 1 ? 't' : 'en'}`);
    if (D.cr.length) parts.push(`${D.cr.length} Gerät${D.cr.length === 1 ? '' : 'e'} offline`);
    if (D.iss.length) parts.push(`${D.iss.length} Reparatur${D.iss.length === 1 ? '' : 'en'}`);
    if (D.ups.length) parts.push(`${D.ups.length} Update${D.ups.length === 1 ? '' : 's'}`);
    const B = this._backup(), F = this._filters().filter(x => x.due);
    if (B && B.lvl !== 'ok' && !B.running) parts.unshift(B.txt);
    if (F.length) parts.push(`${F.length} Filter ${F.length === 1 ? 'fällig' : 'fällig'}`);
    const tail = D.nOther ? ` · ${D.nOther} weitere inaktiv` : '';
    const lvl = D.lvl === 'bad' || (B && B.lvl === 'bad') ? 'bad' : D.lvl === 'warn' || (B && B.lvl === 'warn') || F.length ? 'warn' : 'ok';
    const col = lvl === 'bad' ? '#fb7185' : lvl === 'warn' ? '#fbbf24' : '#34d399';
    return `<button class="xr" data-act="sys"><div class="ico" style="color:${col};background:${col}22">${ic(lvl === 'ok' ? 'check' : 'wrench', 19)}</div><div><div class="t">System</div><div class="s">${esc((parts.length ? parts.join(' · ') : 'Alles in Ordnung') + tail)}</div></div><span class="dot" style="background:${col};color:${col}"></span></button>`;
  }
  _sSys() {
    const D = this._sysData();
    const row = (ico, t, s, e, m, col) => `<div class="vr ${e ? 'tap' : ''}" ${e ? `data-act="more" data-e="${esc(e)}"` : ''}><div class="ico" style="${col ? `color:${col};background:${col}22` : ''}">${ic(ico, 19)}</div><div><div class="t">${esc(t)}</div>${s ? `<div class="s">${esc(s)}</div>` : ''}</div>${m ? `<div class="m">${esc(m)}</div>` : ''}</div>`;
    const prettyIssue = i => String(i.translation_key || i.issue_id || '').replace(/[_\-]+/g, ' ');
    const oth = Object.entries(D.other).sort((a, b) => b[1] - a[1]);
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('wrench', 24)}</div><div><h2>Systemstatus</h2><p>${D.lvl === 'ok' ? 'Alles Wichtige in Ordnung' : 'Es gibt Hinweise'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      ${D.miss.length ? `<div class="lab2">FEHLT IN HOME ASSISTANT · ${D.miss.length}</div>${D.miss.map(e => row('alert', e, 'Im Dashboard eingetragen, in Home Assistant nicht gefunden', '', 'fehlt', '#fbbf24')).join('')}<div class="card-note">Meist umbenannt oder gelöscht. Das Dashboard blendet diese Geräte aus, bis die Entitäts-ID in der Konfiguration angepasst ist.</div>` : `<div class="lab2">GERÄTE-CHECK</div><div class="empty">✨ Alle ${this._watch.filter(e => /^[a-z_]+\.[a-z0-9_]*[a-z0-9]$/.test(e)).length} eingetragenen Geräte gefunden</div>`}
      ${this._bkSection()}${this._fltSection()}
      <div class="lab2">UPDATES · ${D.ups.length}</div>${D.ups.length ? D.ups.map(u => row('refresh', u.n, u.cur && u.lat ? `${u.cur} → ${u.lat}` : '', u.e, 'verfügbar', '#38bdf8')).join('') : '<div class="empty">✨ Alles ist aktuell</div>'}
      <div class="lab2">REPARATUREN · ${D.iss.length}</div>${D.iss.length ? D.iss.map(i => row('alert', (i.domain || 'System') + ' · ' + prettyIssue(i), i.severity ? 'Schwere: ' + i.severity : '', '', '', i.severity === 'warning' ? '#fbbf24' : '#fb7185')).join('') + '<div class="card-note">Details unter Einstellungen › System › Reparaturen</div>' : `<div class="empty">${this._sys ? '✨ Keine offenen Reparaturen' : 'Wird geladen …'}</div>`}
      <div class="lab2">NICHT VERFÜGBAR · WICHTIG · ${D.cr.length}</div>${D.cr.length ? D.cr.map(e => row(dom(e) === 'light' ? 'bulb' : dom(e) === 'climate' ? 'thermo' : 'plug', this._name(e), e, e, 'offline', '#fb7185')).join('') : '<div class="empty">✨ Alle wichtigen Geräte sind erreichbar</div>'}
      ${Object.keys(D.plat).length ? `<div class="lab2">OFFLINE NACH INTEGRATION</div><div class="calf" style="flex-wrap:wrap">${Object.entries(D.plat).sort((a, b) => b[1] - a[1]).map(o => `<button class="on" style="--ec:#fb923c;cursor:default"><i></i>${esc(o[0])} · ${o[1]}</button>`).join('')}</div><div class="card-note">So siehst du, welche Integration die meisten toten Entitäten verursacht – zum Aufräumen unter Einstellungen › Geräte & Dienste.</div>` : ''}
      ${oth.length ? `<div class="lab2">WEITERE NICHT VERFÜGBAR · ${D.nOther}</div><div class="calf" style="flex-wrap:wrap">${oth.map(o => `<button class="on" style="--ec:#94a3b8;cursor:default"><i></i>${esc(o[0])} · ${o[1]}</button>`).join('')}</div>` : ''}`;
  }

  /* ───────────── v5: Strom ───────────── */
  async _loadPower(force) {
    if (this._pwb || (!force && this._pw && Date.now() - this._pw.t < 3e5)) return;
    const ids = this._c.power.devices.map(d => d[1]).filter(e => e && this._s(e));
    if (!ids.length) return;
    this._pwb = true;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    let today = null;
    try {
      const r = await this._h.callWS({ type: 'recorder/statistics_during_period', start_time: t0.toISOString(), statistic_ids: ids, period: 'hour', types: ['change'] });
      today = {}; for (const id of ids) today[id] = (r?.[id] || []).reduce((a, x) => a + (x.change || 0), 0);
    } catch (e) { today = null; }
    this._pw = { t: Date.now(), today: today || {}, ok: !!today };
    this._pwb = false;
    this._renderSoon();
  }
  _powerData() {
    const c = this._c.power, devs = [];
    for (const d of c.devices) {
      if (!this._s(d[0]) && !this._s(d[1])) continue;
      let w = this._num(d[0]); if (w != null && /^kw$/i.test(this._unit(d[0]))) w *= 1000;
      devs.push({ rate: d[0], en: d[1], n: d[2], icon: d[3] || 'plug', w: w ?? 0, kwh: this._pw?.ok ? (this._pw.today[d[1]] ?? null) : null });
    }
    devs.sort((a, b) => b.w - a.w || a.n.localeCompare(b.n, 'de'));
    const total = devs.reduce((a, d) => a + d.w, 0), kwh = this._pw?.ok ? devs.reduce((a, d) => a + (d.kwh || 0), 0) : null;
    const pv = c.pv || {}, pvn = k => (pv[k] && this._s(pv[k])) ? this._num(pv[k]) : null;
    return { devs, total, kwh, pv: { now: pvn('now'), today: pvn('today'), tomorrow: pvn('tomorrow'), remaining: pvn('remaining') } };
  }
  _powerCard(i) {
    const P = this._powerData(); if (!P.devs.length) return '';
    const act = P.devs.filter(d => d.w >= 1).slice(0, 4), mx = Math.max(...act.map(d => d.w), 1);
    const col = P.total > 800 ? '#fb923c' : P.total > 300 ? '#fbbf24' : '#34d399';
    const rows = act.length ? act.map(d => `<div class="bt fi" data-fp="2"><div class="t">${esc(d.n)}</div><div class="pc2"><i style="width:${clamp(d.w / mx * 100, 4, 100)}%;background:${col}"></i></div><b>${de(d.w, 0)} W</b></div>`).join('') : `<div class="okc"><span>${ic('check', 14)}Alle Geräte im Standby</span></div>`;
    return `<div class="c tap" style="--i:${i}" data-act="power"><div class="h">${ic('bolt', 14)}Strom<span class="r">${P.devs.length} Geräte</span></div>
      <div class="pwr"><div class="big" style="font-size:44px;color:${col}">${de(P.total, 0)}<small class="u"> W</small></div><div class="pwk">${P.kwh != null ? `<b>${de(P.kwh, 1)}</b> kWh heute` : 'jetzt gemessen'}</div></div>${rows}
      ${P.pv.today != null ? `<div class="card-note fi" data-fp="4">☀️ Solar-Prognose heute ${de(P.pv.today, 1)} kWh</div>` : '<div class="card-note fi" data-fp="4">tippen für alle Geräte</div>'}</div>`;
  }
  _sPower() {
    const P = this._powerData(), pr = this._price(), rg = this._pwr || 0;
    const pal = ['#fbbf24', '#fb923c', '#38bdf8', '#a78bfa', '#34d399'];
    const top = P.devs.filter(d => d.w >= 1).slice(0, 4);
    const series = (top.length ? top : P.devs.slice(0, 3)).filter(d => this._s(d.rate)).map((d, i) => ({ e: d.rate, name: d.n, color: pal[i % pal.length] }));
    const mx = Math.max(...P.devs.map(d => d.w), 1);
    const cost = pr && P.kwh != null ? de(P.kwh * pr, 2) + ' €' : null;
    const row = d => `<div class="vr tap" data-act="more" data-e="${esc(d.rate)}"><div class="ico" style="${d.w >= 1 ? 'color:#fbbf24;background:rgba(251,191,36,.16)' : ''}">${ic(d.icon, 19)}</div><div><div class="t">${esc(d.n)}</div><div class="pc2" style="margin-top:6px"><i style="width:${d.w >= 1 ? clamp(d.w / mx * 100, 3, 100) : 0}%;background:#fbbf24"></i></div>${d.kwh != null ? `<div class="s">${de(d.kwh, 2)} kWh heute</div>` : ''}</div><div class="m">${de(d.w, 0)} W</div></div>`;
    const pvRow = P.pv.today != null || P.pv.now != null ? `<div class="lab2">SOLAR-PROGNOSE</div><div class="dg">${P.pv.now != null ? `<div class="dt"><div class="v">${de(P.pv.now, 0)}<small class="u">W</small></div><div class="l">${ic('sun', 13)}Jetzt</div></div>` : ''}${P.pv.today != null ? `<div class="dt"><div class="v">${de(P.pv.today, 1)}<small class="u">kWh</small></div><div class="l">${ic('sun', 13)}Heute</div></div>` : ''}${P.pv.remaining != null ? `<div class="dt"><div class="v">${de(P.pv.remaining, 1)}<small class="u">kWh</small></div><div class="l">${ic('sun', 13)}Noch heute</div></div>` : ''}${P.pv.tomorrow != null ? `<div class="dt"><div class="v">${de(P.pv.tomorrow, 1)}<small class="u">kWh</small></div><div class="l">${ic('sun', 13)}Morgen</div></div>` : ''}</div>` : '';
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('bolt', 24)}</div><div><h2>Strom</h2><p>${P.devs.length} gemessene Geräte</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="dg"><div class="dt"><div class="v">${de(P.total, 0)}<small class="u">W</small></div><div class="l">${ic('bolt', 13)}Jetzt</div></div><div class="dt"><div class="v">${P.kwh != null ? de(P.kwh, 1) : '–'}<small class="u">kWh</small></div><div class="l">${ic('clock', 13)}Heute</div></div>${cost ? `<div class="dt"><div class="v">${cost}</div><div class="l">${ic('bolt', 13)}Kosten heute</div></div>` : ''}</div>
      <div class="seg wide" style="margin-top:12px">${[[0, 'Heute'], [7, '7 Tage'], [30, '30 Tage']].map(x => `<button class="${rg === x[0] ? 'on' : ''}" data-act="prange" data-n="${x[0]}">${x[1]}</button>`).join('')}</div>
      ${rg ? this._powerRange(rg) : `${series.length ? `<div class="lab2">VERLAUF · 24 STUNDEN</div>${this._chart(series, { h: 190, dec: 0, unit: ' W' })}` : ''}
      <div class="lab2">GERÄTE</div>${P.devs.map(row).join('')}${pvRow}`}`;
  }

  /* ───────────── v5: Heizungsplan (climate-scheduler-card einbetten) ───────────── */
  _sSched() {
    const D = this._schedD, ids = Object.keys(this._h.states).filter(k => k.startsWith('schedule.'));
    if (!D || Date.now() - D.t > 3e5) this._loadSchedules();
    const meta = new Map((D?.list || []).map(x => [`schedule.${x.id}`, x])), on = ids.filter(k => this._val(k) === 'on').length;
    const TP = this._trvPlans(), nTP = TP.reduce((n, g) => n + g.th.length, 0), tab = !TP.length ? 'ha' : !ids.length ? 'trv' : this._schedTab || 'ha';
    const DAYS = [['monday', 'Mo'], ['tuesday', 'Di'], ['wednesday', 'Mi'], ['thursday', 'Do'], ['friday', 'Fr'], ['saturday', 'Sa'], ['sunday', 'So']];
    const mins = t => { const m = /^(\d+):(\d+)/.exec(t || ''); return m ? (+m[1]) * 60 + (+m[2]) : 0; };
    const nowD = new Date(), todayIdx = (nowD.getDay() + 6) % 7, nowPct = (nowD.getHours() * 60 + nowD.getMinutes()) / 14.4;
    const fmt = iso => { const d = new Date(iso); if (isNaN(d)) return ''; const same = d.toDateString() === nowD.toDateString(); return (same ? '' : d.toLocaleDateString('de-DE', { weekday: 'short' }) + ' ') + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); };
    const card = k => {
      const s = this._s(k), a = s.attributes || {}, m = meta.get(k), act = s.state === 'on', ne = a.next_event ? fmt(a.next_event) : '';
      const week = m ? `<div class="swk">${DAYS.map(([d, l], di) => `<div class="swr ${di === todayIdx ? 'td' : ''}"><span>${l}</span><div class="swt">${(m[d] || []).map(b => { const f = mins(b.from), t = Math.min(mins(b.to) || 1440, 1440); return `<i style="left:${(f / 14.4).toFixed(2)}%;width:${Math.max((t - f) / 14.4, .6).toFixed(2)}%"></i>`; }).join('')}${di === todayIdx ? `<b style="left:${nowPct.toFixed(2)}%"></b>` : ''}</div></div>`).join('')}<div class="swa"><span></span><div><em>0</em><em>6</em><em>12</em><em>18</em><em>24</em></div></div></div>` : '';
      return `<div class="sch ${act ? 'on' : ''}"><div class="sht" data-act="more" data-e="${k}"><div class="ico">${ic('clock', 19)}</div><div class="tx"><div class="n">${esc(m?.name || a.friendly_name || this._name(k))}</div><div class="s">${ne ? (act ? 'Aktiv bis ' : 'Nächster Start ') + ne : (act ? 'Gerade aktiv' : 'Kein Termin geplant')}</div></div><div class="bd ${act ? '' : 'off'}">${act ? 'Aktiv' : 'Pause'}</div></div>${week}</div>`;
    };
    // pz43: Zeitleiste aller Räume der Dynamischen Heizungssteuerung (Tagesplan, nächste 24 Stunden)
    const tl = this._c.rooms.map(r => { const X = r.heat?.status && this._dhX(r.heat.status), d = X?.day && this._s(X.day), bar = d && this._dayBar(d.attributes?.segments, { small: true }); if (!bar) return ''; const sel = this._val(X.mode);
      return `<div class="hdr" data-act="heat" data-room="${r.id}"><div class="n">${esc(r.name)}<small>${esc(okv(sel) ? sel : '')}</small></div>${bar}</div>`; }).join('');
    const tlb = tl ? `<div class="lab2">ALLE RÄUME · NÄCHSTE 24 H</div><div class="hplc">${tl}<div class="hplg"><span><i class="hplk comfort"></i>Komfort</span><span><i class="hplk preheat"></i>Vorheizen</span><span><i class="hplk eco"></i>Eco</span></div></div>` : '';
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('clock', 24)}</div><div><h2>Heizungsplan</h2><p>${ids.length ? ids.length + ' Zeitpläne · ' + on + ' gerade aktiv' : 'Keine Zeitpläne gefunden'}${nTP ? ' · ' + nTP + ' Thermostat-Pläne' : ''}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      ${tlb}${TP.length && ids.length ? `<div class="seg wide" style="margin:6px 0 14px">${[['ha', 'Home Assistant · ' + ids.length], ['trv', 'Im Thermostat · ' + nTP]].map(x => `<button class="${tab === x[0] ? 'on' : ''}" data-act="schedtab" data-m="${x[0]}">${x[1]}</button>`).join('')}</div>` : ''}
      ${tab === 'trv' ? '' : ids.length ? `<div class="sl">${ids.sort((a, b) => (this._val(b) === 'on') - (this._val(a) === 'on') || this._name(a).localeCompare(this._name(b), 'de')).map(card).join('')}</div>` : `<div class="empty">🗓️ Es gibt noch keine Zeitpläne.<br><small>Lege unter Einstellungen → Geräte &amp; Dienste → Helfer einen „Zeitplan“ an.</small></div>`}
      ${TP.length && tab !== 'ha' ? `<div class="sl">${TP.map(g => this._trvCard(g)).join('')}</div>
      <div class="card-note">Diese Wochenpläne liegen direkt in den Heizkörperthermostaten. Sie greifen nur, wenn das Thermostat auf Automatik steht („Plan aktiv“). Steht es auf „manuell“, regelt Home Assistant die Temperatur.</div>` : ''}`;
  }
  async _loadSchedules() {
    if (this._scB) return; this._scB = true;
    let list = []; try { list = await this._h.callWS({ type: 'schedule/list' }); } catch (e) { list = []; }
    this._schedD = { t: Date.now(), list: Array.isArray(list) ? list : [] }; this._scB = false;
    if (this._sheet && this._sheet.t === 'sched') this._renderSheet();
  }
  _mountSched() {}
  /* pz16: Wochenpläne, die direkt in den Heizkörperthermostaten liegen (text.*_schedule_settings bzw. text.*_schedule_<wochentag>) */
  _trvPlans() {
    const S = this._h.states, E = this._h.entities || {}, Dv = this._h.devices || {}, A = this._h.areas || {}, by = new Map();
    const WD = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'], SH = { mon: 'Mo', tue: 'Di', wed: 'Mi', thu: 'Do', fri: 'Fr', sat: 'Sa', sun: 'So' }, ORD = Object.keys(SH);
    for (const k in S) {
      if (!k.startsWith('text.')) continue;
      const m = /_schedule_(settings|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/.exec(k); if (!m || !okv(S[k].state) || !S[k].state.trim()) continue;
      const did = E[k]?.device_id || k.slice(5).replace(/_schedule_.*$/, '');
      if (!by.has(did)) by.set(did, { did, days: {}, set: null, ref: k });
      const g = by.get(did); if (m[1] === 'settings') g.set = S[k].state.trim(); else g.days[m[1]] = S[k].state.trim();
    }
    const pts = (str, re) => str.split(re === 1 ? /\|/ : /\s+/).map(p => /^(\d{1,2}):(\d{2})[\/,](-?\d+(?:\.\d+)?)$/.exec(p.trim())).filter(Boolean).map(x => ({ m: Math.min(+x[1] * 60 + +x[2], 1440), t: +x[3] })).sort((a, b) => a.m - b.m);
    const segs = (P, carry) => {
      if (!P.length) return []; const out = [], c0 = carry ?? P[P.length - 1].t, add = (f, to, t) => { const l = out[out.length - 1]; if (l && l.t === t && l.to === f) l.to = to; else out.push({ f, to, t }); };
      if (P[0].m > 0) add(0, P[0].m, c0); P.forEach((p, i) => { const to = i + 1 < P.length ? P[i + 1].m : 1440; if (to > p.m) add(p.m, to, p.t); }); return out;
    };
    const dayLbl = spec => { const d = spec.split(',').map(x => x.trim().slice(0, 3).toLowerCase()).filter(x => SH[x]).sort((a, b) => ORD.indexOf(a) - ORD.indexOf(b)); if (!d.length) return ''; const runs = []; d.forEach(x => { const r = runs[runs.length - 1]; if (r && ORD.indexOf(x) === ORD.indexOf(r[r.length - 1]) + 1) r.push(x); else runs.push([x]); }); return runs.map(r => r.length > 2 ? SH[r[0]] + '–' + SH[r[r.length - 1]] : r.map(x => SH[x]).join(', ')).join(', '); };
    const out = [];
    for (const g of by.values()) {
      const cl = Object.keys(S).find(x => x.startsWith('climate.') && E[x]?.device_id && E[x].device_id === g.did);
      const dev = Dv[g.did], ca = cl ? S[cl].attributes || {} : {};
      const name = (dev && (dev.name_by_user || dev.name)) || ca.friendly_name || (S[g.ref].attributes.friendly_name || '').replace(/\s*Schedule.*$/i, '') || g.ref;
      const area = A[(cl && E[cl]?.area_id) || dev?.area_id]?.name || '';
      const pm = String(ca.preset_mode || '').toLowerCase(), active = cl ? (['auto', 'schedule', 'program', 'programme'].includes(pm) || this._val(cl) === 'auto') : null;
      let rows, key;
      if (WD.some(d => g.days[d])) {
        let carry = null; for (let k = 6; k >= 0 && carry == null; k--) { const P = pts(g.days[WD[k]] || '', 0); if (P.length) carry = P[P.length - 1].t; }
        rows = WD.map((d, di) => { const P = pts(g.days[d] || '', 0), sg = segs(P, carry); if (P.length) carry = P[P.length - 1].t; return { l: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][di], di, sg }; });
        key = 'w:' + WD.map(d => g.days[d] || '').join('|');
      } else if (g.set) {
        const [spec, ...rest] = g.set.split('|'), P = pts(rest.join('|'), 1);
        rows = [{ l: '', di: -1, days: dayLbl(spec || ''), sg: segs(P, null) }];
        key = 's:' + g.set;
      } else continue;
      if (!rows.some(r => r.sg.length)) continue;
      out.push({ name: name.trim(), area, cl, active, cur: ca.temperature, rows, key });
    }
    // Thermostate mit identischem Plan zu einer Karte zusammenfassen
    const grp = new Map(); for (const x of out) { if (!grp.has(x.key)) grp.set(x.key, { rows: x.rows, th: [] }); grp.get(x.key).th.push(x); }
    return [...grp.values()].sort((a, b) => b.th.length - a.th.length || a.th[0].name.localeCompare(b.th[0].name, 'de'));
  }
  _trvCard(G) {
    const nowD = new Date(), td = (nowD.getDay() + 6) % 7, nm = nowD.getHours() * 60 + nowD.getMinutes();
    const today = G.rows.find(r => r.di === td) || (G.rows.length === 1 ? G.rows[0] : null), seg = today?.sg.find(s => nm >= s.f && nm < s.to), nx = seg && today.sg.find(s => s.f > nm && s.t !== seg.t);
    // kühl (blau) → warm (orange): 16 °C und weniger blau, ab 22 °C orange
    const hcol = t => { const f = clamp((t - 16) / 6, 0, 1), A = [96, 165, 250], B = [251, 146, 60]; return `rgb(${A.map((a, k) => Math.round(a + (B[k] - a) * f)).join(',')})`; };
    const bar = r => `<div class="tpt">${r.sg.map(s => { const w = (s.to - s.f) / 14.4; return `<i style="left:${(s.f / 14.4).toFixed(2)}%;width:${w.toFixed(2)}%;background:${hcol(s.t)}">${w >= 9 ? `<em>${de(s.t, s.t % 1 ? 1 : 0)}°</em>` : ''}</i>`; }).join('')}${r === today ? `<b style="left:${(nm / 14.4).toFixed(2)}%"></b>` : ''}</div>`;
    const week = `<div class="swk tpw">${G.rows.map(r => r.di >= 0 ? `<div class="swr ${r.di === td ? 'td' : ''}"><span>${r.l}</span>${bar(r)}</div>` : `<div class="tpd">${r.days ? 'Gilt für ' + esc(r.days) : 'Keine Wochentage hinterlegt'}</div><div class="swr td"><span></span>${bar(r)}</div>`).join('')}<div class="swa"><span></span><div><em>0</em><em>6</em><em>12</em><em>18</em><em>24</em></div></div></div>`;
    const act = G.th.filter(x => x.active).length, known = G.th.filter(x => x.active != null).length;
    const mixed = act > 0 && act < known;
    const chips = G.th.map(x => `<button class="tpc ${x.active ? 'on' : ''}" ${x.cl ? `data-act="more" data-e="${x.cl}"` : ''}><span>${esc(x.name)}</span>${x.active == null || !mixed ? '' : `<small>${x.active ? 'Plan aktiv' : 'manuell'}</small>`}</button>`).join('');
    const sub = seg ? `Laut Plan jetzt ${de(seg.t, seg.t % 1 ? 1 : 0)} °C${nx ? ` · ab ${String(Math.floor(nx.f / 60)).padStart(2, '0')}:${String(nx.f % 60).padStart(2, '0')} ${de(nx.t, nx.t % 1 ? 1 : 0)} °C` : ''}` : 'Für heute kein Eintrag';
    return `<div class="sch tpl ${act ? 'on' : ''}"><div class="sht"><div class="ico">${ic('thermo', 19)}</div><div class="tx"><div class="n">${G.th.length > 1 ? G.th.length + ' Thermostate' : esc(G.th[0].name)}</div><div class="s">${sub}</div></div>${known ? `<div class="bd ${act ? '' : 'off'}">${act ? (act === known ? 'Aktiv' : act + ' von ' + known + ' aktiv') : 'Manuell'}</div>` : ''}</div>
      <div class="tpcs">${chips}</div>${week}</div>`;
  }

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
  /* ───────────── v5.2: Lüften – Raumkarte ───────────── */
  _ago(iso) {
    const t = new Date(iso).getTime(); if (isNaN(t)) return '';
    const m = Math.max(0, Math.round((Date.now() - t) / 6e4));
    return m < 2 ? 'gerade eben' : m < 60 ? `vor ${m} Min.` : m < 1440 ? `vor ${Math.round(m / 60)} Std.` : `vor ${Math.round(m / 1440)} Tg.`;
  }
  _mmss(s) { s = Math.round(s || 0); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  _vrChart(v) {
    const pts = (v?.punkte || []).filter(p => p[1] != null && p[2] != null);
    if (pts.length < 2) return '<div class="empty">Noch keine Lüftung aufgezeichnet</div>';
    const T = Math.max(...pts.map(p => p[0]), 1), W = 300, H = 104, pl = 4, pr = 8, pt = 8, pb = 6;
    const rng = i => { let a = Math.min(...pts.map(p => p[i])), b = Math.max(...pts.map(p => p[i])); if (b - a < .6) { a -= .3; b += .3; } const pad = (b - a) * .15; return [a - pad, b + pad]; };
    const [a1, b1] = rng(1), [a2, b2] = rng(2);
    const X = s => pl + s / T * (W - pl - pr), Y1 = v1 => pt + (1 - (v1 - a1) / (b1 - a1)) * (H - pt - pb), Y2 = v2 => pt + (1 - (v2 - a2) / (b2 - a2)) * (H - pt - pb);
    const segs = [];
    let cur = [];
    for (const p of (v.punkte || [])) { if (p[1] == null || p[2] == null) { if (cur.length) segs.push(cur); cur = []; } else cur.push(p); }
    if (cur.length) segs.push(cur);
    const line = (seg, i, Y) => seg.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[i]).toFixed(1)).join('');
    const area = segs.filter(s => s.length > 1).map(s => line(s, 1, Y1) + `L${X(s[s.length - 1][0]).toFixed(1)} ${H - pb}L${X(s[0][0]).toFixed(1)} ${H - pb}z`).join('');
    const last = pts[pts.length - 1];
    return `<svg class="vrch" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="vag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity=".45"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs>
      <path d="${area}" fill="url(#vag)"/>${segs.map(s => `<path d="${line(s, 1, Y1)}" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join('')}
      ${segs.map(s => `<path d="${line(s, 2, Y2)}" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
      <span class="vrdot" style="left:${(X(last[0]) / W * 100).toFixed(1)}%;top:${(Y1(last[1]) / H * 100).toFixed(1)}%"></span>`;
  }
  _sVRoom(e) {
    const s = this._s(e);
    if (!s) return `<div class="grab"></div><div class="sh"><button class="x bk" data-act="vent">${ic('chevron', 20)}</button><div><h2>Lüften</h2></div><button class="x" data-act="close">${ic('close', 20)}</button></div><div class="empty">Raum nicht gefunden</div>`;
    const at = s.attributes || {}, k = at.karte || {}, ent = k.entitaeten || at.entitaeten || {}, nm = k.name || this._name(e).replace(/ Empfehlung$/, '');
    const cfg = this._roomByName(nm), run = !!k.laeuft, pause = k.pausiert || '', want = k.lueften !== false && (k.minuten > 0) && !pause && !run;
    const win = k.fenster_status || [], nOpen = win.filter(w => w.offen).length;
    const tone = run ? 'live' : pause ? 'warn' : want ? 'hot' : 'ok';
    const chip = run ? 'Lüftet gerade' : pause ? 'Pausiert' : want ? 'Jetzt lüften' : 'Alles gut';
    const icon = run ? 'wind' : pause ? 'pause' : want ? 'wind' : 'check';
    const head = pause || k.status || s.state;
    let sub = pause && k.minuten ? `Später: ${k.modus || 'Lüften'} · ca. ${k.minuten} Min.${k.grund ? ' · wegen ' + k.grund : ''}` : (k.entscheidungsgrund || ''); if (sub === head) sub = '';
    const risk = { niedrig: ['ok', 'Niedrig'], beobachten: ['warn', 'Beobachten'], hoch: ['bad', 'Hoch'] }[k.schimmel] || ['', '–'];
    const sn = ent.snooze && this._s(ent.snooze), sk = ent.skip && this._s(ent.skip), pm = ent.party_mode && this._s(ent.party_mode);
    const tile = (lab, ico, big, small, ee) => `<div class="vt ${ee ? 'tap' : ''}" ${ee ? `data-act="more" data-e="${esc(ee)}"` : ''}><div class="vtl">${ic(ico, 14)}${lab}</div><div class="vtv">${big}</div><div class="vts">${small}</div></div>`;
    const wallPct = k.wand_rh != null ? clamp(k.wand_rh, 0, 100) : null;
    const V = k.verlauf || at.verlauf || {}, vp = (V.punkte || []).filter(p => p[1] != null && p[2] != null);
    let vsum = '';
    if (vp.length > 1) {
      const a0 = vp[0][1], a1 = vp[vp.length - 1][1], t0 = vp[0][2], t1 = vp[vp.length - 1][2], dp = a0 ? (a1 - a0) / a0 * 100 : 0;
      vsum = `<div class="vrs"><div><b>${de(a0, 1)}</b> → <b>${de(a1, 1)}</b> <small>g/m³</small> <span class="tag ${dp <= -1 ? 'ok' : dp >= 1 ? 'bad' : ''}">${dp > 0 ? '+' : ''}${de(dp, 0)} %</span></div><div class="vrt">Temp. ${de(t0, 0)} → ${de(t1, 1)} °C</div></div>`;
    }
    const last = vp.length ? this._mmss(vp[vp.length - 1][0]) + ' min' : '';
    const T = k.trend_tage || at.trend_tage || [], mx = Math.max(...T.map(t => t.anzahl), 1);
    const bars = T.map((t, i) => `<div class="${i === T.length - 1 ? 'today' : ''}"><b>${t.anzahl ? t.anzahl + '×' : ''}</b><i style="height:${Math.max(4, t.anzahl / mx * 78)}px"></i>${i === T.length - 1 ? 'Heute' : new Date(t.datum).toLocaleDateString('de-DE', { weekday: 'short' })}</div>`).join('');
    const st = k.statistik || at.statistik || {}, stRow = (lab, o) => o ? `<div class="vr"><div><div class="t">${lab}</div><div class="s">${o.count}× gelüftet · Ø ${de(o.avg_minutes, 0)} Min.${o.count ? ' · ' + o.ok + ' ausreichend' : ''}</div></div><div class="m">${de(o.kwh, 2)} kWh<small>${de(o.cost, 2)} €</small></div></div>` : '';
    const wins = (k.lueftungsfenster || []).slice(0, 3).map(w => `<div class="vr"><div class="ico">${ic('clock', 19)}</div><div><div class="t">${hhmm(w.start)} – ${hhmm(w.end)}</div><div class="s">${w.hours} Std. · Wind ${de(w.wind, 0)} m/s${w.rain_probability ? ' · Regen ' + w.rain_probability + ' %' : ''}</div></div><div class="m">−${de(w.gain, 1)} g/m³<small>Entfeuchtung</small></div></div>`).join('');
    const flags = [[k.urlaub, 'Urlaubsmodus', 'sun'], [k.entfeuchter, 'Entfeuchter läuft', 'drop'], [k.rollo_empfehlung, 'Rollo schließen', 'window'], [k.nach_dusche, 'Nach dem Duschen', 'bath'], [k.kuehlt_aus, 'Kühlt aus', 'thermo'], [k.regen_bald, 'Regen bald', 'rain']].filter(f => f[0]).map(f => `<span class="vchip">${ic(f[2], 14)}${f[1]}</span>`).join('');
    const co2 = k.co2 != null ? tile('CO₂', 'gauge', `${de(k.co2, 0)}<small>ppm</small>`, k.co2 > 1200 ? 'Hoch' : k.co2 > 800 ? 'Erhöht' : 'Gut', ent.co2) : '';
    return `<div class="grab"></div><div class="sh"><button class="x bk" data-act="vent" aria-label="Zurück">${ic('chevron', 20)}</button><div class="ico">${ic(cfg?.icon || 'wind', 24)}</div><div><h2>${esc(nm)}</h2><p style="white-space:nowrap">${k.saison === 'winter' ? '❄ Winter' : k.saison ? '☀ Sommer' : ''}${k.fenster_anzahl != null ? ' · ' + k.fenster_anzahl + ' Fenster' : ''}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="vst ${tone}"><div class="vsi">${ic(icon, 26)}</div><div class="vsx"><div class="vkick">${chip.toUpperCase()}</div><div class="vh1">${esc(head)}</div>${sub ? `<div class="vh2">${esc(sub)}</div>` : ''}</div></div>
      ${run ? `<div class="vbar" style="margin:10px 2px 0"><i style="width:${clamp(k.fortschritt || 0, 0, 100)}%"></i></div><div class="vh2" style="margin:6px 4px 0">${this._mmss(k.dauer_s)} gelüftet${k.rest_minuten != null ? ' · noch ' + de(k.rest_minuten, 0) + ' Min.' : ''}</div>` : ''}
      <div class="vact">${pm ? `<button class="vbt big ${k.party_modus ? 'on' : ''}" data-act="press" data-e="${ent.party_mode}" data-msg="${k.party_modus ? 'Party-Modus aktualisiert' : 'Party-Modus gestartet'}">${ic('sparkle', 15)}${k.party_modus ? 'Party-Modus aktiv' + (k.party_bis ? ' · bis ' + hhmm(k.party_bis) : '') : 'Party-Modus starten'}</button>` : ''}${!run && sn ? `<button class="vbt big" data-act="press" data-e="${ent.snooze}" data-msg="Erinnerung 30 Min. ausgesetzt">${ic('clock', 15)}30 Min. später</button>` : ''}${!run && sk ? `<button class="vbt big" data-act="press" data-e="${ent.skip}" data-msg="Heute nicht mehr erinnern">${ic('close', 15)}Heute nicht mehr</button>` : ''}</div>
      <div class="vts3">${tile('INNEN', 'home', `${de(k.innen_t)}<small>°C</small>`, `${de(k.innen_ah)} g/m³ · ${de(k.innen_rh, 0)} %`, ent.innen)}${tile('AUSSEN', 'cloudsun', `${de(k.aussen_t)}<small>°C</small>`, `${de(k.aussen_ah)} g/m³`, ent.aussen)}${tile('WAND', 'drop', `${wallPct != null ? de(wallPct, 0) : '–'}<small>%</small>`, `${wallPct != null ? `<div class="wbar"><i style="width:${wallPct}%"></i><u style="left:60%"></u><u style="left:70%"></u></div>` : ''}<span class="tag ${risk[0]}">${risk[1]}</span>`, ent.wand)}${co2}</div>
      ${k.schimmel_grund || k.wand_taupunkt_abstand != null ? `<div class="vnote">${ic('shield', 16)}<div><b>Schimmel: ${risk[1]}</b>${k.schimmel_grund ? ' – ' + esc(k.schimmel_grund) : ''}${k.schimmel_massnahme ? `<br><span>${esc(k.schimmel_massnahme)}</span>` : ''}${k.wand_taupunkt_abstand != null ? `<br><span>Abstand zum Taupunkt an der Wand: ${de(k.wand_taupunkt_abstand, 1)} K</span>` : ''}</div></div>` : ''}
      <div class="lab2">LETZTE LÜFTUNG</div>
      <div class="sctl vrbox"><div class="vrhd"><span class="vleg"><i style="background:#38bdf8"></i>Feuchte</span><span class="vleg"><i style="background:#fbbf24"></i>Temp.</span><span class="vago">${V.ende ? this._ago(V.ende) : ''}${last ? ' · ' + last : ''}</span></div>${vsum}<div class="vrplot">${this._vrChart(V)}</div>${vp.length > 1 ? `<div class="vrx"><span>0:00</span><span>${last}</span></div>` : ''}</div>
      ${T.length ? `<div class="lab2">LETZTE 7 TAGE</div><div class="sctl" style="display:block"><div class="tr">${bars}</div></div>` : ''}
      ${win.length ? `<div class="lab2">FENSTER</div>${win.map(w => `<div class="vr"><div class="ico" style="${w.offen ? 'color:#fb923c;background:rgba(251,146,60,.16)' : 'color:#34d399;background:rgba(52,211,153,.12)'}">${ic('window', 19)}</div><div><div class="t">${esc(w.name)}</div></div><div class="m" style="${w.offen ? 'color:#fb923c' : 'color:#34d399'}">${w.offen ? 'offen' : 'geschlossen'}</div></div>`).join('')}` : ''}
      <div class="lab2">ÜBERBLICK</div>
      <div class="vchips">${k.bester_zeitpunkt || at.bester_zeitpunkt ? `<span class="vchip">${ic('clock', 14)}${esc(k.bester_zeitpunkt || at.bester_zeitpunkt)}</span>` : ''}<button class="vchip btn" data-act="vx">${ic('cal', 14)}${k.heute_anzahl || 0}× heute · ${de(k.heute_min || 0, 0)} Min.<span class="chev ${this._vx ? 'up' : ''}">${ic('chevron', 12)}</span></button><span class="vchip">${ic('flame', 14)}${de(k.heute_kwh || 0, 2)} kWh · ${de(k.heute_eur || 0, 2)} €</span>${flags}</div>
      ${this._vx ? `<div class="vstat">${stRow('Diese Woche', st.woche)}${stRow('Dieser Monat', st.monat)}${stRow('Gesamt', st.gesamt)}</div>` : ''}
      ${wins ? `<div class="lab2">BESTE LÜFTUNGSZEITEN</div>${wins}` : ''}
      ${cfg ? `<button class="qb" style="margin-top:14px" data-act="room" data-room="${cfg.id}">${ic(cfg.icon || 'grid', 14)}${esc(cfg.name)} öffnen</button>` : ''}`;
  }

  /* ───────────── v5.2: Wer ist da ───────────── */
  _homeLL() {
    const z = this._s('zone.home')?.attributes || {}, c = this._h?.config || {};
    const la = z.latitude ?? c.latitude, lo = z.longitude ?? c.longitude;
    return la != null && lo != null ? [la, lo] : null;
  }
  _pInfo(e) {
    const s = this._s(e); if (!s) return null;
    const a = s.attributes || {}, home = s.state === 'home', ll = this._homeLL();
    let dist = null;
    if (!home && a.latitude != null && a.longitude != null && ll) {
      const R = 6371, r = x => x * Math.PI / 180, dLa = r(a.latitude - ll[0]), dLo = r(a.longitude - ll[1]);
      const q = Math.sin(dLa / 2) ** 2 + Math.cos(r(ll[0])) * Math.cos(r(a.latitude)) * Math.sin(dLo / 2) ** 2;
      dist = 2 * R * Math.asin(Math.sqrt(q));
    }
    this._pt = this._pt || {};
    const tr = this._pt[e] = this._pt[e] || [];
    if (dist != null) { const l = tr[tr.length - 1]; if (!l || Date.now() - l.t > 6e4) { tr.push({ t: Date.now(), d: dist }); if (tr.length > 12) tr.shift(); } } else tr.length = 0;
    let dir = '', eta = null;
    if (dist != null && tr.length > 1) {
      const old = tr.find(x => Date.now() - x.t >= 180e3) || tr[0], dt = (Date.now() - old.t) / 36e5, dd = dist - old.d;
      if (dt > 0.02 && Math.abs(dd) > .15) {
        dir = dd < 0 ? 'näher' : 'weiter';
        if (dd < 0) { const sp = -dd / dt; if (sp > 3) eta = Math.min(180, Math.round(dist / sp * 60)); }
      } else if (dt > 0.02) dir = 'steht';
    }
    let bat = null;
    const src = a.source, dev = this._h.entities?.[src]?.device_id;
    if (dev) for (const k in this._h.entities) { const en = this._h.entities[k]; if (en.device_id === dev && this._attr(k, 'device_class') === 'battery') { const v = this._num(k); if (v != null) { bat = v; break; } } }
    if (bat == null && this._attr(src, 'battery_level') != null) bat = this._attr(src, 'battery_level');
    const PX = !home && this._prox(e); if (PX) { dist = PX.km; if (PX.dir) dir = PX.dir; if (dir !== 'näher') eta = null; }
    return { e, s, a, home, dist, dir, eta, bat, since: s.last_changed, zone: home ? 'Zuhause' : s.state === 'not_home' ? 'Unterwegs' : s.state };
  }
  _pSub(p) {
    if (p.home) return 'Zuhause';
    const d = p.dist != null ? (p.dist < 1 ? Math.round(p.dist * 1000) + ' m' : de(p.dist, 1) + ' km') : '';
    const t = p.eta ? ` · ≈${p.eta} Min.` : p.dir === 'näher' ? ' · kommt näher' : '';
    return (p.zone === 'Unterwegs' ? 'Unterwegs' : esc(p.zone)) + (d ? ' · ' + d : '') + t;
  }
  _sPersons() {
    const P = this._c.persons.map(e => this._pInfo(e)).filter(Boolean);
    const row = p => `<div class="vr tap" data-act="more" data-e="${p.e}"><div class="av big2" ${p.a.entity_picture ? `style="background-image:url('${esc(p.a.entity_picture)}')"` : ''}>${p.a.entity_picture ? '' : esc((p.a.friendly_name || '?')[0])}</div>
      <div><div class="t">${esc(p.a.friendly_name || p.e)}</div><div class="s">${p.home ? 'Zuhause' : esc(p.zone)}${p.since ? ' · seit ' + new Date(p.since).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : ''}</div>
      <div class="vchips" style="margin-top:6px">${p.dist != null ? `<span class="vchip">${ic('radar', 13)}${p.dist < 1 ? Math.round(p.dist * 1000) + ' m' : de(p.dist, 1) + ' km'} entfernt</span>` : ''}${p.dir === 'näher' ? `<span class="vchip good">${ic('chevron', 13)}kommt näher${p.eta ? ' · ≈' + p.eta + ' Min.' : ''}</span>` : p.dir === 'weiter' ? `<span class="vchip">${ic('chevron', 13)}entfernt sich</span>` : ''}${p.bat != null ? `<span class="vchip ${p.bat <= 15 ? 'bad' : ''}">${ic('battery', 13)}${de(p.bat, 0)} %</span>` : ''}${p.a.gps_accuracy != null && !p.home ? `<span class="vchip">GPS ±${de(p.a.gps_accuracy, 0)} m</span>` : ''}</div></div></div>`;
    const home = P.filter(p => p.home).length;
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('user', 24)}</div><div><h2>Wer ist da?</h2><p>${home} von ${P.length} zuhause</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>${P.map(row).join('')}<div class="card-note">Entfernung und Richtung kommen aus der Proximity-Integration von Home Assistant, sonst rechnet die Karte sie aus den GPS-Daten der Personen. Die Ankunftszeit ist nur eine grobe Schätzung.</div>`;
  }

  /* ───────────── v5.2: Energie über Zeit ───────────── */
  _price() { const e = this._c.power.priceEntity, v = e && this._num(e); return v != null ? v : (this._c.power.price || null); }
  async _loadPR(force) {
    if (this._prb || (!force && this._pr && Date.now() - this._pr.t < 6e5)) return;
    const ids = this._c.power.devices.map(d => d[1]).filter(e => e && this._s(e));
    if (!ids.length) return;
    this._prb = true;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0); t0.setDate(t0.getDate() - 59);
    let days = null;
    try {
      const r = await this._h.callWS({ type: 'recorder/statistics_during_period', start_time: t0.toISOString(), statistic_ids: ids, period: 'day', types: ['change'] });
      days = {}; const per = {};
      for (const id of ids) for (const x of (r?.[id] || [])) { const d = new Date(x.start), key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); days[key] = (days[key] || 0) + (x.change || 0); (per[id] = per[id] || {})[key] = (x.change || 0); }
      this._pr = { t: Date.now(), days, per, ok: true };
    } catch (e) { this._pr = { t: Date.now(), days: {}, per: {}, ok: false }; }
    this._prb = false;
    if (this._sheet?.t === 'power') this._renderSheet();
  }
  _prSeries(n) {
    const out = [], t = new Date(); t.setHours(0, 0, 0, 0);
    for (let i = n - 1; i >= 0; i--) { const d = new Date(+t - i * 864e5), key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); out.push({ d, key, v: this._pr?.days?.[key] ?? 0 }); }
    return out;
  }
  _powerRange(n) {
    if (!this._pr) { this._loadPR(); return '<div class="sk" style="height:200px"></div>'; }
    if (!this._pr.ok) return '<div class="empty">Statistik nicht verfügbar</div>';
    const cur = this._prSeries(n), prevT = new Date(); prevT.setHours(0, 0, 0, 0);
    let prev = 0; for (let i = n; i < 2 * n; i++) { const d = new Date(+prevT - i * 864e5), key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); prev += this._pr.days[key] || 0; }
    const sum = cur.reduce((a, x) => a + x.v, 0), mx = Math.max(...cur.map(x => x.v), .01), pr = this._price();
    const dd = prev > 0 ? (sum - prev) / prev * 100 : null;
    const bars = cur.map((x, i) => `<div class="${i === cur.length - 1 ? 'today' : ''}"><b>${n <= 7 ? de(x.v, 1) : ''}</b><i style="height:${Math.max(3, x.v / mx * 90)}px"></i>${n <= 7 ? (i === cur.length - 1 ? 'Heute' : x.d.toLocaleDateString('de-DE', { weekday: 'short' })) : (i % 5 === 0 || i === cur.length - 1 ? x.d.getDate() + '.' : '')}</div>`).join('');
    const per = this._c.power.devices.filter(d => this._pr.per[d[1]]).map(d => ({ n: d[2], icon: d[3] || 'plug', v: cur.reduce((a, x) => a + (this._pr.per[d[1]][x.key] || 0), 0) })).filter(x => x.v > 0.005).sort((a, b) => b.v - a.v);
    const pm = Math.max(...per.map(x => x.v), .01);
    return `<div class="dg" style="margin-top:12px"><div class="dt"><div class="v">${de(sum, 1)}<small class="u">kWh</small></div><div class="l">${ic('bolt', 13)}${n} Tage</div></div><div class="dt"><div class="v">${de(sum / n, 2)}<small class="u">kWh</small></div><div class="l">${ic('clock', 13)}Ø pro Tag</div></div>${pr ? `<div class="dt"><div class="v">${de(sum * pr, 2)}<small class="u">€</small></div><div class="l">${ic('bolt', 13)}bei ${de(pr, 2)} €/kWh</div></div>` : ''}${dd != null ? `<div class="dt"><div class="v" style="color:${dd > 5 ? 'var(--bad)' : dd < -5 ? 'var(--ok)' : 'inherit'}">${dd > 0 ? '+' : ''}${de(dd, 0)}<small class="u">%</small></div><div class="l">${ic('chevron', 13)}zur Vorperiode</div></div>` : ''}</div>
      <div class="sctl" style="display:block;margin-top:10px"><div class="tr ${n > 7 ? 'dense' : ''}">${bars}</div></div>
      <div class="lab2">VERBRAUCH NACH GERÄT</div>${per.length ? per.map(x => `<div class="bt"><div class="t">${esc(x.n)}</div><div class="pc2"><i style="width:${x.v / pm * 100}%;background:#fbbf24"></i></div><b style="width:auto;min-width:62px">${de(x.v, 1)} kWh</b></div>`).join('') : '<div class="empty">Keine Verbrauchsdaten</div>'}`;
  }

  /* ───────────── v5.2: Schnellaktionen bearbeiten ───────────── */
  _quickList() {
    try { const j = JSON.parse(localStorage.getItem('home-aurora-quick') || 'null'); if (Array.isArray(j)) return j; } catch (e) { /* Standard */ }
    return this._c.quick || [];
  }
  _quickSave(list) { try { localStorage.setItem('home-aurora-quick', JSON.stringify(list)); } catch (e) { this._toast('Speichern auf diesem Gerät nicht möglich'); } }
  _sQuick() {
    const list = this._quickList(), has = new Set(list.map(x => x[0]));
    const F = [['sc', 'Szenen & Skripte', /^(scene|script)\./], ['light', 'Lichter', /^light\./], ['switch', 'Schalter', /^(switch|input_boolean)\./], ['cover', 'Rollläden', /^cover\./], ['btn', 'Buttons', /^(button|input_button)\./]], qf = this._sheet.qf || 'sc', fx = (F.find(f => f[0] === qf) || F[0])[2];
    const cand = Object.keys(this._h.states).filter(k => fx.test(k) && !has.has(k) && this._h.states[k].state !== 'unavailable').sort((a, b) => this._name(a).localeCompare(this._name(b), 'de'));
    const fchips = `<div class="qfl">${F.map(f => `<button class="qfc ${f[0] === qf ? 'on' : ''}" data-act="qfil" data-e="${f[0]}">${f[1]}</button>`).join('')}</div>`;
    const row = (x, i) => `<div class="vr qr"><div class="ico">${ic(x[2] || 'sparkle', 19)}</div><div><div class="t">${esc(x[1])}</div><div class="s">${x[0].startsWith('builtin:') ? 'Eingebaut' : esc(x[0])}${!x[0].startsWith('builtin:') && !this._s(x[0]) ? ' · nicht gefunden' : ''}</div></div><div class="qbtns"><button class="vbt" data-act="qmove" data-i="${i}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="Nach oben">▲</button><button class="vbt" data-act="qmove" data-i="${i}" data-d="1" ${i === list.length - 1 ? 'disabled' : ''} aria-label="Nach unten">▼</button><button class="vbt" data-act="qdel" data-i="${i}" aria-label="Entfernen">${ic('close', 12)}</button></div></div>`;
    const add = k => `<div class="vr tap" data-act="qadd" data-e="${esc(k)}"><div class="ico">${ic(this._qIcon(k), 19)}</div><div><div class="t">${esc(this._name(k))}</div><div class="s">${k.startsWith('scene.') ? 'Szene' : k.startsWith('script.') ? 'Skript' : esc(k)}</div></div><div class="m">${ic('plus', 16)}</div></div>`;
    return `<div class="grab"></div><div class="sh"><button class="x bk" data-act="settings" aria-label="Zurück">${ic('chevron', 20)}</button><div class="ico">${ic('sparkle', 24)}</div><div><h2>Schnellaktionen</h2><p>Leiste oben auf der Startseite · gilt nur für dieses Gerät</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="lab2">IN DER LEISTE · ${list.length}</div>${list.length ? list.map(row).join('') : '<div class="empty">Noch keine Schnellaktionen</div>'}
      ${!has.has('builtin:goodnight') ? `<div class="vr tap" data-act="qadd" data-e="builtin:goodnight"><div class="ico">${ic('moon', 19)}</div><div><div class="t">Gute Nacht</div><div class="s">Lichter aus, offene Fenster melden</div></div><div class="m">${ic('plus', 16)}</div></div>` : ''}
      <div class="lab2">ANPINNEN · ${cand.length}</div>${fchips}${cand.length ? cand.map(add).join('') : '<div class="empty">Alles aus dieser Auswahl ist schon in der Leiste</div>'}
      <div class="lab2">NEUE SZENE AUS DEN AKTUELLEN LICHTERN</div>
      <div class="qnew"><input id="qname" type="text" maxlength="40" placeholder="z. B. Kino-Abend" autocomplete="off"><button class="vbt big on" data-act="qsave">${ic('check', 15)}Speichern</button></div>
      <div class="card-note">Merkt sich alle Lichter, die gerade an sind (Helligkeit &amp; Farbe), und legt sie in Home Assistant als Szene an. Braucht Administrator-Rechte.</div>
      <button class="qb" style="margin-top:12px" data-act="qreset">Standard wiederherstellen</button>`;
  }
  async _sceneSave() {
    const inp = this.shadowRoot.getElementById('qname'), name = (inp?.value || '').trim();
    if (!name) { this._toast('Bitte einen Namen eingeben'); return; }
    const on = this._lightsOn(); if (!on.length) { this._toast('Schalte erst die gewünschten Lichter ein'); return; }
    const ents = {};
    for (const e of on) {
      const a = this._attr(e, 'rgb_color') && this._attr(e, 'color_mode') !== 'color_temp' ? { rgb_color: this._attr(e, 'rgb_color') } : (this._attr(e, 'color_temp_kelvin') ? { color_temp_kelvin: this._attr(e, 'color_temp_kelvin') } : {});
      ents[e] = { state: 'on', ...(this._attr(e, 'brightness') ? { brightness: this._attr(e, 'brightness') } : {}), ...a };
    }
    const id = String(Date.now());
    try {
      await this._h.callApi('POST', 'config/scene/config/' + id, { id, name, entities: ents });
      await this._h.callService('scene', 'reload', {});
      const slug = 'scene.' + name.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
      const list = this._quickList(); list.push([slug, name, 'sparkle']); this._quickSave(list);
      this._toast(`Szene „${name}“ gespeichert`); this._sig = ''; this._renderSheet(); this._render();
    } catch (er) { this._toast('Szene konnte nicht gespeichert werden (Administrator-Rechte nötig)', 4200); }
  }

  /* ───────────── v5.2: Luftgeräte (Entfeuchter, Luftreiniger …) ───────────── */
  _airGroups() {
    const ig = this._c.airIgnore || [], keys = this._c.air || Object.keys(this._h.states).filter(k => /^(fan|humidifier)\./.test(k));
    const g = {};
    for (const k of keys) { if (ig.some(x => k.includes(x))) continue; const id = k.split('.')[1]; (g[id] = g[id] || { id, ents: [] }).ents.push(k); }
    return Object.values(g).map(x => {
      const fan = x.ents.find(e => e.startsWith('fan.')), hum = x.ents.find(e => e.startsWith('humidifier.')), main = fan || hum;
      const off = x.ents.every(e => this._val(e) === 'unavailable' || this._val(e) === undefined);
      const rel = Object.keys(this._h.states).filter(k => k.startsWith('sensor.' + x.id + '_') && okv(this._val(k))).slice(0, 4);
      return { ...x, fan, hum, main, off, on: !off && x.ents.some(e => this._val(e) === 'on'), rel, name: this._name(main) };
    }).sort((a, b) => a.off - b.off || a.name.localeCompare(b.name, 'de'));
  }
  _airCard(i) {
    const G = this._airGroups(); if (!G.length) return '';
    const dev = g => {
      const a = g.fan ? this._s(g.fan)?.attributes || {} : {}, ha = g.hum ? this._s(g.hum)?.attributes || {} : {}, pct = a.percentage;
      const modes = (a.preset_modes || []).filter(Boolean);
      const sens = g.rel.map(k => `<span class="vchip">${esc(this._name(k).replace(g.name, '').trim() || this._name(k))} <b>${esc(this._val(k))}${this._unit(k) ? ' ' + esc(this._unit(k)) : ''}</b></span>`).join('');
      return `<div class="adev ${g.off ? 'off' : ''}"><div class="ahd"><div class="ico" style="${g.on ? 'color:#38bdf8;background:rgba(56,189,248,.16)' : ''}">${ic(g.hum && !g.fan ? 'drop' : 'wind', 19)}</div><div><div class="t">${esc(g.name)}</div><div class="s">${g.off ? 'Nicht erreichbar' : g.on ? 'An' : 'Aus'}${g.on && pct != null ? ' · ' + pct + ' %' : ''}${g.on && ha.humidity != null ? ' · Ziel ' + ha.humidity + ' %' : ''}</div></div>${g.off ? '<span class="tag bad">offline</span>' : `<button class="sw ${g.on ? 'on' : ''}" data-act="toggle" data-e="${g.main}" aria-label="Ein/Aus"></button>`}</div>
        ${!g.off && g.on ? `<div class="actl">${g.fan && a.percentage != null ? [33, 66, 100].map(p => `<button class="vbt ${pct != null && Math.abs(pct - p) < 17 ? 'on' : ''}" data-act="fanpct" data-e="${g.fan}" data-p="${p}">${p === 33 ? 'Leise' : p === 66 ? 'Mittel' : 'Stark'}</button>`).join('') : ''}${modes.map(m => `<button class="vbt ${a.preset_mode === m ? 'on' : ''}" data-act="preset" data-e="${g.fan}" data-m="${esc(m)}">${esc(m)}</button>`).join('')}${g.hum && ha.humidity != null ? `<button class="vbt" data-act="hum" data-e="${g.hum}" data-d="-5" aria-label="Weniger">${ic('minus', 12)}</button><span class="vh2" style="align-self:center">Ziel ${ha.humidity} %</span><button class="vbt" data-act="hum" data-e="${g.hum}" data-d="5" aria-label="Mehr">${ic('plus', 12)}</button>` : ''}</div>` : ''}
        ${sens ? `<div class="vchips" style="margin-top:8px">${sens}</div>` : ''}</div>`;
    };
    return `<div class="c" style="margin-top:16px;--i:${i}"><div class="h">${ic('wind', 14)}Luft &amp; Geräte<span class="r">${G.filter(g => g.on).length} an · ${G.length} Geräte</span></div>${G.map(dev).join('')}</div>`;
  }

  /* ───────────── v6: Wetterradar ───────────── */
  _rdrCfg() {
    const u = this._c.rdr || {};
    return Object.assign({
      wms: 'https://maps.dwd.de/geoserver/dwd/wms', radar: 'dwd:Niederschlagsradar', bolt: 'dwd:Blitzdichte', warn: 'dwd:Warnungen_Landkreise',
      base: { dark: ['https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}'], light: ['https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}'] }, past: 120, future: 120, zoom: 8, factor: 1, strikeKm: 50, rings: [10, 25],
      mock: !!this._h?.config?.mock, embed: this._c.radarUrl || this._rdEmbed(), kw: { storm: 'binary_sensor.kachelmannwetter_gewitter_erwartet' },
    }, u);
  }
  _rdEmbed() {
    const c = this._h?.config || {}, la = (c.latitude ?? 51.7235).toFixed(3), lo = (c.longitude ?? 8.5633).toFixed(3);
    return `https://radar.wo-cloud.com/mobile/embedded?wrx=${la},${lo}&wrm=8&wry=${la},${lo}`;
  }
  _rdSrc() { if (!this._rdSrcPref) { try { this._rdSrcPref = localStorage.getItem('home-aurora-rdsrc'); } catch (e) { /* ok */ } } return this._rdSrcPref === 'own' ? 'own' : 'wo'; }
  _rdSetSrc(s) {
    this._rdSrcPref = s === 'own' ? 'own' : 'wo'; try { localStorage.setItem('home-aurora-rdsrc', this._rdSrcPref); } catch (e) { /* ok */ }
    this._rdr?.setSrc(this._rdSrcPref); this._main?.querySelectorAll('.rdc .h .rd-src').forEach(el => { el.outerHTML = rdSeg(this._rdSrcPref); });
  }
  _rdrWarns() {
    const out = [], A = this._c.alerts || {};
    [['now', A.now, false], ['pre', A.pre, true]].forEach(([k, e, pre]) => {
      const a = this._s(e)?.attributes; if (!a) return;
      const n = Math.min(12, +a.warning_count || 0);
      for (let i = 1; i <= n; i++) {
        const p = 'warning_' + i + '_', name = a[p + 'name']; if (!name) continue;
        out.push({ k, i, pre, name, level: +a[p + 'level'] || (pre ? 1 : 2), type: a[p + 'type'] || '', head: a[p + 'headline'] || '', desc: a[p + 'description'] || '', instr: a[p + 'instruction'] || '', start: a[p + 'start'], end: a[p + 'end'] });
      }
    });
    return out.sort((a, b) => (a.pre - b.pre) || b.level - a.level);
  }
  _rdrMount() {
    if (!this._built) return;
    const sh = this._sheet?.t === 'radar', slot = (sh ? this._sh : this._main).querySelector('.rdslot');
    if (!slot) { this._rdr?.pause(); return; }
    if (!this._rdr) this._rdr = new AuroraRadar(this);
    const r = this._rdr, moved = r.root.parentNode !== slot;
    if (moved) slot.appendChild(r.root);
    r.setMode(sh); r.resume(); if (moved) r.resize(); r.upd();
  }
  _radarCard(i, cls = 's6') {
    return `<div class="c ${cls} rdc" style="--i:${i}"><div class="h">${ic('radar', 14)}Regenradar<span class="r">${rdSeg(this._rdSrc())}<button class="rd-open" data-act="radar">${ic('expand', 14)}<span class="rd-ol">Vollbild</span></button></span></div><div class="rdslot" data-keep="1"></div></div>`;
  }
  _sRadar() { return `<div class="rdslot full" data-keep="1"></div>`; }
  _sWarn() {
    const s = this._sheet, w = this._rdrWarns().find(x => x.k === s.k && x.i === s.i) || null;
    const back = s.from === 'radar' ? 'radar' : 'close';
    if (!w) return `<div class="grab"></div><div class="sh"><div class="ico">${ic('alert', 24)}</div><div><h2>Wetterwarnung</h2><p>Keine aktive Warnung</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div><div class="empty">Diese Warnung ist nicht mehr aktiv.</div>`;
    const fmt = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); };
    const LV = ['', 'Wetterwarnung', 'Markante Wetterwarnung', 'Unwetterwarnung', 'Extreme Unwetterwarnung'];
    const others = this._rdrWarns().filter(x => x !== w);
    return `<div class="grab"></div><div class="sh"><div class="ico wl l${w.level}">${ic('alert', 24)}</div><div><h2>${esc(w.name)}</h2><p>${w.pre ? 'Vorabinformation' : LV[Math.min(4, w.level)]} · Stufe ${w.level}</p></div><button class="x" data-act="${back}">${ic(back === 'radar' ? 'radar' : 'close', 20)}</button></div>
      <div class="wbox l${w.level} ${w.pre ? 'pre' : ''}"><div class="wt"><span>${w.start ? 'von ' + esc(fmt(w.start)) : ''}</span><span>${w.end ? 'bis ' + esc(fmt(w.end)) : ''}</span></div>${w.head ? `<h3>${esc(w.head)}</h3>` : ''}
      ${w.desc ? `<p class="wd">${esc(w.desc)}</p>` : ''}${w.instr ? `<div class="wi"><b>Verhaltenshinweise</b><p>${esc(w.instr)}</p></div>` : ''}<small>Quelle: Deutscher Wetterdienst</small></div>
      ${others.length ? `<div class="wo">${others.map(o => `<button class="rd-w l${o.level} ${o.pre ? 'pre' : ''}" data-act="warn" data-k="${o.k}" data-i="${o.i}" data-from="${esc(s.from || '')}">${ic('alert', 14)}<span>${o.pre ? 'Vorab: ' : ''}${esc(o.name)}</span></button>`).join('')}</div>` : ''}`;
  }

  /* ───────────── v6.1: Tablet-Sperre (Kiosk Mode + PIN) ───────────── */
  _lockOn() { const e = this._c.unlock?.entity; return !!(WALL_UI && e && this._s(e)); }
  _lockBtn() {
    if (!this._lockOn()) return '';
    const open = this._val(this._c.unlock.entity) === 'on';
    return `<button class="nb lk ${open ? 'on' : ''}" data-act="lock">${ic(open ? 'unlock' : 'lock', 24)}<span class="lab">${open ? 'Sperren' : 'Entsperren'}</span></button>`;
  }
  _unlockPin() { const u = this._c.unlock || {}, s = this._val(u.pin); return okv(s) && String(s).length ? String(s) : String(u.code || ''); }
  _lockToggle() {
    const e = this._c.unlock.entity;
    if (this._val(e) === 'on') { this._h.callService('input_boolean', 'turn_off', { entity_id: e }); this._toast('Gesperrt 🔒'); return; }
    this._pin = ''; this._pinBad = 0; this._sheet = { t: 'pin' }; this._renderSheet();
  }
  _pinKey(k) {
    if (Date.now() < (this._pinWait || 0)) return;
    const need = this._unlockPin(); if (!need) return;
    this._pin = ((this._pin || '') + k).slice(0, need.length); this._pinBad = 0;
    if (this._pin.length < need.length) return this._renderSheet();
    if (this._pin === need) {
      if (this._sheet?.kid) { const pn = this._pin; this._pinFails = 0; this._pin = ''; this._kidPinOk(pn); return; }
      this._h.callService('input_boolean', 'turn_on', { entity_id: this._c.unlock.entity }); this._pinFails = 0; this._pin = ''; this._closeSheet(); this._toast('Entsperrt 🔓'); return;
    }
    this._pinFails = (this._pinFails || 0) + 1; this._pinBad = Date.now(); this._pin = '';
    if (this._pinFails >= 5) { this._pinWait = Date.now() + 30000; this._pinFails = 0; }
    this._renderSheet();
  }
  _sPin() {
    const need = this._unlockPin(), n = need.length || 4, p = this._pin || '', bad = Date.now() - (this._pinBad || 0) < 700, wait = Date.now() < (this._pinWait || 0);
    const dots = Array.from({ length: n }, (_, i) => `<i class="${i < p.length ? 'on' : ''}"></i>`).join('');
    const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button class="pk" data-act="pk" data-k="${k}">${k}</button>`).join('') + `<span></span><button class="pk" data-act="pk" data-k="0">0</button><button class="pk del" data-act="pdel" aria-label="Löschen">${ic('backspace', 24)}</button>`;
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('lock', 24)}</div><div><h2>${this._sheet.kid ? 'Eltern-PIN' : 'Tablet entsperren'}</h2><p>${!need ? 'PIN nicht verfügbar' : wait ? 'Zu viele Versuche – kurz warten' : bad ? 'Falsche PIN' : this._sheet.kid ? 'PIN eingeben für ' + esc(this._kidActTxt()) : 'PIN eingeben für Seitenleiste &amp; Einstellungen'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="pinw"><div class="pdots ${bad ? 'bad' : ''}">${dots}</div><div class="pad">${keys}</div></div>`;
  }

  /* ───────────── Tanken: Übersicht der günstigsten Tankstellen (Tankerkönig) ───────────── */
  _fuelData(kind) {
    const S = this._h.states, st = {}, hl = this._h.config?.latitude, hn = this._h.config?.longitude;
    const km = (a, b, c, d) => { if ([a, b, c, d].some(v => v == null || isNaN(v))) return null; const R = Math.PI / 180, x = (d - b) * R * Math.cos((a + c) / 2 * R), y = (c - a) * R; return Math.sqrt(x * x + y * y) * 6371; };
    for (const k in S) {
      const s = S[k], a = s.attributes || {};
      if (!k.startsWith('sensor.') || !a.fuel_type || !a.station_name) continue;
      const id = k.replace(/_(super_e10|super|diesel|e10|e5)$/, '');
      const o = st[id] || (st[id] = { e: {}, id, brand: a.brand || a.station_name, name: String(a.friendly_name || a.station_name).replace(/\s+(Super E10|Super E5|Super|Diesel|E10|E5)$/i, ''), street: [a.street, a.house_number].filter(Boolean).join(' '), city: a.city, lat: a.latitude, lon: a.longitude, p: {}, t: 0 });
      const v = parseFloat(s.state);
      if (v > 0 && v < 10) { o.p[String(a.fuel_type).toLowerCase()] = v; o.e[String(a.fuel_type).toLowerCase()] = k; o.t = Math.max(o.t, new Date(s.last_updated).getTime() || 0); }
    }
    for (const k in S) {
      if (!k.startsWith('binary_sensor.') || !/_status$/.test(k)) continue;
      const o = st[k.replace(/_status$/, '')]; if (o) o.open = S[k].state === 'on';
    }
    const all = Object.values(st).filter(o => o.p[kind] != null).map(o => Object.assign(o, { price: o.p[kind], km: km(hl, hn, o.lat, o.lon) }));
    all.sort((a, b) => ((b.open !== false) - (a.open !== false)) || a.price - b.price || (a.km ?? 1e9) - (b.km ?? 1e9));
    return { all, total: Object.keys(st).length };
  }
  _sFuel() {
    const K = ['e10', 'e5', 'diesel'], KL = { e10: 'Super E10', e5: 'Super E5', diesel: 'Diesel' };
    const kind = K.includes(this._fuelK) ? this._fuelK : 'e10', D = this._fuelData(kind), L = D.all.slice(0, 8), best = L[0];
    const fp = v => { const s = de(v, 3); return `${s.slice(0, -1)}<sup>${s.slice(-1)}</sup>`; };
    const seg = `<div class="seg fseg">${K.map(k => `<button class="${k === kind ? 'on' : ''}" data-act="fuelk" data-k="${k}">${KL[k]}</button>`).join('')}</div>`;
    const upd = D.all.reduce((m, o) => Math.max(m, o.t), 0);
    const head = `<div class="grab"></div><div class="sh"><div class="ico">${ic('fuel', 24)}</div><div><h2>Tankpreise</h2><p>${best ? esc(KL[kind]) + ' · ' + L.length + ' günstigste von ' + D.all.length + (upd ? ' · ' + this._rel(upd) : '') : 'Keine Preise verfügbar'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>${seg}`;
    if (!best) return head + `<div class="empty">⛽ Keine Tankstellen mit ${esc(KL[kind])}-Preis gefunden. Ist die Tankerkönig-Integration eingerichtet?</div>`;
    L.forEach(o => { if (o.e[kind]) this._need.add(o.e[kind]); });
    const maps = !window.fully;
    const trendOf = o => { const pts = this._hist[o.e[kind]]?.pts?.filter(p => !isNaN(p[1])) || []; if (pts.length < 2) return ''; const dd = (pts[pts.length - 1][1] - pts[0][1]) * 100; return Math.abs(dd) < .05 ? '' : `<em class="ft ${dd > 0 ? 'up' : 'dn'}" title="Änderung in 24 h">${ic(dd > 0 ? 'arrowup' : 'arrowdown', 12)}${de(Math.abs(dd), 1)}</em>`; };
    const row = (o, i) => { const closed = o.open === false, d = (o.price - best.price) * 100, go = maps && o.lat != null && o.lon != null;
      return `<div class="fr ${closed ? 'cl' : ''} ${i === 0 && !closed ? 'bst' : ''} ${go ? 'go' : ''}" ${go ? `data-act="maps" data-lat="${o.lat}" data-lon="${o.lon}"` : ''}><div class="rk">${i + 1}</div><div class="tx"><div class="n">${esc(o.name)}</div><div class="s">${esc([o.city, o.km != null ? de(o.km, 1) + ' km' : '', closed ? 'geschlossen' : ''].filter(Boolean).join(' · '))}</div></div><div class="pr"><b>${trendOf(o)}${fp(o.price)}<small> €</small></b><span>${i === 0 || d < 0.05 ? 'günstigster' : '+' + de(d, 1) + ' ct'}</span></div>${go ? `<div class="mp">${ic('chevron', 16)}</div>` : ''}</div>`; };
    return head + `<div class="lab2">TOP ${L.length} · ${esc(KL[kind]).toUpperCase()}</div><div class="fl">${L.map(row).join('')}</div><div class="card-note">Pfeil: Preisänderung in den letzten 24 h (ct)${maps ? ' · Tippen öffnet die Route in Karten' : ''}</div>`;
  }

  /* ───────────── Pflanzen: Übersicht aller Pflanzensensoren ───────────── */
  _plantsData() {
    const S = this._h.states, out = [], cfg = this._c.plants;
    const ids = Array.isArray(cfg) && cfg.length ? cfg.map(x => typeof x === 'string' ? { moist: x } : x) : Object.keys(S).filter(k => /^sensor\..+_soil_moisture$/.test(k)).map(k => ({ moist: k }));
    for (const p of ids) {
      const base = p.moist.replace(/_soil_moisture$/, ''), pick = (v, sfx, dom = 'sensor') => v || (S[`${dom}.${base.replace(/^sensor\./, '')}_${sfx}`] ? `${dom}.${base.replace(/^sensor\./, '')}_${sfx}` : null);
      const ms = S[p.moist]; if (!ms) continue;
      const t = pick(p.temp, 'temperature'), h = pick(p.hum, 'humidity'), b = pick(p.bat, 'battery'), dr = pick(p.dry, 'dry', 'binary_sensor'), wn = pick(null, 'soil_warning', 'number');
      const mv = parseFloat(ms.state), warn = wn ? parseFloat(S[wn]?.state) : 20, num = e => { const v = e && S[e] ? parseFloat(S[e].state) : NaN; return isNaN(v) ? null : v; };
      const name = p.name || String(ms.attributes.friendly_name || base).replace(/\s+(Feuchtigkeit|Bodenfeuchte|Soil moisture|Moisture)$/i, '');
      out.push({ e: p.moist, name, moist: isNaN(mv) ? null : mv, warn: isNaN(warn) ? 20 : warn, temp: num(t), hum: num(h), bat: num(b), dry: dr && S[dr] ? S[dr].state === 'on' : (!isNaN(mv) && mv < (isNaN(warn) ? 20 : warn)), t: new Date(ms.last_updated).getTime() || 0 });
    }
    return out.sort((a, b) => (b.dry - a.dry) || a.name.localeCompare(b.name, 'de'));
  }
  _sPlants() {
    const L = this._plantsData(), P = this._plant(), dry = L.filter(x => x.dry).length;
    const head = `<div class="grab"></div><div class="sh"><div class="ico">${ic('leaf', 24)}</div><div><h2>Pflanzen</h2><p>${L.length ? (dry ? dry + ' von ' + L.length + ' brauchen Wasser' : 'Alle ' + L.length + ' Pflanzen versorgt') : 'Keine Pflanzensensoren gefunden'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    const wat = P ? `<div class="pwat ${P.due ? 'due' : ''}"><div class="bub">${ic('drop', 22)}</div><div class="tx"><div class="n">${P.days === 0 ? 'Heute gegossen' : 'Zuletzt gegossen vor ' + P.days + (P.days === 1 ? ' Tag' : ' Tagen')}</div><div class="s">${P.last.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' })}${P.due ? ' · Intervall ' + this._c.plant.days + ' Tage erreicht' : ''}</div></div><button class="pgb" data-act="plant">${ic('drop', 16)}Gegossen</button></div>` : '';
    const chip = (ico, v, u, warn) => v == null ? '' : `<span class="pch ${warn ? 'w' : ''}">${ic(ico, 14)}${de(v, v % 1 ? 1 : 0)}${u}</span>`;
    const card = x => { const col = x.dry ? '251,191,36' : '52,211,153', pc = x.moist == null ? 0 : clamp(x.moist, 2, 100);
      return `<div class="plc ${x.dry ? 'dry' : ''}" style="--c:${col}" data-act="more" data-e="${esc(x.e)}"><div class="bub">${ic('leaf', 22)}</div><div class="tx"><div class="n">${esc(x.name)}</div><div class="pm"><div class="pc2"><i style="width:${pc}%;background:rgb(${col})"></i></div><b>${x.moist == null ? '–' : de(x.moist, 0) + ' %'}</b></div><div class="pchs">${chip('thermo', x.temp, ' °C')}${chip('drop', x.hum, ' %')}${chip('battery', x.bat, ' %', x.bat != null && x.bat < 20)}</div></div><div class="bd ${x.dry ? '' : 'ok'}">${x.dry ? 'Gießen' : 'OK'}</div></div>`; };
    return head + wat + (L.length ? `<div class="lab2">PFLANZEN · ${L.length}</div><div class="pll">${L.map(card).join('')}</div>` : `<div class="empty">🌱 Keine Pflanzensensoren (…_soil_moisture) gefunden.</div>`);
  }

  /* ───────────── Heizung je Raum ───────────── */
  /* Temperatur- & Luftfeuchtetrend (24 h) in einem Diagramm, Achsen links/rechts mit Min/Max */
  _trend(r, col, opt = {}) {
    const T = r.temp, H = r.hum; if (!T && !H) return '';
    [T, H].forEach(x => { if (x && !this._hist[x]) this._need.add(x); });
    if ((T && !this._hist[T]) || (H && !this._hist[H])) return `${opt.bare ? '' : '<div class="lab2">TREND · 24 H</div>'}<div class="sk" style="height:${opt.h || 150}px"></div>`;
    const pt = x => (x && this._hist[x]?.pts || []).filter(p => !isNaN(p[1]));
    const tp = pt(T), hp = pt(H); if (!tp.length && !hp.length) return opt.bare ? '<div class="empty">Noch keine Verlaufsdaten</div>' : '';
    const t0 = Math.min(...[tp[0]?.[0], hp[0]?.[0]].filter(v => v != null)), t1 = Math.max(...[tp.at(-1)?.[0], hp.at(-1)?.[0]].filter(v => v != null)), W = 600, Hh = 120;
    const st = a => { const v = a.map(p => p[1]), lo = Math.min(...v), hi = Math.max(...v), av = v.reduce((s, x) => s + x, 0) / v.length; return { lo, hi, av }; };
    const path = (a, S) => { const rg = Math.max(S.hi - S.lo, 1), pd = rg * .08, mn = S.lo - pd, mx = S.hi + pd; return a.map((p, i) => `${i ? 'L' : 'M'}${((p[0] - t0) / Math.max(t1 - t0, 1) * W).toFixed(1)} ${(Hh - (p[1] - mn) / (mx - mn) * Hh).toFixed(1)}`).join(''); };
    const TS = tp.length ? st(tp) : null, HS = hp.length ? st(hp) : null, tl = tp.length ? path(tp, TS) : '', hl = hp.length ? path(hp, HS) : '';
    const hh = x => new Date(x).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    const side = (S, d, u, c, ico, right) => S ? `<div class="tcol ${right ? 'r' : ''}" style="color:${c}"><span>${ic(ico, 14)}${de(S.hi, d)}${u}</span><span>${de(S.lo, d)}${u}</span></div>` : '<div class="tcol"></div>';
    const gid = 'tg' + (r.id || '').replace(/\W/g, '');
    const svg = `<svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" class="tsvg" ${opt.h ? `style="height:${opt.h}px"` : ''}><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".32"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
      ${tl ? `<path d="${tl}L${W} ${Hh}L0 ${Hh}Z" fill="url(#${gid})"/><path d="${tl}" fill="none" stroke="${col}" stroke-width="2.600" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 4px ${col})"/>` : ''}
      ${hl ? `<path d="${hl}" fill="none" stroke="#38bdf8" stroke-width="2.200" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>` : ''}</svg>`;
    const avg = `<div class="tavg">${TS ? `<span style="color:${col}">${ic('thermo', 13)}Ø ${de(TS.av, 1)} °C</span>` : ''}${HS ? `<span style="color:#38bdf8">${ic('drop', 13)}Ø ${de(HS.av, 0)} %</span>` : ''}</div>`;
    return `${opt.bare ? '' : '<div class="lab2">TEMPERATUR &amp; LUFTFEUCHTE · 24 H</div>'}<div class="${opt.bare ? 'trend tb' : 'sctl trend'}" style="display:block"><div class="trow">${side(TS, 1, '°', col, 'thermo', false)}<div class="tmid">${svg}</div>${side(HS, 0, '%', '#38bdf8', 'drop', true)}</div><div class="tax"><span>${hh(t0)}</span><span>${hh((t0 + t1) / 2)}</span><span>${hh(t1)}</span></div>${avg}</div>`;
  }
  /* Rundes Thermometer: Bogen bis zur Ist-Temperatur, Punkt am Ziel (10–30 °C) */
  _hDial(cur, tg, off, tgTxt, hum, col) {
    const fc = clamp(((cur ?? 10) - 10) / 20, 0, 1), ft = clamp(((tg ?? 10) - 10) / 20, 0, 1), a1 = 135 + 270 * fc, a2 = 135 + 270 * ft;
    const tx = 100 + 84 * Math.cos(a2 * Math.PI / 180), ty = 100 + 84 * Math.sin(a2 * Math.PI / 180);
    return `<div class="hdial"><svg viewBox="0 0 200 170"><path d="${arc(100, 100, 84, 135, 405)}" fill="none" stroke="rgba(${WH},.09)" stroke-width="12" stroke-linecap="round"/>${cur != null ? `<path d="${arc(100, 100, 84, 135, Math.max(135.5, a1))}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" style="filter:drop-shadow(0 0 10px ${col});opacity:${off ? .35 : 1}"/>` : ''}${tg != null && !off ? `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="9" fill="${FG}"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3.500" fill="${col}"/>` : ''}</svg>
      <div class="mid"><div class="l">Aktuell</div><div class="cur big">${de(cur)}<small class="u">°</small></div><div class="tg">${tgTxt}</div>${hum != null ? `<div class="hhum">${ic('drop', 12)}${de(hum, 0)} %</div>` : ''}</div></div>`;
  }
  /* pz30: Heizung mit der neueren „Dynamischen Heizungssteuerung“ (Betriebsart-Auswahl, Raum-Thermostat, Temperaturen, Versatz).
     Regler stellt am Raum-Thermostat ein (Betriebsart wird „Manuell“), Betriebsarten mit ihren Temperaturen, Dauer,
     was die Regelung gerade denkt (Wärmebedarf, Planwechsel, Anwesenheit, Lernen), Versatz je Thermostat, Hausmodus. */
  _sHeatDH(r, I, D) {
    const X = D.x, a = D.a, at = I.cl.attributes || {}, off = I.mode === 'off', heat = I.act === 'heating', sel = D.sel;
    const rc = (X.cl && this._s(X.cl)?.attributes) || {}, ms = this._s(X.mode), un = ms?.attributes?.until ? new Date(ms.attributes.until) : null;
    const cur = I.temp ?? rc.current_temperature ?? at.current_temperature, tg = at.temperature, hum = I.hum ?? rc.current_humidity;
    const win = I.open || a.window_open, M = D.on ? sel : 'Regelung aus';
    const status = off ? 'Heizung aus' : win ? 'Fenster offen – Heizung pausiert' : [M, D.label && D.label !== M ? D.label : '', un && !isNaN(un) && !/\sbis\s/.test(D.label || '') ? 'bis ' + this._whenTxt(un) : ''].filter(Boolean).join(' · ');
    const col = cur != null ? tempCol(cur) : '#fb923c', dial = this._hDial(cur, tg, off, off ? 'Heizung aus' : (D.auto ? 'Automatik' : esc(sel)) + ' <b>' + de(tg) + '°</b>', hum, col);
    const step = d => `data-act="temp" data-e="${r.climate}" data-d="${d}" ${off ? 'disabled' : ''}`;
    const side = `<div class="hctl"><button class="rbn" ${step(-0.5)}>${ic('minus', 22)}</button><div class="hset"><b>${off ? '–' : de(tg)}</b><span>${heat ? 'heizt · ' : ''}Ziel °C</span></div><button class="rbn" ${step(0.5)}>${ic('plus', 22)}</button></div>`;
    const m = off ? 'off' : D.auto ? 'auto' : D.on && sel === 'Manuell' ? 'heat' : '';
    // „Kurz wärmer“ der Integration: hebt das Ziel für eine Weile an, danach geht es mit dem Plan weiter
    const seg = `<div class="seg hseg">${[['auto', 'Automatik'], ['heat', 'Manuell'], ['off', 'Aus']].map(([k, l]) => `<button class="${m === k ? 'on' : ''}" data-act="dhmode" data-room="${r.id}" data-m="${k}">${l}</button>`).join('')}</div>${X.warm && !off ? `<button class="qb hwarm" data-act="press" data-e="${X.warm}" data-msg="${esc(r.name)}: kurz wärmer">${ic('flame', 14)}Kurz wärmer</button>` : ''}`;
    const ds = X.dur && this._s(X.dur), dv = ds?.state;
    const hint = !off && sel !== 'Manuell' ? `<div class="card-note">Mit − / + wechselt die Heizung auf Manuell${okv(dv) ? ' · ' + esc(dv) : ''}.</div>` : '';
    // Betriebsarten mit ihrer Temperatur; − / + an der gewählten Betriebsart ändert deren Temperatur dauerhaft
    const opts = ms?.attributes?.options || [];
    const pre = X.presets.filter(p => opts.includes(p.n)).map(p => { const t = p.num && this._num(p.num); return `<button class="${D.on && sel === p.n ? 'on' : ''}" data-act="selopt" data-e="${X.mode}" data-v="${esc(p.n)}" data-t="${esc(r.name + ': ' + p.n)}">${ic(p.i, 16)}<b>${esc(p.n)}</b>${t != null ? `<span>${de(t, 1)}°</span>` : ''}</button>`; }).join('');
    const ap = X.presets.find(p => D.on && p.n === sel && p.num && this._num(p.num) != null);
    const apRow = ap ? `<div class="xr"><div class="ico">${ic(ap.i, 19)}</div><div class="grow"><div class="t">${esc(ap.n)}-Temperatur</div><div class="s">gilt jedes Mal, wenn ${esc(ap.n)} aktiv ist</div></div>${this._hStep(ap.num, 1, '°')}</div>` : '';
    const SD = { 'Bis Zeitplanwechsel': 'Bis Planwechsel', '1 Stunde': '1 Std.', '3 Stunden': '3 Std.', 'Bis morgen früh': 'Bis morgen', Dauerhaft: 'Dauerhaft' };
    const dur = ds ? `<div class="lab2">WIE LANGE GILT EINE ÄNDERUNG</div><div class="hpre hdur">${(ds.attributes.options || []).map(o => `<button class="${dv === o ? 'on' : ''}" data-act="selopt" data-e="${X.dur}" data-v="${esc(o)}"><b>${esc(SD[o] || o)}</b></button>`).join('')}</div>` : '';
    // Zeitplan wählen (z. B. Schultag / schulfrei), nur wenn es mehr als einen gibt
    const zs = X.sched && this._s(X.sched), zo = zs?.attributes?.options || [];
    const zp = zo.length > 1 ? `<div class="lab2">ZEITPLAN</div><div class="hpre hdur">${zo.map(o => `<button class="${zs.state === o ? 'on' : ''}" data-act="selopt" data-e="${X.sched}" data-v="${esc(o)}" data-t="${esc(r.name + ': Zeitplan ' + o)}"><b>${esc(o)}</b></button>`).join('')}</div>` : '';
    // Status-Kacheln: was die Regelung gerade weiß
    const P = this._plan(r), ht = this._heatTime(r), pm = parseFloat(a.preheat_minutes), dm = X.demand ? this._num(X.demand) : parseFloat(a.heat_demand), tr = X.trend && this._num(X.trend), ou = X.out && this._num(X.out), hr = parseFloat(a.heating_rate);
    const kw = X.kwh && parseFloat(this._s(X.kwh)?.attributes?.today_kwh), rad = X.rad && this._val(X.rad), bd = X.bat ? this._num(X.bat) : null;
    const tiles = `<div class="dg">${this._tile(win ? 'Offen' : 'Zu', 'Fenster', 'window')}${ht != null ? this._tile(this._durTxt(ht), 'Heute geheizt', 'flame') : ''}${kw != null && !isNaN(kw) ? this._tile(de(kw, 1) + '<small class="u">kWh</small>', 'Wärme heute', 'bolt') : ''}${okv(rad) ? this._tile(esc(rad), 'Heizkörper', 'radiator') : ''}${bd != null && bd <= 60 ? this._tile(bd <= 0 ? 'jetzt' : 'in ' + de(bd, 0) + ' T.', 'Batterie fällig', 'battery') : ''}${dm != null && !isNaN(dm) ? this._tile(de(dm, 0) + ' %', 'Wärmebedarf', 'gauge') : ''}${P?.next ? this._tile(this._whenTxt(P.next), 'Nächster Planwechsel', 'clock') : ''}${!isNaN(pm) && pm > 0 ? this._tile(de(pm, 0) + ' Min.', 'Vorheizen', 'flame') : ''}${a.present != null ? this._tile(a.present ? 'Ja' : 'Nein', 'Jemand da', 'home') : ''}${ou != null ? this._tile(de(ou, 1) + '°', 'Außen', 'thermo') : ''}${tr != null ? this._tile((tr > 0 ? '+' : '') + de(tr, 1) + ' °/h', 'Trend', 'arrowup') : ''}${this._facadeTxt(a.facade) && typeof a.sun_on_facade === 'boolean' ? this._tile(a.sun_on_facade ? 'Ja' : 'Nein', 'Sonne auf ' + this._facadeTxt(a.facade) + 'wand', 'sun') : ''}${!isNaN(hr) && hr > 0 ? this._tile(de(hr, 1) + ' °/h', 'Heizt auf mit', 'chevron') : ''}</div>`;
    // Hinweise: Probleme zuerst (rot), dann Entscheidung und Lernstand der Regelung
    const red = s => `<div class="card-note" style="color:#fb7185">${esc(s)}</div>`;
    const tw = a.thermostat_warnings && typeof a.thermostat_warnings === 'object' ? Object.entries(a.thermostat_warnings) : [];
    const ua = Array.isArray(a.unavailable_thermostats) ? a.unavailable_thermostats : [];
    const notes = X.prob.filter(e => this._val(e) === 'on').map(e => red(this._name(e).replace(/^Heizung\s*/i, '') + ' gemeldet')).join('')
      + tw.map(([k, v]) => red(`${this._name(k)}: ${typeof v === 'string' ? v : JSON.stringify(v)}`)).join('')
      + (ua.length ? red('Nicht erreichbar: ' + ua.map(e => this._name(e)).join(', ')) : '')
      + this._dhNew(a)
      + (okv(a.decision_status) && a.decision_status !== D.label ? `<div class="card-note">${esc(String(a.decision_status))}</div>` : '')
      + (okv(a.learning_status) ? `<div class="card-note">Lernt: ${esc(String(a.learning_status))}</div>` : '') + (r.temp ? this._staleNote(r.temp) : '')
      + (X.air && !['not_needed', 'unknown', 'unavailable', undefined].includes(this._s(X.air)?.attributes?.state) && okv(this._val(X.air)) ? `<div class="card-note" style="color:#38bdf8">Lüften: ${esc(this._val(X.air))}</div>` : '')
      + (X.tip && okv(this._val(X.tip)) && !/^Keine/i.test(this._val(X.tip)) ? `<div class="card-note" style="color:#fbbf24">Vorschlag: ${esc(this._val(X.tip))}</div>` : '');
    // Tagesplan: was die Regelung die nächsten 24 Stunden vorhat
    const dps = X.day && this._s(X.day), dtx = dps && okv(dps.state) ? String(dps.state).replace(/\s*\(Abweichung[^)]*\)\s*$/, '') : '';
    const hpl = dps ? this._dayBar(dps.attributes?.segments) : '';
    const day = hpl || dtx ? `<div class="lab2">TAGESPLAN · NÄCHSTE 24 H</div><div class="hplc">${hpl}${dtx ? `<div class="hpln">${esc(dtx)}</div>` : ''}</div>` : '';
    // Thermostate mit Versatz
    const short = s => { const n = (s.attributes.friendly_name || s.entity_id).replace(new RegExp('^' + r.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'i'), '').replace(/[\s-]+$/, ''); return esc(n.length > 3 ? n : 'Thermostat'); };
    const trv = `<div class="lab2">THERMOSTATE · ${D.trv.length}</div><div class="mcol">${D.trv.map(s => { const x = s.attributes, u = !okv(s.state), o = X.off(s.entity_id); return `<div class="xr"><div class="ico">${ic('radiator', 19)}</div><div class="grow" data-act="more" data-e="${s.entity_id}"><div class="t">${short(s)}</div><div class="s">${u ? 'nicht erreichbar' : s.state === 'off' ? 'Aus' : `misst ${de(x.current_temperature)} ° · Soll ${de(x.temperature)} °`}</div></div>${o ? this._hStep(o, 1, '°', true) : ''}</div>`; }).join('')}</div>`;
    const lk = X.lock && this._val(X.lock) === 'on';
    const fine = (X.roff || X.lock) ? `<div class="lab2">FEINEINSTELLUNG</div><div class="mcol">${X.roff ? `<div class="xr"><div class="ico">${ic('thermo', 19)}</div><div class="grow"><div class="t">Raum-Versatz</div><div class="s">verschiebt alle Ziele dieses Raums</div></div>${this._hStep(X.roff, 1, '°', true)}</div>` : ''}${X.lock ? `<button class="xr" data-act="toggle" data-e="${X.lock}"><div class="ico">${ic('lock', 19)}</div><div class="grow"><div class="t">Kindersicherung</div><div class="s">${lk ? 'Tasten an den Thermostaten gesperrt' : 'Aus'}</div></div><span class="sw ${lk ? 'on' : ''}"></span></button>` : ''}</div>` : '';
    const hs = X.house && this._s(X.house), hv = hs?.state;
    // Temperaturstufen am Haus (Zeitplanblöcke mit „stufe: abend“): eine Änderung gilt in allen Zeitplänen
    const lv = X.lv.length ? `<div class="hlv">${X.lv.map(l => `<div class="hlvc"><span>Stufe ${esc(l.n)}</span>${this._hStep(l.e, 1, '°')}</div>`).join('')}</div>` : '';
    // pz50: „Heute heizen“ (24 h ohne Heizgrenze) und „Gute Nacht automatisch“ zur gelernten Schlafenszeit
    const tgl = (e, i, t, sub) => { const on = this._val(e) === 'on'; return `<button class="xr" data-act="toggle" data-e="${e}"><div class="ico">${ic(i, 19)}</div><div class="grow"><div class="t">${t}</div><div class="s">${esc(sub(on))}</div></div><span class="sw ${on ? 'on' : ''}"></span></button>`; };
    const tu = X.today && this._s(X.today)?.attributes?.until ? new Date(this._s(X.today).attributes.until) : null, bt = X.bed && this._val(X.bed);
    const hsw = X.today || X.gn ? `<div class="mcol" style="margin-top:8px">${X.today ? tgl(X.today, 'radiator', 'Heute heizen', on => on ? 'Heizgrenze aufgehoben' + (tu && !isNaN(tu) ? ' bis ' + this._whenTxt(tu) : '') : 'heizt 24 Stunden auch über der Heizgrenze') : ''}${X.gn ? tgl(X.gn, 'moon', 'Gute Nacht automatisch', on => (okv(bt) && bt ? 'übliche Schlafenszeit ' + bt : 'lernt die Schlafenszeit noch') + (on ? '' : ' · aus')) : ''}</div>` : '';
    const house = hs ? `<div class="lab2">HAUS · ALLE RÄUME</div><div class="seg hseg">${(hs.attributes.options || []).map(o => `<button class="${hv === o ? 'on' : ''}" data-act="selopt" data-e="${X.house}" data-v="${esc(o)}" data-t="Haus: ${esc(o)}">${esc(o)}</button>`).join('')}</div>${lv}${hsw}` : '';
    [r.temp, r.hum].forEach(x => { if (x && !this._hist[x]) this._need.add(x); });
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic(r.icon, 24)}</div><div><h2>Heizung · ${esc(r.name)}</h2><p>${esc(status)}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="hhero ${heat ? 'heat' : ''}">${dial}<div class="hside">${side}${seg}</div></div>
      ${this._dhVerdict(r.heat.status)}${this._hNotes(notes, hint)}${this._dhPanel(r.heat.status)}${day}${pre ? `<div class="lab2">BETRIEBSART</div><div class="hpre hmodes">${pre}</div>` : ''}${apRow ? `<div class="mcol" style="margin-top:8px">${apRow}</div>` : ''}${dur}${zp}
      <div class="lab2">STATUS</div>${tiles}${trv}${fine}${house}
      ${this._trend(r, col)}
      <div class="hbtns"><button class="qb" data-act="sched">${ic('clock', 14)}Heizungsplan</button><button class="qb" data-act="room" data-room="${r.id}">${ic(r.icon, 14)}Zurück zum Raum</button></div>`;
  }
  /* pz53: Hinweise im Heizungsfenster geordnet – je Zeile ein Symbol, nur das Symbol trägt die Farbe; Probleme (rot) → Warnungen (gelb)
     → Info (blau) → Status → Erklärungen. Ab vier Hinweisen stehen die ersten drei da, der Rest unter „Weitere Hinweise“. */
  _hNotes(html, hint) {
    const t = document.createElement('template'); t.innerHTML = (html || '') + (hint || '');
    const K = { '#fb7185': 0, '#fbbf24': 1, '#38bdf8': 2 }, hintTx = hint ? (() => { const x = document.createElement('template'); x.innerHTML = hint; return x.content.textContent.trim(); })() : '';
    const N = [...t.content.children].map((el, i) => {
      const txt = el.textContent.replace(/\s+/g, ' ').trim(), m = /color:\s*(#[0-9a-f]{6})/i.exec(el.getAttribute('style') || '');
      let k = m && K[m[1].toLowerCase()] != null ? K[m[1].toLowerCase()] : el.classList.contains('stn') ? 1 : 3;
      if (hintTx && txt === hintTx) k = 4;
      const icon = /fenster/i.test(txt) ? 'window' : /lüften/i.test(txt) ? 'wind' : /frost|kälte/i.test(txt) ? 'snow' : /sensor|gemeldet|meldet sich/i.test(txt) ? 'clock' : /lernt|vorschlag/i.test(txt) ? 'sparkle' : /heizgrenze/i.test(txt) ? 'radiator' : k === 4 ? 'pen' : k < 2 ? 'alert' : k === 2 ? 'thermo' : 'check';
      return { k, i, txt, icon };
    }).filter(x => x.txt).sort((a, b) => a.k - b.k || a.i - b.i);
    if (!N.length) return '';
    const row = x => `<div class="hn k${x.k}">${ic(x.icon, 15)}<span>${esc(x.txt)}</span></div>`, open = !!this._hnOpen, cut = N.length > 3 ? 3 : N.length;
    return `<div class="hns">${N.slice(0, cut).map(row).join('')}${N.length > cut ? `${open ? N.slice(cut).map(row).join('') : ''}<button class="hnm" data-act="hnmore">${open ? 'Weniger anzeigen' : `Weitere Hinweise (${N.length - cut})`}${ic('chevron', 14)}</button>` : ''}</div>`;
  }
  /* kleiner − Wert + Regler für eine number-Entität (Temperatur, Versatz) */
  _hStep(e, d, u, sign) {
    const v = this._num(e), x = this._s(e)?.attributes || {}, s = parseFloat(x.step) || 0.5;
    return `<div class="hoff"><button class="rbn" data-act="numstep" data-e="${e}" data-d="${-s}" ${v == null ? 'disabled' : ''}>${ic('minus', 16)}</button><span>${v == null ? '–' : (sign && v > 0 ? '+' : '') + de(v, d) + u}</span><button class="rbn" data-act="numstep" data-e="${e}" data-d="${s}" ${v == null ? 'disabled' : ''}>${ic('plus', 16)}</button></div>`;
  }
  /* Heizung eines Raums – ein Design für jede Heizung, egal ob Dynamische Heizungssteuerung, Advanced Heating Control
     oder nur ein Thermostat: Regler, Automatik/Manuell/Aus, Status-Kacheln, Thermostate, Verlauf. */
  _sHeat() {
    const r = this._c.rooms.find(x => x.id === this._sheet.id); if (!r || !r.climate) return `<div class="grab"></div><div class="empty">Kein Thermostat für diesen Raum.</div>`;
    const I = this._room(r), cl = I.cl, D = I.dh;
    if (!cl || !D) return `<div class="grab"></div><div class="sh"><div class="ico">${ic('thermo', 24)}</div><div><h2>Heizung · ${esc(r.name)}</h2><p>Thermostat nicht verfügbar</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    if (D.x) return this._sHeatDH(r, I, D);
    const at = cl.attributes || {}, e = r.climate, off = I.mode === 'off', heat = I.act === 'heating', auto = !off && D.auto, a = D.a;
    const cur = at.current_temperature ?? I.temp, tg = at.temperature, hum = at.current_humidity ?? I.hum;
    const status = off ? 'Heizung aus' : I.open || at.window_open || a.window_open ? 'Fenster offen – Heizung pausiert' : auto ? 'Automatik' + (D.label ? ' · ' + D.label : '') : heat ? 'Heizt gerade' : 'Bereit – Wunschtemperatur erreicht';
    const col = cur != null ? tempCol(cur) : '#fb923c', dial = this._hDial(cur, tg, off, off ? 'Heizung aus' : (auto ? 'Automatik' : 'Ziel') + ' <b>' + de(tg) + '°</b>', hum, col);
    const side = auto ? `<div class="hctl"><div class="hset"><b>${de(tg)}</b><span>Ziel der Automatik °C</span></div></div>`
      : `<div class="hctl"><button class="rbn" data-act="temp" data-e="${e}" data-d="-0.5" ${off ? 'disabled' : ''}>${ic('minus', 22)}</button><div class="hset"><b>${off ? '–' : de(tg)}</b><span>Wunsch °C</span></div><button class="rbn" data-act="temp" data-e="${e}" data-d="0.5" ${off ? 'disabled' : ''}>${ic('plus', 22)}</button></div>`;
    const m = off ? 'off' : auto ? 'auto' : 'heat';
    const seg = `<div class="seg hseg">${[...(D.kind ? [['auto', 'Automatik']] : []), ['heat', 'Manuell'], ['off', 'Aus']].map(([k, l]) => `<button class="${m === k ? 'on' : ''}" data-act="dhmode" data-room="${r.id}" data-m="${k}">${l}</button>`).join('')}</div>`;
    // Voreinstellungen (Better Thermostat) nur bei manueller Steuerung – in der Automatik setzt die Regelung die Temperatur
    const PL = { eco: 'Eco', comfort: 'Komfort', sleep: 'Schlafen', boost: 'Boost', away: 'Abwesend', home: 'Zuhause', activity: 'Aktiv' };
    let pt = null; try { pt = typeof at.bt_preset_heat_temperatures === 'string' ? JSON.parse(at.bt_preset_heat_temperatures) : at.bt_preset_heat_temperatures; } catch (x) { pt = null; }
    const presets = pt && !auto && !off ? (at.preset_modes || []).filter(k => k !== 'none') : [];
    const pre = presets.length ? `<div class="lab2">VOREINSTELLUNGEN</div><div class="hpre">${presets.map(k => `<button class="${at.preset_mode === k ? 'on' : ''}" data-act="cpreset" data-e="${e}" data-m="${k}"><b>${esc(PL[k] || k)}</b>${pt[k] != null ? `<span>${de(pt[k], 1)}°</span>` : ''}</button>`).join('')}</div>` : '';
    const P = this._plan(r), ht = this._heatTime(r), pm = parseFloat(a.preheat_minutes);
    const lc = at.last_change ? new Date(at.last_change).getTime() : new Date(cl.last_changed).getTime(), vm = at.next_valve_maintenance ? new Date(at.next_valve_maintenance) : null;
    const tiles = `<div class="dg">${this._tile(I.open || at.window_open || a.window_open ? 'Offen' : 'Zu', 'Fenster', 'window')}${ht != null ? this._tile(this._durTxt(ht), 'Heute geheizt', 'flame') : ''}${P?.mode ? this._tile(esc(P.mode) + (P.temp != null ? ` <small>${de(P.temp, 1)}°</small>` : ''), P.on === false ? 'Plan (Automatik aus)' : 'Plan gerade', 'cal') : ''}${P?.next ? this._tile(this._whenTxt(P.next), P.nextMode ? P.nextMode + ' ab' : 'Nächster Wechsel', 'clock') : ''}${!isNaN(pm) && pm > 0 ? this._tile(de(pm, 0) + ' Min.', 'Vorheizen', 'flame') : ''}${a.present != null ? this._tile(a.present ? 'Ja' : 'Nein', 'Jemand da', 'home') : ''}${!isNaN(lc) ? this._tile(this._rel(lc).replace('vor ', ''), 'Letzte Änderung', 'clock') : ''}${vm && !isNaN(vm) ? this._tile(vm.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }), 'Ventilwartung', 'wrench') : ''}</div>`;
    // Name ohne Raumnamen; bleibt nur ein Kürzel übrig (z. B. „BT“), heißt es einfach „Thermostat“
    const short = s => { const n = (s.attributes.friendly_name || s.entity_id).replace(new RegExp('^' + r.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'i'), '').replace(/[\s-]+$/, ''); return esc(n.length > 3 ? n : 'Thermostat'); };
    const trv = `<div class="lab2">THERMOSTATE · ${D.trv.length}</div><div class="mcol">${D.trv.map(s => { const x = s.attributes, un = !okv(s.state); return `<div class="xr"><div class="ico">${ic('thermo', 19)}</div><div class="grow" data-act="more" data-e="${s.entity_id}"><div class="t">${short(s)}</div><div class="s">${un ? 'nicht erreichbar' : s.state === 'off' ? 'Aus' : `misst ${de(x.current_temperature)} ° · Soll ${de(x.temperature)} °`}</div></div></div>`; }).join('')}</div>`;
    const notes = (a.decision_status && okv(a.decision_status) && a.decision_status !== D.label ? `<div class="card-note">${esc(String(a.decision_status))}</div>` : '')
      + (typeof at.errors === 'string' && at.errors !== '[]' && at.errors.length > 2 ? `<div class="card-note" style="color:#fb7185">Thermostat meldet: ${esc(at.errors)}</div>` : '') + (r.temp ? this._staleNote(r.temp) : '');
    [r.temp, r.hum].forEach(x => { if (x && !this._hist[x]) this._need.add(x); });
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic(r.icon, 24)}</div><div><h2>Heizung · ${esc(r.name)}</h2><p>${esc(status)}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="hhero ${heat ? 'heat' : ''}">${dial}<div class="hside">${side}${seg}</div></div>
      ${pre}${notes}<div class="lab2">STATUS</div>${tiles}${trv}
      ${this._trend(r, col)}
      <div class="hbtns"><button class="qb" data-act="sched">${ic('clock', 14)}Heizungsplan</button><button class="qb" data-act="room" data-room="${r.id}">${ic(r.icon, 14)}Zurück zum Raum</button></div>`;
  }

  /* ───────────── v7: Alter von Messwerten, Feuchte-Hinweis, Fully-Helligkeit ───────────── */
  _age(e) { const s = e && this._s(e); if (!s) return null; const t = new Date(s.last_reported || s.last_updated || s.last_changed).getTime(); return isNaN(t) ? null : Math.max(0, Date.now() - t); }
  _stale(e, min) { const a = this._age(e); return a != null && a > (min || this._c.stale_min || 240) * 6e4 ? a : null; }
  _agoTxt(ms) { const m = Math.round(ms / 6e4); return m < 60 ? m + ' Min.' : m < 2880 ? Math.round(m / 60) + ' Std.' : Math.round(m / 1440) + ' Tg.'; }
  _humLevel(I) { const w = this._c.hum_warn || 65; return I.hum == null || I.open || I.hum < w ? 0 : I.hum >= w + 10 ? 2 : 1; }
  _humHint(r, I) {
    const lv = this._humLevel(I); if (!lv) return '';
    return `<button class="hwarn l${lv}" data-act="vent">${ic('wind', 20)}<div><b>Luftfeuchte ${lv === 2 ? 'sehr ' : ''}hoch · ${de(I.hum, 0)} %</b><span>Fenster ist zu – Stoßlüften empfohlen</span></div></button>`;
  }
  _staleNote(e) { const a = this._stale(e); return a != null ? `<div class="card-note stn">${ic('clock', 14)}Raumsensor hat seit ${this._agoTxt(a)} nichts gemeldet – Werte evtl. veraltet</div>` : ''; }
  _camBadge() {
    const f = this._camFail || 0, a = this._camAt ? Date.now() - this._camAt : null;
    return f >= 2 || (a != null && a > 15e3) ? `${ic('clock', 13)}Kamerabild veraltet${a != null && a > 6e4 ? ' · vor ' + this._agoTxt(a) : ''}` : '';
  }
  /* Fully Kiosk: Helligkeit nach Tageszeit (nur Tablet-Version, nur wenn die Fully-JavaScript-Schnittstelle da ist) */
  _fullyOk() { return WALL_UI && typeof window.fully?.setScreenBrightness === 'function'; }
  _fullyApply(force) {
    if (!this._fullyOk()) return;
    const on = this._fuPref === '1', L = { day: 200, dusk: 120, night: 35, ...(this._c.fully_brightness || {}) };
    if (!on) { this._fuLast = null; return; }
    let v = L[this._app?.dataset.tod] ?? L.day;
    if (this._amb) v = Math.min(v, this._ambBy === 'night' ? 20 : 90);
    v = Math.max(1, Math.min(255, Math.round(v)));
    if (!force && this._fuLast === v) return;
    this._fuLast = v;
    try { window.fully.setScreenBrightness(v); } catch (e) { /* optional */ }
  }
  /* Wandtablet über Home Assistant (Fully-Integration): geht von jedem Gerät aus, auch vom Handy */
  _tabletSet() {
    const T = this._c.tablet, b = T && this._s(T.brightness); if (!b) return '';
    const v = parseFloat(b.state), mx = parseFloat(b.attributes.max) || 255, au = T.auto && this._s(T.auto), bat = this._num(T.battery), pl = this._val(T.plugged) === 'on';
    const pct = isNaN(v) ? null : Math.round(v / mx * 100), L = [['35', 'Dunkel'], ['120', 'Mittel'], ['200', 'Hell'], [String(mx), 'Max']];
    return `<div class="lab2">${esc((T.name || 'Wandtablet').toUpperCase())} · HELLIGKEIT</div>
      <div class="hctl" style="margin-bottom:10px"><button class="rbn" data-act="tbright" data-d="-20" aria-label="Dunkler">${ic('minus', 22)}</button><div class="hset"><b>${pct == null ? '–' : pct + ' %'}</b><span>${bat != null ? `Akku ${de(bat, 0)} %${pl ? ' · lädt' : ''}` : 'Bildschirm'}</span></div><button class="rbn" data-act="tbright" data-d="20" aria-label="Heller">${ic('plus', 22)}</button></div>
      <div class="seg wide">${L.map(([x, l]) => `<button class="${!isNaN(v) && Math.abs(v - +x) < 3 ? 'on' : ''}" data-act="tbright" data-v="${x}">${l}</button>`).join('')}</div>
      ${au ? `<div class="card-note" style="margin-top:12px">Automatisch nach Tageszeit (tags hell, Dämmerung mittel, nachts dunkel)</div><div class="seg wide">${[['on', 'An'], ['off', 'Aus']].map(([x, l]) => `<button class="${au.state === x ? 'on' : ''}" data-act="tauto" data-m="${x}">${l}</button>`).join('')}</div>${au.state === 'on' ? '<div class="card-note">Von Hand gestellte Helligkeit gilt bis zum nächsten Wechsel der Tageszeit.</div>' : ''}` : ''}`;
  }
  _fullySet() {
    if (!this._fullyOk()) return '';
    const on = this._fuPref === '1', seg = `<div class="seg wide">${[['1', 'Automatisch'], ['0', 'Aus']].map(x => `<button class="${(on ? '1' : '0') === x[0] ? 'on' : ''}" data-act="fuauto" data-m="${x[0]}">${x[1]}</button>`).join('')}</div>`;
    return `<div class="lab2">TABLET-HELLIGKEIT (FULLY)</div>${seg}<div class="card-note">Standard: Aus – die Helligkeit regelt eine Home-Assistant-Automation. „Automatisch“ dimmt stattdessen direkt über das Dashboard: tags hell, abends gedimmt, nachts dunkel.</div>`;
  }

  /* ───────────── v8: Kinder-Handy (Google Family Link) mit PIN ───────────── */
  _kids() { return (this._c.kidphones || []).filter(k => k && this._s(k.lock)); }
  _kidInfo(k) {
    const sw = this._s(k.lock), a = (sw && sw.attributes) || {}, off = !sw || sw.state === 'unavailable' || sw.state === 'unknown';
    const code = Number(a.lock_override_code), nv = e => { const v = e && parseFloat(this._val(e)); return isNaN(v) ? null : v; };
    const manual = !!a.locked || code === 1 || code === 7, freed = !manual && code === 4;
    let usable = !off && (sw.state === 'on' || freed);
    const bonus = a.bonus_minutes != null ? Number(a.bonus_minutes) : (nv(k.bonus) || 0);
    const used = nv(k.used), lim = this._s(k.limit)?.attributes || {};
    const limit = lim.enabled ? Number(lim.configured_minutes) || null : null;
    let reason = '', wait = false;
    const op = this._kidOpt;
    if (op && op.e === k.lock && Date.now() - op.t < 30000 && op.sig === JSON.stringify([sw?.state, a.lock_override_code, a.bonus_minutes, a.locked])) { wait = true; if (op.a === 'sperren') usable = false; if (op.a === 'entsperren') usable = true; }
    if (off) reason = 'Keine Verbindung zu Family Link';
    else if (wait) reason = op.a === 'sperren' ? 'Sperre wird übertragen …' : op.a === 'entsperren' ? 'Freigabe wird übertragen …' : 'Bonus wird übertragen …';
    else if (freed) reason = 'Manuell entsperrt (Sperre aufgehoben)';
    else if (usable) reason = bonus > 0 ? `inkl. ${Math.round(bonus)} Min. Bonus` : 'Keine Sperre aktiv';
    else if (manual) reason = 'Manuell gesperrt';
    else if (a.daily_limit_reached || this._val(k.reached) === 'on') reason = 'Tageslimit erreicht';
    else if (a.bedtime_active || this._val(k.bed) === 'on') reason = 'Schlafenszeit';
    else if (a.school_time_active || this._val(k.school) === 'on') reason = 'Schulzeit';
    else reason = 'Gesperrt';
    return { sw, a, off, usable, manual, bonus, used, limit, reason, wait, tone: off ? 'warn' : usable ? 'live' : 'hot' };
  }
  _kidNext(k) {
    const a = this._s(k.next)?.attributes || {}, hm = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); };
    const day = s => { const d = new Date(s); if (isNaN(d)) return ''; const t0 = new Date(); t0.setHours(0, 0, 0, 0); const n = Math.round((new Date(d).setHours(0, 0, 0, 0) - t0.getTime()) / 864e5); return n === 0 ? 'heute' : n === 1 ? 'morgen' : d.toLocaleDateString('de-DE', { weekday: 'short' }); };
    if (a.bedtime_active && a.bedtime_end) return 'Schlafenszeit bis ' + hm(a.bedtime_end);
    if (a.schooltime_active && a.next_scheduled_end) return 'Schulzeit bis ' + hm(a.next_scheduled_end);
    if (a.next_scheduled_start) { const t = a.next_scheduled_type === 'bedtime' ? 'Schlafenszeit' : a.next_scheduled_type === 'school_time' ? 'Schulzeit' : 'Sperre'; return `${t} ${day(a.next_scheduled_start)} ${hm(a.next_scheduled_start)}`; }
    return '';
  }
  _kidSchool(k) {
    const a = this._s(k.school)?.attributes || {}, now = new Date(), pad = n => String(n).padStart(2, '0');
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`, hm = n => `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const cur = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const win = String(k.schoolWin && this._val(k.schoolWin) || ''), o = win.startsWith(today) ? win.split('|') : null;
    const flag = !!k.schoolFree && this._val(k.schoolFree) === 'on';
    const has = !!(k.schoolFree && k.schoolWin && this._s(k.schoolFree) && this._s(k.schoolWin));
    let s0 = a.schooltime_start && String(a.schooltime_start).startsWith(today) ? String(a.schooltime_start).slice(11, 16) : '', e0 = s0 && a.schooltime_end ? String(a.schooltime_end).slice(11, 16) : '';
    const os = o && o.length === 3 ? o[1] : '', oe = o && o.length === 3 ? o[2] : '';
    const ws = os || s0, we = oe || e0, mod = !!o;
    let st = 'none', title = 'Heute keine Schulzeit', sub = 'Wochenende, Ferien oder kein Plan für heute', ico = 'sun', tone = 'dim';
    if (mod && flag) { st = 'free'; title = 'Heute schulfrei'; sub = ws ? `Geplant war ${ws}–${we} Uhr · aufgehoben` : 'Schulzeit aufgehoben'; ico = 'sun'; tone = 'live'; }
    else if (mod) { st = 'ended'; title = 'Schule vorzeitig beendet'; sub = ws ? `Geplant war ${ws}–${we} Uhr` : ''; ico = 'check'; tone = 'live'; }
    else if (ws && cur < ws) { st = 'soon'; title = `Schule ab ${ws} Uhr`; sub = `bis ${we} Uhr`; ico = 'backpack'; tone = 'warn'; }
    else if (ws && cur < we) { st = 'run'; title = 'Schulzeit läuft'; sub = `${ws}–${we} Uhr`; ico = 'backpack'; tone = 'hot'; }
    else if (ws) { st = 'done'; title = 'Schule vorbei'; sub = `${ws}–${we} Uhr`; ico = 'check'; tone = 'dim'; }
    return { has, st, title, sub, ico, tone, mod, ws, we };
  }
  _kidRows() {
    return this._kids().map((k, i) => {
      const I = this._kidInfo(k), SC = this._kidSchool(k), u = (I.used != null ? ` · ${Math.round(I.used)} Min. heute` : '') + (SC.has && SC.st === 'free' ? ' · schulfrei' : '');
      return `<button class="xr kid" data-act="kid" data-i="${i}"><div class="ico">${ic('phone', 19)}</div><div><div class="t">${esc(k.title || (k.name + 's Handy'))}</div><div class="s">${I.usable ? 'Nutzbar' : esc(I.reason)}${I.usable && I.bonus > 0 ? ' · Bonus' : ''}${u}</div></div><span class="kdot ${I.off ? 'off' : I.usable ? 'ok' : 'lk'}"></span></button>`;
    });
  }
  _sKid() {
    const i = this._sheet.i || 0, k = this._kids()[i];
    if (!k) return `<div class="grab"></div><div class="sh"><div class="ico">${ic('phone', 24)}</div><div><h2>Handy</h2><p>Nicht verfügbar</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div><div class="empty">Das Gerät wurde in Home Assistant nicht gefunden. Ist die Family-Link-Integration geladen?</div>`;
    const I = this._kidInfo(k), ttl = k.title || (k.name + 's Handy'), nxt = this._kidNext(k), busy = !!this._kidBusy, SC = this._kidSchool(k), ok = Date.now() < (this._kidUntil || 0) && this._kidPin;
    const tiles = `<div class="dg kdg">${this._tile(I.used != null ? Math.round(I.used) + ' Min.' : '–', 'Heute genutzt', 'clock')}${this._tile(I.bonus > 0 ? Math.round(I.bonus) + ' Min.' : 'Kein', 'Bonuszeit', 'plus')}${this._tile(I.limit ? I.limit + ' Min.' : 'Kein Limit', 'Tageslimit', 'gauge')}${this._tile(nxt ? esc(nxt) : '–', 'Nächste Sperre', 'bed').replace('class="dt"', 'class="dt kfull"')}</div>`;
    const b = (a, cls, ico, txt, sub) => `<button class="kb ${cls || ''}" data-act="kact" data-i="${i}" data-a="${a}" ${busy ? 'disabled' : ''}>${ic(ico, 22)}<b>${txt}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('phone', 24)}</div><div><h2>${esc(ttl)}</h2><p>${I.off ? 'Keine Verbindung' : I.usable ? 'Nutzbar' : esc(I.reason)}${nxt && !I.off ? ' · ' + esc(nxt) : ''}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      <div class="vst ${I.tone}"><div class="vsi">${ic(I.usable ? 'unlock' : 'lock', 26)}</div><div class="vsx"><div class="vkick">STATUS</div><div class="vh1">${I.off ? 'Offline' : I.usable ? 'Handy nutzbar' : 'Handy gesperrt'}</div><div class="vh2">${esc(I.reason)}</div></div></div>
      ${tiles}
      <div class="lab2">${ic(ok ? 'unlock' : 'lock', 13)} STEUERUNG · ${ok ? 'PIN akzeptiert' : 'nur mit PIN'}</div>
      <div class="kgrid k1">${I.usable ? b('sperren', 'danger', 'lock', 'Handy sperren', 'sofort, bis du es freigibst') : b('entsperren', 'good', 'unlock', 'Handy entsperren', 'hebt die Sperre auf')}</div>
      ${SC.has ? `<div class="lab2">${ic('backpack', 13)} SCHULZEIT HEUTE</div><div class="ksc ${SC.tone}"><div class="ksi">${ic(SC.ico, 22)}</div><div><b>${esc(SC.title)}</b><span>${esc(SC.sub)}</span></div></div><div class="kgrid k2">${SC.mod ? b('schule_normal', '', 'refresh', 'Wie geplant', 'Schulzeit wiederherstellen') : ''}${!SC.mod && (SC.st === 'soon' || SC.st === 'run') ? b('schule_frei', '', 'sun', 'Heute schulfrei', 'nur heute, Plan bleibt') : ''}${!SC.mod && SC.st === 'run' ? b('schule_aus', '', 'check', 'Schule jetzt aus', 'Schulzeit sofort beenden') : ''}</div>` : ''}
      <div class="lab2">${ic('plus', 13)} BONUSZEIT GEBEN</div>
      <div class="kgrid k3">${b('bonus15', '', 'plus', '+15', 'Minuten')}${b('bonus30', '', 'plus', '+30', 'Minuten')}${b('bonus60', '', 'plus', '+60', 'Minuten')}</div>
      <div class="kgrid k2">${I.bonus > 0 ? b('bonus_reset', '', 'refresh', 'Bonus zurücksetzen', Math.round(I.bonus) + ' Min. aktiv') : ''}<button class="kb" data-act="kact" data-i="${i}" data-a="ring">${ic('bell', 22)}<b>Handy klingeln</b><small>zum Wiederfinden · ohne PIN</small></button></div>
      <div class="card-note">Sperren, Bonuszeit und Schulzeit funktionieren nur mit PIN. Schulzeit ändert nur den heutigen Tag, der Wochenplan bleibt. An Ferien und Feiertagen setzt Home Assistant die Schulzeit automatisch auf frei. Ein Skript in Home Assistant prüft die PIN zusätzlich. Die PIN gilt danach 90 Sekunden. Ein aktiver Bonus hebt Schlafenszeit, Schulzeit und Tageslimit auf, aber nicht eine manuelle Sperre.</div>`;
  }
  _kidAct(i, a) {
    const k = this._kids()[i]; if (!k || this._kidBusy) return;
    if (a === 'ring') { this._h.callService('button', 'press', { entity_id: k.ring }); this._toast('Handy klingelt 🔔'); return; }
    if (Date.now() < (this._kidUntil || 0) && this._kidPin) return this._kidRun(i, a);
    this._kidPend = { i, a }; this._pin = ''; this._pinBad = 0; this._sheet = { t: 'pin', kid: true, i }; this._renderSheet();
  }
  _kidRun(i, a) {
    const MSG = { sperren: 'Handy gesperrt 🔒', entsperren: 'Handy entsperrt 🔓', bonus15: '+15 Min. Bonus gegeben', bonus30: '+30 Min. Bonus gegeben', bonus60: '+60 Min. Bonus gegeben', bonus_reset: 'Bonus zurückgesetzt', schule_frei: 'Heute schulfrei ☀️', schule_aus: 'Schule beendet ✓', schule_normal: 'Schulzeit wie geplant' };
    const sv = String(this._c.kidScript || 'script.kinderhandy_aktion').replace(/^script\./, '');
    this._kidBusy = a; if (this._sheet?.t === 'kid') this._renderSheet();
    let p; try { p = this._h.callService('script', sv, { aktion: a, pin: this._kidPin }); } catch (e) { p = Promise.reject(e); }
    const k0 = this._kids()[i], sw0 = k0 && this._s(k0.lock), a0 = (sw0 && sw0.attributes) || {};
    Promise.resolve(p).then(() => { if (k0) this._kidOpt = { e: k0.lock, a, t: Date.now(), sig: JSON.stringify([sw0?.state, a0.lock_override_code, a0.bonus_minutes, a0.locked]) }; this._toast(MSG[a] || 'Erledigt'); }).catch(e => {
      const m = String((e && (e.message || e.error)) || e || '');
      if (/pin/i.test(m)) { this._kidUntil = 0; this._kidPin = ''; this._toast('Falsche PIN ✕'); } else this._toast('Aktion fehlgeschlagen' + (m ? ': ' + m : ''), 4200);
    }).finally(() => { this._kidBusy = null; if (this._sheet?.t === 'kid') this._renderSheet(); });
  }
  _kidActTxt() {
    const a = this._kidPend?.a, T = { sperren: 'das Sperren', entsperren: 'das Entsperren', bonus15: '+15 Min. Bonus', bonus30: '+30 Min. Bonus', bonus60: '+60 Min. Bonus', bonus_reset: 'das Zurücksetzen des Bonus', schule_frei: 'Heute schulfrei', schule_aus: 'Schule jetzt aus', schule_normal: 'Schulzeit wie geplant', tv_entsperren: 'das Entsperren des Fernsehers', tv_schutz_aus: 'das Ausschalten der Kindersicherung', tv_bestaetigen: 'die Bestätigung' };
    return T[a] || (this._kidPend?.tv ? 'den Fernseher' : 'Leonies Handy');
  }
  _kidPinOk(pin) {
    const p = this._kidPend || { i: this._sheet?.i || 0, a: null };
    if (p.tv) {
      this._kidPin = pin; this._kidUntil = Date.now() + 9e4; this._kidPend = null; this._sheet = { t: 'tv' }; this._renderSheet();
      clearTimeout(this._kidTm); this._kidTm = setTimeout(() => { this._kidPin = ''; if (this._sheet?.t === 'tv') this._renderSheet(); }, 9.1e4);
      this._tvRun(p.op, p.e); return;
    }
    this._kidPin = pin; this._kidUntil = Date.now() + 9e4; this._kidPend = null;
    this._sheet = { t: 'kid', i: p.i }; this._renderSheet();
    clearTimeout(this._kidTm); this._kidTm = setTimeout(() => { this._kidPin = ''; if (this._sheet?.t === 'kid') this._renderSheet(); }, 9.1e4);
    if (p.a) this._kidRun(p.i, p.a);
  }

  /* ───────────── v9: Alarm-Banner (Waschmaschine, offene Fenster) und Schnellaktionen für beliebige Geräte ───────────── */
  _alertsHome() {
    const A = [], c = this._c, wa = c.alerts && c.alerts.washer;
    if (wa && wa.state && this._s(wa.state)) {
      const st = this._val(wa.state), nm = wa.name || 'Waschmaschine', s = this._s(wa.state);
      if (st === 'finished') {
        const t = new Date(s.last_changed).getTime(), ag = isNaN(t) ? null : Math.max(0, Date.now() - t), can = wa.unload && this._s(wa.unload) && this._val(wa.unload) !== 'unavailable';
        A.push({ id: 'wash', cls: 'ok', icon: 'check', text: nm + ' fertig', sub: (ag != null ? 'seit ' + this._agoTxt(ag) : '') + (can ? ' · tippen = ausgeräumt' : ''), act: can ? 'quick' : 'nav', attrs: can ? `data-e="${esc(wa.unload)}"` : 'data-v="home"' });
      } else if (['running', 'starting', 'rinse', 'ending', 'paused', 'user_paused'].includes(st)) {
        const pct = wa.pct ? this._num(wa.pct) : null, left = wa.left && okv(this._val(wa.left)) && this._val(wa.left) !== '0' ? this._val(wa.left) + (this._unit(wa.left) ? ' ' + this._unit(wa.left) : '') : '';
        A.push({ id: 'wash', cls: st.includes('paus') ? 'warn' : 'info', icon: 'drop', text: nm + (st.includes('paus') ? ' pausiert' : ' läuft'), sub: left ? 'noch ' + left : (pct != null ? de(pct, 0) + ' %' : ''), pct, act: 'nav', attrs: 'data-v="home"' });
      }
    }
    const open = this._openRooms();
    if (open.length) {
      const w = this._wxNow(), h = new Date().getHours(), night = h >= 22 || h < 6, wet = /rain|pour|hail|snow/.test(w.cond || '') || (w.rain || 0) > 0, cold = w.temp != null && w.temp <= 3;
      if (night || wet || cold) A.unshift({ id: 'open', crit: true, cls: 'warn', icon: 'window', text: 'Fenster/Türen offen', sub: open.join(', ') + ' · ' + (wet ? 'es regnet' : cold ? 'Frost' : 'nachts'), act: 'nav', attrs: 'data-v="rooms"' });
    }
    A.push(...this._cleanAlerts());
    return A;
  }
  _banPick(AL) { const now = Date.now(), dis = this._banDis || {}; return (AL || this._alerts()).filter(a => a.crit && !(dis[a.id] && now - dis[a.id] < 36e5)); }
  _banner(AL) {
    const C = this._banPick(AL); if (!C.length) return '';
    const a = C[0];
    return `<div class="ban ${a.cls}" role="alert"><button class="bmain" data-act="${a.act}" ${a.attrs || ''}><span class="bni">${ic(a.icon, 22)}</span><span class="bnt"><b>${esc(a.text)}</b>${a.sub ? `<small>${esc(a.sub)}</small>` : ''}</span>${C.length > 1 ? `<em>+${C.length - 1}</em>` : ''}</button><button class="bnx" data-act="bandis" data-id="${esc(a.id)}" aria-label="Ausblenden">${ic('close', 16)}</button></div>`;
  }
  /* Handy-Startseite: genau eine Zeile für alle Hinweise. Der wichtigste steht ausgeschrieben da (Farbe nach Wichtigkeit),
     der Rest als Zähler; Tippen auf den Zähler öffnet die Liste. Ausgeblendete kritische Hinweise (×) bleiben eine Stunde weg. */
  _hintRow(AL) {
    const now = Date.now(), dis = this._banDis || {}, L = (AL || this._alerts()).filter(a => !(a.crit && dis[a.id] && now - dis[a.id] < 36e5));
    if (!L.length) return '';
    const a = L[0], n = L.length - 1;
    return `<div class="ban hr1 ${a.cls}${a.crit ? ' crit' : ''}" role="${a.crit ? 'alert' : 'status'}"><button class="bmain" data-act="${a.act}" ${a.attrs || ''}><span class="bni">${ic(a.icon, 20)}</span><span class="bnt"><b>${esc(a.text)}</b>${a.sub ? `<small${a.tmr ? ` data-tmr="${a.tmr}"` : ''}>${esc(a.sub)}</small>` : ''}</span></button>${n ? `<button class="bnm" data-act="hints" aria-label="Alle ${L.length} Hinweise zeigen">+${n}</button>` : ''}${a.crit ? `<button class="bnx" data-act="bandis" data-id="${esc(a.id)}" aria-label="Ausblenden">${ic('close', 16)}</button>` : ''}</div>`;
  }
  _sHints() {
    const AL = this._alerts();
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('alert', 24)}</div><div><h2>Hinweise</h2><p>${AL.length ? AL.length + (AL.length === 1 ? ' Hinweis' : ' Hinweise') + ' · Wichtiges zuerst' : 'Alles ruhig'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      ${AL.length ? `<div class="alerts hlist">${AL.map(a => this._alertHtml(a)).join('')}</div>` : '<div class="empty">✨ Keine Hinweise</div>'}`;
  }
  _qIcon(e) {
    const d = dom(e);
    return e.startsWith('builtin:') ? 'moon' : d === 'scene' ? 'sparkle' : d === 'light' ? 'bulb' : d === 'switch' ? 'plug' : d === 'cover' ? 'window' : d === 'input_boolean' ? 'cog' : 'play';
  }

  /* ───────────── v10: Putzplan (Integration „putzplan“) ───────────── */
  _pzTasks() { return this._memo('pz', () => this._pzTasks0()); }
  _pzTasks0() {
    const st = this._h.states, out = [];
    for (const e in st) {
      const s = st[e], a = s.attributes || {};
      if (!a.putzplan_task || !e.startsWith('sensor.')) continue;
      const n = x => (x == null || x === '' || isNaN(Number(x))) ? null : Number(x);
      let t = { e, name: a.task_name || a.friendly_name || e, room: a.room || 'Allgemein', st: s.state, iv: n(a.interval_days), since: n(a.days_since_done), until: n(a.days_until_due), over: n(a.days_overdue) || 0, today: !!a.done_today, mdi: String(a.icon || '').replace(/^mdi:/, ''), lu: s.last_updated };
      /* sofort anzeigen, bevor Home Assistant antwortet; verschwindet, sobald der echte Zustand da ist (oder nach 8 s) */
      const o = this._pzO && this._pzO[e];
      if (o) {
        if (o.lu !== s.last_updated || Date.now() - o.t > 8000) delete this._pzO[e];
        else if (o.k === 'done') t = Object.assign(t, { today: true, st: 'ok', over: 0, since: 0, until: t.iv });
        else if (o.k === 'undo' && o.prev) t = Object.assign(t, o.prev, { today: false });
      }
      out.push(t);
    }
    return out;
  }
  _pzRank(t) { return t.st === 'overdue' ? 0 : t.st === 'due_soon' ? 1 : t.st === 'unknown' ? 2 : t.st === 'ok' ? 3 : 4; }
  _pzSum() {
    const T = this._pzTasks(), over = T.filter(t => t.st === 'overdue'), soon = T.filter(t => t.st === 'due_soon');
    return { T, over, soon, never: T.filter(t => t.st === 'unknown').length };
  }
  _pzIv(iv) {
    if (!iv) return '';
    const M = { 1: 'täglich', 2: 'alle 2 Tage', 7: 'wöchentlich', 14: 'alle 2 Wochen', 21: 'alle 3 Wochen', 28: 'alle 4 Wochen', 30: 'monatlich', 31: 'monatlich', 60: 'alle 2 Monate', 90: 'vierteljährlich', 91: 'vierteljährlich', 92: 'vierteljährlich', 180: 'halbjährlich', 182: 'halbjährlich', 183: 'halbjährlich', 365: 'jährlich', 366: 'jährlich' };
    return M[iv] || (iv % 7 === 0 && iv <= 56 ? `alle ${iv / 7} Wochen` : `alle ${iv} Tage`);
  }
  _pzIcon(t) {
    const M = { 'mop': 'mop', 'window-closed-variant': 'window', 'window-frame': 'window', 'window-open-variant': 'window', 'robot-vacuum': 'robovac', 'vacuum': 'vacuum', 'washing-machine': 'washer', 'countertop': 'counter', 'sponge': 'sponge', 'bed-empty': 'bed', 'bed': 'bed', 'bed-double-outline': 'bed', 'bed-double': 'bed', 'dishwasher': 'dishwasher', 'air-filter': 'filter', 'shower': 'shower', 'shower-head': 'shower', 'fridge-outline': 'fridge', 'fridge': 'fridge', 'door': 'door', 'door-sliding': 'door', 'spray-bottle': 'spray', 'spray': 'spray', 'toilet': 'toilet', 'faucet': 'faucet', 'sink': 'faucet', 'coffee-maker': 'coffee', 'stove': 'stove', 'hand-wash-outline': 'handwash', 'hand-wash': 'handwash', 'range-hood': 'hood', 'rug': 'rug', 'trash-can-outline': 'trash', 'trash-can': 'trash', 'kettle': 'kettle', 'cupboard-outline': 'cupboard', 'cupboard': 'cupboard', 'snowflake': 'snow', 'mirror': 'mirror', 'pipe': 'drain', 'curtains': 'curtains', 'wall': 'wall', 'sofa': 'sofa', 'radiator': 'radiator', 'wardrobe-outline': 'wardrobe', 'light-switch': 'lswitch', 'shoe-print': 'shoe', 'teddy-bear': 'teddy', 'toy-brick-outline': 'brick', 'bag-personal-outline': 'backpack', 'table-furniture': 'table', 'microwave': 'microwave', 'toaster': 'toaster', 'water-check': 'waterfilter', 'broom': 'broom' };
    const n = t.name.toLowerCase();
    if (/ölen|schmieren/.test(n)) return 'wrench';
    if (/dichtung|gummi/.test(n)) return 'sponge';
    if (M[t.mdi] && ICONS[M[t.mdi]]) return M[t.mdi];
    const R = [
      [/fenster|glas|rahmen/, 'window'], [/schwamm/, 'sponge'], [/lappen|tücher|handtuch|bademat/, 'cloth'], [/toilette/, 'toilet'],
      [/dusch/, 'shower'], [/wanne|bad(?!ezimmer)/, 'bath'], [/abfluss|siphon/, 'drain'], [/spiegel/, 'mirror'], [/perlator|armatur|spüle|waschbecken|wasserhahn/, 'faucet'],
      [/gefrier|kühl|eis/, 'fridge'], [/herd|kochfeld|backofen|ofen/, 'stove'], [/dunst|fett/, 'hood'], [/mikrowelle/, 'microwave'], [/toaster/, 'toaster'],
      [/kaffee/, 'coffee'], [/wasserkocher/, 'kettle'], [/spülmaschine/, 'dishwasher'], [/waschmaschine|wäsche|hygienewasch/, 'washer'], [/wasserfilter|kartusche/, 'waterfilter'],
      [/filter|flusen/, 'filter'], [/staubsauger|saugen|absaugen/, 'vacuum'], [/wischen|boden|flur|eingang/, 'mop'], [/bett|matratze|kissen|decke/, 'bed'],
      [/teppich/, 'rug'], [/gardine|vorhang/, 'curtains'], [/heizkörper/, 'radiator'], [/kleiderschrank/, 'wardrobe'], [/schrank/, 'cupboard'],
      [/klinke|lichtschalter/, 'lswitch'], [/tür|balkontür/, 'door'], [/kuscheltier/, 'teddy'], [/spielzeug/, 'brick'], [/schulranzen|ranzen/, 'backpack'],
      [/möbel|tisch/, 'table'], [/polster|sofa/, 'sofa'], [/müll|eimer/, 'trash'], [/fugen|silikon|wand/, 'wall'], [/spray|desinfekt/, 'spray']
    ];
    for (const [re, k] of R) if (re.test(n) && ICONS[k]) return k;
    return 'broom';
  }
  _pzSub(t) {
    const iv = this._pzIv(t.iv), tail = iv ? ' · ' + iv : '', d = (n, one, many) => `${n} ${n === 1 ? one : many}`;
    if (t.today) return 'Heute erledigt' + tail;
    if (t.st === 'overdue') return `Überfällig seit ${d(t.over, 'Tag', 'Tagen')}` + tail;
    if (t.st === 'due_soon') return (t.until === 0 ? 'Heute fällig' : t.until === 1 ? 'Morgen fällig' : `In ${t.until} Tagen fällig`) + tail;
    if (t.st === 'ok') return (t.until != null ? `In ${d(t.until, 'Tag', 'Tagen')} fällig` : 'Erledigt') + tail;
    if (t.st === 'as_needed') return 'Bei Bedarf' + (t.since != null ? ` · zuletzt vor ${d(t.since, 'Tag', 'Tagen')}` : '');
    return iv ? iv.charAt(0).toUpperCase() + iv.slice(1) : 'Ohne Intervall';
  }
  _pzIso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  /* verteilt alle Aufgaben ohne Startdatum so auf die nächsten Wochen, dass pro Tag nur wenige dran sind */
  _pzPlan() {
    const U = this._pzTasks().filter(t => t.st === 'unknown' && t.iv).sort((a, b) => a.iv - b.iv || a.name.localeCompare(b.name, 'de'));
    const H = 120, load = new Array(H).fill(0), now = new Date(), res = [];
    for (const t of U) {
      const span = Math.min(t.iv, 42); let best = 0, bl = 1e9;
      for (let o = 0; o < span; o++) {
        let l = 0; for (let d = o; d < H; d += t.iv) l = Math.max(l, load[d]);
        l += o === 0 ? 0.4 : 0;
        if (l < bl) { bl = l; best = o; }
      }
      for (let d = best; d < H; d += t.iv) load[d]++;
      const last = new Date(now.getFullYear(), now.getMonth(), now.getDate() - t.iv + best);
      res.push({ e: t.e, o: best, last: this._pzIso(last) });
    }
    return res;
  }
  async _pzStart() {
    const P = this._pzPlan(), g = {};
    for (const p of P) (g[p.last] = g[p.last] || []).push(p.e);
    const st = this._pzSt(); if (st) { st.cf = false; st.f = 'today'; }
    try { await Promise.all(Object.keys(g).map(d => this._h.callService('putzplan', 'update_task', { entity_id: g[d], last_done: d }))); } catch (err) { this._toast('Start fehlgeschlagen'); return; }
    const t0 = P.filter(p => p.o === 0).length;
    this._toast(`Plan gestartet · heute ${t0} ${t0 === 1 ? 'Aufgabe' : 'Aufgaben'}`, 3500); this._pzRefresh();
  }
  _cleanRows() {
    const S = this._pzSum(); if (!S.T.length || WALL_UI || !this._pzOn() || this._pzCard(0, 5)) return [];
    return [`<button class="xr kid" data-act="pz"><div class="ico">${ic('broom', 19)}</div><div><div class="t">Putzplan</div><div class="s">Alles sauber</div></div><span class="kdot ok"></span></button>`];
  }
  /* Karte „Heute putzen“ für die Startseite (n = max. Zeilen) */
  _pzCard(i, n, fit = 0) {
    const S = this._pzSum(); if (!S.T.length || !this._pzOn()) return '';
    const sched = S.T.filter(t => t.st !== 'as_needed'), U = S.T.filter(t => t.st === 'unknown');
    if (U.length && U.length === sched.length) return `<button class="c pzc pzfresh tap" style="--i:${i}" data-act="pz"><div class="ico">${ic('broom', 20)}</div><div><div class="t">Putzplan · noch nicht gestartet</div><div class="s">${U.length} Aufgaben – jetzt auf die Wochen verteilen</div></div><span class="pzv">${ic('chevron', 16)}</span></button>`;
    const due = S.T.filter(t => !t.today && (t.st === 'overdue' || (t.st === 'due_soon' && t.until === 0))).sort((a, b) => b.over - a.over || a.room.localeCompare(b.room, 'de') || a.name.localeCompare(b.name, 'de'));
    const done = S.T.filter(t => t.today).length, tot = due.length + done;
    if (!tot) return '';
    if (!due.length) return `<button class="c pzc pzfresh tap" style="--i:${i}" data-act="pz"><div class="ico ok">${ic('check', 20)}</div><div><div class="t">Heute alles geputzt</div><div class="s">${done} ${done === 1 ? 'Aufgabe' : 'Aufgaben'} erledigt</div></div><span class="pzv">${ic('chevron', 16)}</span></button>`;
    const rows = due.slice(0, n + fit).map((t, k) => `<div class="pzr ${t.st === 'overdue' ? 'o' : 'd'}${k >= n ? ' fi fh" data-fp="1' : ''}" data-sw="${esc(t.e)}"><div class="ico">${ic(this._pzIcon(t), 18)}</div><div><div class="t">${esc(t.name)}</div><div class="s">${esc(t.st === 'overdue' ? 'Überfällig seit ' + t.over + (t.over === 1 ? ' Tag' : ' Tagen') + ' · ' + t.room : t.room + (t.iv ? ' · ' + this._pzIv(t.iv) : ''))}</div></div><button class="pzb2" data-act="pzdone" data-e="${esc(t.e)}" aria-label="Erledigt">${ic('check', 18)}</button></div>`).join('');
    const more = due.length - rows.split('class="pzr ').length + 1;
    return `<div class="c pzc fix" style="--i:${i}"><div class="h">${ic('broom', 14)}Heute putzen<span class="r">${done} von ${tot} erledigt</span></div><div class="pzbar"><i style="width:${Math.round(100 * done / tot)}%"></i></div>${rows}<button class="pzmore" data-act="pz"><span class="fm" data-n="${more}">${more > 0 ? '+ ' + more + ' weitere · ' : ''}</span>Putzplan öffnen<span class="pzv">${ic('chevron', 14)}</span></button></div>`;
  }
  _cleanAlerts() { return []; }
  _pzSt() { return this._sheet && this._sheet.t === 'clean' ? this._sheet : this._v === 'clean' ? (this._pzp = this._pzp || {}) : null; }
  _pzRefresh() {
    const pq = this.shadowRoot.getElementById('pzq'), foc = pq && this.shadowRoot.activeElement === pq, pos = pq ? pq.selectionStart : 0;
    if (this._sheet && this._sheet.t === 'clean') this._renderSheet(); else { this._sig = ''; this._render(); }
    if (foc) { const p2 = this.shadowRoot.getElementById('pzq'); if (p2) { p2.focus(); try { p2.setSelectionRange(pos, pos); } catch (x) { } } }
  }
  /* Putzplan als eigene Ansicht (Standard) oder als Fenster; pro Gerät umschaltbar, Vorgabe per YAML putzplan_view: false */
  /* Putzplan auf dem Dashboard zeigen oder ganz ausblenden; pro Gerät umschaltbar, Vorgabe per YAML putzplan: false */
  _pzOn() { return this._pzsPref != null ? this._pzsPref === '1' : this._c?.putzplan !== false; }
  _pzView() { return this._pzvPref != null ? this._pzvPref === '1' : this._c?.putzplan_view !== false; }
  _sClean() {
    const S = this._pzSum(), T = S.T;
    const head = `<div class="grab"></div><div class="sh"><div class="ico">${ic('broom', 24)}</div><div><h2>Putzplan</h2><p>${T.length} Aufgaben${S.over.length ? ' · ' + S.over.length + ' überfällig' : ''}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    if (!T.length) return head + '<div class="empty">Keine Putzplan-Aufgaben gefunden. Ist die Integration „Putzplan“ geladen?</div>';
    return head + this._cleanBody(this._sheet);
  }
  _vClean() {
    const S = this._pzSum(), T = S.T;
    const h = `<div class="vh"><div><h1>Putzplan</h1><p>${T.length} Aufgaben${S.over.length ? ' · ' + S.over.length + ' überfällig' : ''}</p></div><button class="vbt big pzhome" data-act="nav" data-v="home">${ic('chevron', 15)}<span>Zurück</span></button></div>`;
    if (!T.length) return h + '<div class="empty">Keine Putzplan-Aufgaben gefunden. Ist die Integration „Putzplan“ geladen?</div>';
    return h + `<div class="pzpage">${this._cleanBody(this._pzSt())}</div>`;
  }
  _cleanBody(st) {
    const S = this._pzSum(), T = S.T, f = st.f || 'today', q = (st.q || '').trim().toLowerCase();
    const sched = T.filter(t => t.st !== 'as_needed'), U = T.filter(t => t.st === 'unknown'), fresh = U.length > 0 && U.length === sched.length;
    const plan = U.length ? this._pzPlan() : [], p0 = plan.filter(p => p.o === 0).length, p7 = plan.filter(p => p.o < 7).length;
    const tone = fresh ? 'hot' : S.over.length ? 'hot' : S.soon.length ? 'warn' : 'live';
    const h1 = fresh ? 'Noch nicht gestartet' : S.over.length ? S.over.length + ' überfällig' : S.soon.length ? S.soon.length + ' bald fällig' : U.length ? 'Nichts fällig' : 'Alles sauber';
    const h2 = fresh ? `${U.length} Aufgaben ohne Startdatum` : `${S.soon.length && S.over.length ? S.soon.length + ' weitere bald fällig · ' : ''}${U.length ? U.length + ' ohne Startdatum · ' : ''}${T.length} Aufgaben`;
    const status = `<div class="vst ${tone}"><div class="vsi">${ic(fresh ? 'play' : S.over.length ? 'alert' : 'check', 26)}</div><div class="vsx"><div class="vkick">STATUS</div><div class="vh1">${h1}</div><div class="vh2">${h2}</div></div></div>`;
    let go = '';
    if (U.length) {
      go = st.cf
        ? `<div class="pzcf"><div class="pzct">Aufgaben verteilen?</div><div class="pzcs">${U.length} Aufgaben ohne Startdatum werden auf die nächsten Wochen verteilt: heute ${p0}, in den nächsten 7 Tagen ${p7}. Pro Aufgabe lässt sich das später mit „Rückgängig“ zurücknehmen.</div><div class="pzcb"><button class="vbt pzgo" data-act="pzgo">Jetzt starten</button><button class="vbt" data-act="pzcancel">Abbrechen</button></div></div>`
        : `<button class="vbt pzgo pzgo1" data-act="pzstart">${ic('play', 16)}<span>${fresh ? 'Plan starten' : U.length + ' Aufgaben ohne Startdatum verteilen'}</span></button>`;
    }
    const isToday = t => t.today || t.st === 'overdue' || (t.st === 'due_soon' && t.until === 0);
    const nToday = T.filter(t => !t.today && isToday(t)).length;
    const chips = `<div class="qfl" style="margin-top:12px">${[['today', 'Heute'], ['due', 'Fällig'], ['all', 'Alle']].map(x => `<button class="qfc ${x[0] === f && !q ? 'on' : ''}" data-act="pzf" data-e="${x[0]}"${x[0] === 'today' ? ' aria-label="Heute: überfällig, heute fällig und erledigt"' : ''}>${x[1]}${x[0] === 'today' && nToday ? `<b style="margin-left:6px;font-weight:700;font-variant-numeric:tabular-nums">${nToday}</b>` : ''}</button>`).join('')}<button class="qfc pzstb" data-act="pzstat" aria-label="Letzte 7 Tage">${ic('list', 13)} 7 Tage</button></div><input id="pzq" class="pzq" type="search" placeholder="Aufgabe oder Raum suchen …" value="${esc(st.q || '')}" autocomplete="off" enterkeyhint="search">`;
    const view = q ? 'all' : f;
    const list = q ? T.filter(t => (t.name + ' ' + t.room).toLowerCase().includes(q)) : view === 'due' ? T.filter(t => !t.today && (t.st === 'overdue' || t.st === 'due_soon')) : view === 'today' ? T.filter(isToday) : T;
    const rooms = {}; for (const t of list) (rooms[t.room] = rooms[t.room] || []).push(t);
    const key = r => Math.min(...rooms[r].map(t => this._pzRank(t)));
    const order = Object.keys(rooms).sort((a, b) => key(a) - key(b) || a.localeCompare(b, 'de'));
    this._pzCol = this._pzCol || {};
    const row = t => {
      const cls = t.today ? 'k' : t.st === 'overdue' ? 'o' : t.st === 'due_soon' ? 'd' : t.st === 'ok' ? 'k' : '';
      return `<div class="vr pz ${cls}"${t.today ? '' : ` data-sw="${esc(t.e)}"`}><div class="ico">${ic(this._pzIcon(t), 19)}</div><div><div class="t">${esc(t.name)}</div><div class="s">${esc(this._pzSub(t))}</div></div>${t.today ? `<button class="vbt pzu" data-act="pzundo" data-e="${esc(t.e)}" aria-label="Rückgängig">${ic('refresh', 15)}<span>Rückgängig</span></button>` : `<button class="vbt pzb" data-act="pzdone" data-e="${esc(t.e)}" aria-label="Erledigt">${ic('check', 18)}<span>Erledigt</span></button>`}</div>`;
    };
    const sortR = a => a.sort((x, y) => this._pzRank(x) - this._pzRank(y) || y.over - x.over || (x.until ?? 1e9) - (y.until ?? 1e9) || x.name.localeCompare(y.name, 'de'));
    const group = r => {
      const all = T.filter(t => t.room === r), cur = all.filter(t => t.today || t.st === 'ok' || t.st === 'as_needed').length, k = view + ':' + r;
      const worst = key(r), def = q ? false : view === 'all' ? worst > 1 : false, col = k in this._pzCol ? this._pzCol[k] : def;
      const kid = /^kinderzimmer/i.test(r), star = kid ? all.filter(t => t.since != null && t.since <= 6).length : 0;
      const info = view === 'all' || q ? `<span class="pzp"><i style="width:${Math.round(100 * cur / all.length)}%"></i></span><span class="pzc">${cur}/${all.length}</span>` : `<span class="pzc">${rooms[r].length}</span>`;
      return `<div class="pzg"><button class="pzh${col ? ' c' : ''}" data-act="pzroom" data-id="${esc(k)}" data-c="${col ? 1 : 0}"><span class="pzn">${esc(r.toUpperCase())}</span>${kid ? `<span class="pzs" title="in den letzten 7 Tagen erledigt">★ ${star} diese Woche</span>` : ''}${info}<span class="pzv">${ic('chevron', 14)}</span></button>${col ? '' : sortR(rooms[r]).map(row).join('')}</div>`;
    };
    const body = order.length ? order.map(group).join('') : q ? `<div class="empty">Keine Aufgabe zu „${esc(st.q)}“ gefunden.</div>` : view === 'today' ? `<div class="empty">Heute ist nichts dran. ✨</div>` : `<div class="empty">Nichts fällig. Unter „Alle" siehst du alle ${T.length} Aufgaben.</div>`;
    const doneS = view === 'today' && list.length ? `<div class="lab2">HEUTE · ${nToday} OFFEN · ${list.filter(t => t.today).length} ERLEDIGT</div>` : '';
    return status + go + chips + doneS + `<div class="pzl">${body}</div>` + `<div class="card-note">„Erledigt" setzt das Datum auf heute, nach rechts wischen geht auch. Intervalle und Aufgaben änderst du in der Putzplan-Integration.</div>`;
  }
  _pzOpt(e, k, prev) {
    this._pzO = this._pzO || {};
    this._pzO[e] = { k, t: Date.now(), lu: this._h.states[e]?.last_updated, prev };
    this._pzRefresh();
  }
  _pzCall(e, svc, ok) {
    let p; try { p = this._h.callService('putzplan', svc, { entity_id: e }); } catch (x) { p = Promise.reject(x); }
    Promise.resolve(p).catch(() => { if (this._pzO) delete this._pzO[e]; this._pzRefresh(); this._toast('Speichern fehlgeschlagen – bitte nochmal'); });
  }
  _pzDone(e) {
    const t0 = this._pzTasks().find(t => t.e === e), prev = t0 ? { st: t0.st, over: t0.over, since: t0.since, until: t0.until } : null;
    (this._pzPrev = this._pzPrev || {})[e] = prev;
    this._pzOpt(e, 'done', prev);
    this._pzCall(e, 'mark_done');
    this._toast((this._name(e).replace(/^Putzplan\s+/, '')) + ' erledigt ✓ · Rückgängig', 4500, { act: 'pzundo', e });
  }
  _pzUndo(e) {
    const prev = this._pzPrev && this._pzPrev[e];
    this._pzOpt(e, 'undo', prev);
    this._pzCall(e, 'undo_done');
    this._toast('Rückgängig gemacht');
  }

/* ───────────── pz44: Reiter Deezer auf der Radioseite · Deezer-Katalog durchsuchen, Alexa spielt den Treffer ───────────── */
  /* Gesucht wird im öffentlichen Deezer-Katalog über _dzJsonp (abgeschottetes iframe, ohne Anmeldung). pz49: Abgespielt wird über
     die Deezer-Suche von Alexa Media (play_media DEEZER, „das Album … von …“); den Sprachbefehl als Text („spiele … auf Deezer“)
     verstand Alexa oft nicht und blieb stumm. Echos ohne Alexa Media, oder wenn nach 15 s nichts Neues läuft, bekommen den
     Sprachbefehl über _rdCall. Deezer muss in der Alexa-App verknüpft sein. Favoriten: radio.dz.favorites (name, cmd, genre, emoji). */
  _dzTypes() { return [['playlist', 'Playlists'], ['artist', 'Künstler'], ['album', 'Alben'], ['track', 'Titel']]; }
  _dzType() {
    if (this._dzT == null) { try { this._dzT = localStorage.getItem('home-aurora-dztype') || 'playlist'; } catch (e) { this._dzT = 'playlist'; } }
    return this._dzTypes().some(t => t[0] === this._dzT) ? this._dzT : 'playlist';
  }
  _dzFavs() {
    const D = { ...DEFAULTS.radio.dz, ...(this._rdC().dz || {}) };
    return (D.favorites || []).filter(f => f && f.name).map((f, i) => { const cmd = String(f.cmd || `spiele ${f.name} auf Deezer`); return { id: 'f' + i, name: String(f.name), sub: String(f.genre || 'Favorit'), emoji: String(f.emoji || ''), img: '', cmd, q: String(f.q || this._dzQOf(cmd)) }; });
  }
  /* Suchsatz für Alexa Media aus einem Sprachbefehl: „spiele meinen Flow auf Deezer“ → „meinen Flow“ */
  _dzQOf(cmd) { return String(cmd).replace(/^\s*spiel[e]?\s+/i, '').replace(/\s+(auf|von|bei)\s+deezer\s*$/i, '').trim(); }
  /* wie _hsSay, dazu Emojis und Sonderzeichen weg („Weihnachtssongs 2026 🎄“ → „Weihnachtssongs 2026“) */
  _dzSay(t) { return this._hsSay(String(t || '').replace(/&/g, ' und ')).replace(/[^\p{L}\p{N}\s'-]+/gu, ' ').replace(/\s+/g, ' ').trim() || this._hsSay(t); }
  _dzImg(u) { u = String(u || ''); return /^https:\/\/[\w.-]+\.dzcdn\.net\//.test(u) ? u : ''; }
  /* ein Treffer als Kachel, mit dem Satz, den Alexa versteht (Titel wie bei Hörspielen ohne Klammern und Satzzeichen) */
  _dzItem(type, a) {
    const t = String((type === 'artist' ? a?.name : a?.title) || '').trim(); if (!t) return null;
    const s = this._dzSay(t), art = this._dzSay(a.artist?.name || '');
    const q = type === 'playlist' ? `die Playlist ${s}` : type === 'artist' ? s : `${type === 'album' ? 'das Album' : 'den Titel'} ${s}${this._hsVon(s, art)}`;
    const cmd = `spiele ${q} auf Deezer`;
    const fans = parseInt(a.nb_fan, 10), tr = parseInt(a.nb_tracks, 10);
    const sub = type === 'playlist' ? [a.user?.name ? 'von ' + a.user.name : '', tr > 0 ? tr + ' Titel' : '']
      : type === 'artist' ? [fans > 0 ? fans.toLocaleString('de-DE') + ' Fans' : 'Künstler'] : [art];
    return { id: type + ':' + String(a.id || t), name: t.slice(0, 120), sub: sub.filter(Boolean).join(' · ').slice(0, 80), emoji: '', img: this._dzImg(a.picture_medium || a.cover_medium || a.album?.cover_medium), cmd, q, alt: type === 'album' ? this._hsAlt(t, a.artist?.name || '') : '', type, aid: /^\d+$/.test(String(a.id)) ? String(a.id) : '', art: String(a.artist?.name || '') };
  }
  async _dzSearch(q0) {
    const inp = this.shadowRoot.getElementById('dzq'), q = String(q0 ?? inp?.value ?? this._dzQ ?? '').trim().slice(0, 100);
    if (!q) { inp?.focus(); return; }
    const type = this._dzType(), n = this._dzN = (this._dzN || 0) + 1, old = this._dzR;
    this._dzQ = q;
    this._dzR = { q, type, busy: true, list: old && old.q === q && old.type === type ? old.list : [] };
    this._sig = ''; this._render();
    let R;
    try {
      const r = await this._dzJsonp(`search/${type}?q=${encodeURIComponent(q)}&limit=30`);
      if (!Array.isArray(r?.data)) throw new Error('unerwartete Antwort');
      R = { q, type, list: r.data.map(a => this._dzItem(type, a)).filter(Boolean) };
    } catch (er) { R = { q, type, list: [], err: String(er?.message || er || 'Fehler') }; }
    if (n !== this._dzN) return;
    this._dzR = R; this._sig = ''; this._render();
  }
  _dzPlay(id, plain) {
    const x0 = [...this._dzFavs(), ...(this._dzR?.list || [])].find(i => i.id === id), P = this._rdPlayer();
    if (!x0) return;
    const x = plain ? { ...x0, chained: true, q: x0.alt || x0.q } : x0;   // nach dem Titel-für-Titel-Versuch gleich den Folgennamen
    if (!P) { this._toast('Kein Lautsprecher erreichbar'); return; }
    const reg = this._h.entities || {}, am = (P.ents || []).find(e => reg[e]?.platform === 'alexa_media') || (!reg[P.e] ? P.e : null);
    const c = this._rdCall(P, { name: x.name, cmd: x.cmd });
    if (!am && !c) { this._toast(`${P.name} kann Deezer nicht abspielen`, 3600); return; }
    this._dzLast = x.id;
    if (x.type === 'album' && x.aid && !x.chained) { this._dzAlbum(P, x); return; }
    const fail = () => this._toast('Deezer konnte nicht gestartet werden', 3600);
    if (am && x.q) {
      const before = this._attr(am, 'media_title') || '';
      Promise.resolve(this._h.callService('media_player', 'play_media', { entity_id: am, media: { media_content_type: 'DEEZER', media_content_id: x.q } })).then(() => {
        this._toast(`${x.name} auf ${P.name}`);
        // läuft nach 15 s nichts Neues, versucht es Alexa noch einmal per Sprachbefehl
        // Album nicht gefunden: nur der Folgenname (pz50); läuft nach 15 s sonst nichts Neues, Sprachbefehl
        setTimeout(() => {
          const s = this._h.states[am]; if (!s || (!this._rdMiss(P) && s.state === 'playing' && (s.attributes?.media_title || '') !== before)) return;
          if (x.alt && x.alt !== x.q) { this._toast(`Album nicht gefunden, suche „${x.alt}“`, 3600); Promise.resolve(this._h.callService('media_player', 'play_media', { entity_id: am, media: { media_content_type: 'DEEZER', media_content_id: x.alt } })).catch(() => { /* ok */ }); }
          else if (c) Promise.resolve(this._h.callService(...c)).catch(() => { /* ok */ });
        }, 15000);
      }, () => (c ? Promise.resolve(this._h.callService(...c)).then(() => this._toast(`${x.name} auf ${P.name}`), fail) : fail()));
    } else Promise.resolve(this._h.callService(...c)).then(() => this._toast(`${x.name} auf ${P.name}`), fail);
    this._sig = ''; this._render();
  }
  /* pz49: Hörspiel-Alben („Weihnachtsmann & Co. KG Folge 1“) findet Alexa unter dem Albumnamen oft nicht, einzelne Titel aber schon.
     Deshalb wie bei den Hörspielen: Titel des Albums von Deezer holen und über radio.hsp.script ab Titel 1 nacheinander spielen.
     Ohne Skript, ohne Titel oder wenn Titel 1 nicht anläuft: Album über die Alexa-Media-Suche wie bisher. */
  async _dzAlbum(P, x) {
    const sc = { ...DEFAULTS.radio.hsp, ...(this._rdC().hsp || {}) }.script, again = () => this._dzPlay(x.id, true);
    let T = [];
    if (sc && this._h.states[sc]) {
      try { const r = await this._dzJsonp(`album/${x.aid}/tracks?limit=100`); T = (r?.data || []).map(i => String(i.title || '').trim()).filter(Boolean).slice(0, 80); } catch (e) { T = []; }
    }
    if (T.length && this._hsChain(P, { name: x.name }, sc, T, x.art, { label: x.name }, again)) return;
    again();
  }
  _dzAct(a, el) {
    switch (a) {
      case 'dzplay': this._dzPlay(el.dataset.id); break;
      case 'dzsearch': this._dzSearch(); break;
      case 'dztype':
        this._dzT = el.dataset.m; try { localStorage.setItem('home-aurora-dztype', el.dataset.m); } catch (er) { /* ok */ }
        if (this._dzQ) this._dzSearch(this._dzQ); else { this._sig = ''; this._render(); }
        break;
    }
  }
  _vDz(P, players, vol) {
    const pl = !!P?.pl, f = P ? this._attr(P.e, 'supported_features') || 0 : 0, c = P ? this._mpCaps(P.e) : {}, on = P && (P.pl || P.ps);
    const b = (act, ico, l, x, main) => `<button class="mpb${main ? ' main' : ''}" data-act="${act}" aria-label="${l}" ${x ? '' : 'disabled'}>${ic(ico, 20)}</button>`;
    const R = this._dzR, type = this._dzType(), F = this._dzFavs();
    const cover = x => x.img ? `<span class="rxc dzc"><img src="${esc(x.img)}" alt="" loading="lazy"></span>` : `<span class="rxc" style="background:${this._rdCol(x.name)}"><i>${esc(x.emoji || '🎵')}</i><b>${esc(x.name)}</b></span>`;
    const tile = x => `<button class="c rxh${this._dzLast === x.id ? ' on' : ''}" data-act="dzplay" data-id="${esc(x.id)}">${cover(x)}<span class="rxn">${esc(x.name)}</span><span class="rxg">${esc(x.sub || 'Deezer')}</span></button>`;
    const title = on ? P.title || 'Wiedergabe' : P ? 'Bereit' : 'Kein Player erreichbar';
    const sub = on ? P.artist || '' : P ? 'Suche unten oder tippe auf einen Favoriten' : 'Alle Lautsprecher sind offline';
    const types = `<div class="rx-tabs rx-cats">${this._dzTypes().map(t => `<button class="${type === t[0] ? 'on' : ''}" data-act="dztype" data-m="${t[0]}">${t[1]}</button>`).join('')}</div>`;
    const res = !R ? `<div class="empty sm">Suche nach Künstlern, Alben, Playlists oder Titeln. Tippen = auf ${P ? esc(P.name) : 'dem Lautsprecher'} abspielen.</div>`
      : R.busy && !R.list.length ? `<div class="empty sm">Suche bei Deezer …</div>`
      : R.err ? `<div class="card-note">Die Deezer-Suche ist gerade nicht erreichbar. Versuch es gleich noch einmal.</div>`
      : !R.list.length ? `<div class="empty sm">Bei Deezer nichts zu „${esc(R.q)}“ gefunden</div>`
      : `<div class="rx-hs">${R.list.map(tile).join('')}</div>`;
    const hits = R && !R.err && R.list.length ? `<span class="r">${R.list.length} Treffer für „${esc(R.q)}“</span>` : '';
    return `<div class="rx">
        <section class="c rx-hbar"><span class="rxc sm" style="background:linear-gradient(135deg,#a238ff,#ef5466)"><i>🎵</i></span>
          <div class="rx-tr"><div class="rx-k">${pl ? 'JETZT LÄUFT' : P?.ps ? 'PAUSIERT' : 'DEEZER'}</div><div class="rx-t">${esc(title)}</div><div class="rx-a">${esc(sub)}</div></div>
          <div class="rx-tp">${b('rdprev', 'prev', 'Zurück', on && f & 16)}${b('rdpower', pl ? 'pause' : 'play', pl ? 'Pause' : 'Abspielen', P && (pl ? c.pause || c.stop : P.ps && c.play), 1)}${b('rdnext', 'next', 'Weiter', on && f & 32)}</div>
          <div class="rx-vol rx-hv"><div class="rx-vh2"><span>LAUTSTÄRKE</span><b>${vol != null ? vol + ' %' : '–'}</b></div>
            <input class="rx-bar" type="range" min="0" max="100" value="${vol ?? 0}" data-act="rdvol" aria-label="Lautstärke" ${vol != null ? '' : 'disabled'}></div></section>
        ${players}
        ${F.length ? `<div class="h">${ic('heart', 14)} Favoriten <span class="r">Tippen = sofort spielen</span></div><div class="rx-hs">${F.map(tile).join('')}</div>` : ''}
        <div class="h">${ic('search', 14)} Deezer durchsuchen ${hits}</div>
        <div class="addrow"><input id="dzq" type="search" maxlength="100" placeholder="Künstler, Album, Playlist oder Titel" value="${esc(this._dzQ || '')}" autocomplete="off" enterkeyhint="search" aria-label="Deezer durchsuchen"><button data-act="dzsearch" aria-label="Suchen">${ic('search', 20)}</button></div>
        ${types}${res}
      </div>`;
  }
/* ───────────── pz34: Radio · Senderskala, Player-Auswahl, Sender verwalten · pz35: Reiter Hörspiele · pz37: Folgen-Fenster ───────────── */
  /* Sender und Hörspiele stehen je in einer HA-To-do-Liste (radio.list bzw. radio.hsp.list, je Eintrag einer; Beschreibung = JSON
     mit genre/cmd/url/emoji), damit Handy und Tablet dieselben sehen. Ist die Liste leer oder fehlt sie, gelten die aus der Konfiguration. */
  _rdC() { return this._c.radio || {}; }
  _rdKind() { if (this._rdTab == null) { try { this._rdTab = localStorage.getItem('home-aurora-rdtab') || 'rd'; } catch (e) { this._rdTab = 'rd'; } } return this._rdTab === 'hs' ? 'hs' : 'rd'; }
  _rdK(k = this._rdKind()) {
    const C = this._rdC(), H = { ...DEFAULTS.radio.hsp, ...(C.hsp || {}) };
    return k === 'hs' ? { k, list: H.list === undefined ? 'todo.horspiele' : H.list, items: H.items || [], noun: 'Hörspiel', nouns: 'Hörspiele', cmd: n => `spiele das neueste Album von ${n} auf Deezer` }
      : { k, list: C.list, items: C.stations || [], noun: 'Sender', nouns: 'Sender', cmd: n => 'spiele ' + n };
  }
  _hsCatGet() { if (this._hsCat === undefined) { try { this._hsCat = localStorage.getItem('home-aurora-hscat') || ''; } catch (e) { this._hsCat = ''; } } return this._hsCat; }
  _rdCache(k = this._rdKind()) { return (this._rdItK = this._rdItK || {})[k]; }
  _rdListE(k) { const e = this._rdK(k).list, s = e && this._s(e); return s && okv(s.state) ? e : null; }
  async _loadRd(force, k = this._rdKind()) {
    const e = this._rdListE(k), B = this._rdBK = this._rdBK || {}; if (!e || B[k]) return;
    const s = this._s(e), key = s.last_updated || s.state, old = this._rdCache(k);
    if (!force && old && old.k === key) return;
    B[k] = true;
    try {
      const r = await this._h.callWS({ type: 'todo/item/list', entity_id: e });
      const list = (r?.items || []).filter(i => i && i.summary && i.status !== 'completed').map(i => {
        let d = null; try { d = i.description ? JSON.parse(i.description) : null; } catch (x) { d = null; }
        if (!d || typeof d !== 'object') d = { genre: i.description || '' };
        return { uid: i.uid, name: String(i.summary).trim(), genre: String(d.genre || ''), cmd: String(d.cmd || ''), url: String(d.url || ''), emoji: String(d.emoji || ''), dz: String(d.dz || ''), cat: String(d.cat || '') };
      });
      this._rdItK[k] = { k: key, list };
    } catch (er) { this._rdItK[k] = { k: key, list: old?.list || [], err: true }; }
    B[k] = false;
    this._renderSoon();
  }
  _rdStations(k = this._rdKind()) {
    const L = this._rdListE(k) && this._rdCache(k)?.list;
    const src = L && L.length ? L : this._rdK(k).items.map(x => ({ name: x.name, genre: x.genre || '', cmd: x.cmd || (x.phrase ? 'spiele ' + x.phrase : ''), url: x.url || '', emoji: x.emoji || '', dz: x.dz || '', cat: x.cat || '' }));
    return src.filter(x => x && x.name).map((x, i) => ({ ...x, id: x.uid || 'c' + i, i }));
  }
  /* Senderfarbe aus dem Namen, damit jede Kachel ihre eigene behält */
  _rdCol(n) {
    const P = [['#1e3a8a', '#2563eb'], ['#86198f', '#db2777'], ['#9a3412', '#f59e0b'], ['#155e75', '#06b6d4'], ['#1e40af', '#60a5fa'], ['#334155', '#64748b'], ['#7f1d1d', '#ef4444'], ['#3f6212', '#84cc16'], ['#4c1d95', '#8b5cf6'], ['#065f46', '#10b981']];
    let h = 0; for (const c of String(n)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const p = P[h % P.length]; return `linear-gradient(135deg,${p[0]},${p[1]})`;
  }
  _rdShort(n) { const t = String(n).replace(/^radio\s+/i, '').trim(); return t.length > 16 ? t.split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase() : t.toUpperCase(); }
  /* Player = die Lautsprecher aus music.speakers (+ „Überall“); offline bleiben sie sichtbar, aber grau */
  _rdPlayers() {
    return this._memo('rdp', () => {
      const M = this._c.music || {}, L = this._spk(), out = [];
      (M.speakers || L).forEach(x => { const live = L.find(s => s.name === (x.name || '')); out.push(live ? { ...live, on: true } : { name: x.name || '?', icon: x.icon || 'speaker', on: false, ents: [] }); });
      if (M.all && M.all.media) {
        const ents = [M.all.media].flat().filter(e => { const s = this._s(e); return s && s.state !== 'unavailable'; }), e = ents[0], s = e && this._s(e);
        out.push(s ? { name: M.all.name || 'Überall', icon: 'speaker', on: true, e, ents, st: s.state, pl: s.state === 'playing', ps: s.state === 'paused', title: s.attributes.media_title || '', artist: s.attributes.media_artist || '', vol: s.attributes.volume_level } : { name: M.all.name || 'Überall', icon: 'speaker', on: false, ents: [] });
      }
      return out;
    });
  }
  _rdPlayer() {
    const P = this._rdPlayers(), C = this._rdC();
    let want = this._rdSel;
    if (want == null) { try { want = localStorage.getItem('home-aurora-radiop'); } catch (e) { want = null; } }
    if (want == null && C.entity) want = P.find(p => (p.ents || []).includes(C.entity))?.name;
    if (want == null) want = C.player || 'Wohnzimmer';
    return P.find(p => p.name === want && p.on) || P.find(p => p.on) || null;
  }
  /* läuft gerade einer der Sender? Erst am Titel erkennen, sonst der zuletzt hier gestartete */
  _rdNow(P, S) {
    if (!P || !(P.pl || P.ps)) return null;
    const t = `${P.title} ${P.artist}`.toLowerCase(), norm = s => s.toLowerCase().replace(/[^a-z0-9äöü]/g, '');
    const hit = S.find(x => t.includes(x.name.toLowerCase())) || S.find(x => norm(x.name).length > 2 && norm(t).includes(norm(x.name)));
    return hit || S.find(x => x.name === this._rdLast?.[P.name]) || null;
  }
  _vRadio() {
    const K = this._rdK(), dz = this._rdTab === 'dz'; if (this._rdListE()) this._loadRd();
    const S = this._rdStations(), P = this._rdPlayer(), PL = this._rdPlayers(), cur = this._rdNow(P, S);
    const pl = !!P?.pl, vol = P && P.vol != null ? Math.round(P.vol * 100) : null, n = S.length;
    const pos = i => n > 1 ? 6 + i * 88 / (n - 1) : 50;
    const nums = [88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108].map(f => `<span>${f}</span>`).join('');
    const marks = S.map(x => `<button class="rxm${cur && cur.id === x.id ? ' on' : ''}" style="left:${pos(x.i)}%" data-act="rdplay" data-id="${esc(x.id)}">${esc(this._rdShort(x.name))}</button>`).join('');
    const tiles = S.map(x => `<button class="c rxs${cur && cur.id === x.id ? ' on' : ''}" data-act="rdplay" data-id="${esc(x.id)}" style="--i:${x.i}"><span class="rxb${this._rdShort(x.name).length > 10 ? ' lg' : ''}" style="background:${this._rdCol(x.name)};--n:${this._rdShort(x.name).length}">${esc(this._rdShort(x.name))}</span><span class="rxn">${esc(x.name)}</span></button>`).join('');
    const chip = p => `<button class="rxp${P && p.name === P.name ? ' on' : ''}${p.on ? '' : ' off'}${p.pl ? ' pl' : ''}" ${p.on ? `data-act="rdsel" data-n="${esc(p.name)}"` : 'disabled'}><i></i>${esc(p.name)}${p.on ? (p.pl ? '<small>spielt</small>' : '') : '<small>offline</small>'}</button>`;
    const title = cur ? cur.name : P?.title || (P ? 'Bereit' : 'Kein Player erreichbar');
    const sub = cur ? [cur.genre, P.title && P.title !== cur.name ? P.title : ''].filter(Boolean).join(' · ') || 'Internetradio' : P ? (P.title ? P.artist || '' : 'Tippe unten auf einen Sender') : 'Alle Lautsprecher sind offline';
    const qv = [['−5', -5], ['Leise', 20], ['Normal', 35], ['Laut', 60], ['+5', 5]];
    const players = `<div class="h">${ic('speaker', 14)} Abspielen auf</div><div class="rx-pls">${PL.map(chip).join('')}</div>`;
    const head = `<div class="vh rx-vh"><div><h1>Radio</h1><p>${P ? (pl ? 'Spielt auf ' : 'Abspielen auf ') + esc(P.name) : 'Kein Player erreichbar'} · ${dz ? 'Deezer' : `${n} ${K.k === 'hs' ? (n === 1 ? 'Hörspiel' : 'Hörspiele') : 'Sender'}`}</p></div>
        <div class="rx-top">${dz ? '' : `<button class="qb" data-act="rdedit">${ic('pen', 14)}${K.nouns} bearbeiten</button>`}<span class="rx-live${pl ? ' on' : ''}"><i></i>${pl ? 'ON AIR' : P ? (P.ps ? 'PAUSE' : 'BEREIT') : 'OFFLINE'}</span></div></div>
      <div class="rx-tabs"><button class="${K.k === 'rd' && !dz ? 'on' : ''}" data-act="rdtab" data-m="rd">${ic('radio', 16)}Radio</button><button class="${K.k === 'hs' ? 'on' : ''}" data-act="rdtab" data-m="hs">${ic('music', 16)}Hörspiele</button><button class="${dz ? 'on' : ''}" data-act="rdtab" data-m="dz">${ic('search', 16)}Deezer</button></div>`;
    if (dz) return head + this._vDz(P, players, vol);
    if (K.k === 'hs') return head + this._vHsp(S, P, cur, players, vol);
    return head + `<div class="rx">
        <section class="c rx-dial"><div class="rx-scale"><div class="rx-nums">${nums}</div><div class="rx-tk"></div><div class="rx-tk2"></div><div class="rx-marks">${marks}</div>
          <div class="rx-needle${cur ? '' : ' idle'}" style="--p:${(cur ? pos(cur.i) : 1) / 100}"></div><span class="rx-fm">FM</span></div></section>
        <div class="rx-mid">
          <section class="c rx-now"><div class="rx-logo${cur && this._rdShort(cur.name).length > 7 ? ' lg' : ''}" style="${cur ? `background:${this._rdCol(cur.name)}` : ''}">${cur ? esc(this._rdShort(cur.name)) : ic('radio', 30)}</div>
            <div class="rx-tr"><div class="rx-k">${pl ? 'JETZT LÄUFT' : P?.ps ? 'PAUSIERT' : 'RADIO'}</div><div class="rx-t">${esc(title)}</div><div class="rx-a">${esc(sub)}</div></div>
            <span class="rx-eq${pl ? ' on' : ''}"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></section>
          <section class="c rx-ctl"><button class="rx-knob${pl ? ' on' : ''}" data-act="rdpower" aria-label="${pl ? 'Radio aus' : 'Radio an'}" ${P ? '' : 'disabled'}>${ic('power', 34)}</button>
            <div class="rx-vol"><div class="rx-vh2"><span>LAUTSTÄRKE</span><b>${vol != null ? vol + ' %' : '–'}</b></div>
              <input class="rx-bar" type="range" min="0" max="100" value="${vol ?? 0}" data-act="rdvol" aria-label="Lautstärke" ${vol != null ? '' : 'disabled'}>
              <div class="rx-vr"><span>0 %</span><span>50 %</span><span>100 %</span></div>
              <div class="rx-qv">${qv.map(q => `<button data-act="rdqv" data-v="${q[1]}" data-rel="${typeof q[0] === 'string' && /\d/.test(q[0]) ? 1 : 0}" ${vol != null ? '' : 'disabled'}>${q[0]}</button>`).join('')}</div></div></section>
        </div>
        ${players}
        <div class="h">${ic('radio', 14)} Schnellauswahl <span class="r">Tippen = sofort spielen</span></div>
        <div class="rx-st">${tiles}<button class="c rxs rxadd" data-act="rdedit" data-new="1"><span class="rxb">${ic('plus', 26)}</span><span class="rxn">Sender hinzufügen</span></button></div>
      </div>`;
  }
  /* Hörspiele: Leiste mit Zurück/Pause/Weiter und Lautstärke, darunter Kacheln mit Emoji-Cover */
  _vHsp(S, P, cur, players, vol) {
    const pl = !!P?.pl, f = P ? this._attr(P.e, 'supported_features') || 0 : 0, c = P ? this._mpCaps(P.e) : {}, on = P && (P.pl || P.ps);
    const b = (act, ico, l, x, main) => `<button class="mpb${main ? ' main' : ''}" data-act="${act}" aria-label="${l}" ${x ? '' : 'disabled'}>${ic(ico, 20)}</button>`;
    const cv = x => `<span class="rxc" style="background:${this._rdCol(x.name)}"><i>${esc(x.emoji || '🎧')}</i><b>${esc(x.name)}</b></span>`;
    const cats = [...new Set(S.map(x => x.cat || 'Sonstige'))], cat = cats.includes(this._hsCatGet()) ? this._hsCatGet() : '';
    const chips = cats.length > 1 ? `<div class="rx-tabs rx-cats"><button class="${cat ? '' : 'on'}" data-act="hscat" data-c="">Alle</button>${cats.map(c => `<button class="${cat === c ? 'on' : ''}" data-act="hscat" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : '';
    const tiles = S.filter(x => !cat || (x.cat || 'Sonstige') === cat).map(x => `<button class="c rxh${cur && cur.id === x.id ? ' on' : ''}" data-act="hsopen" data-id="${esc(x.id)}" style="--i:${x.i}">${cv(x)}<span class="rxn">${esc(x.name)}</span><span class="rxg">${esc(['Deezer', x.genre].filter(Boolean).join(' · '))}</span></button>`).join('');
    const title = cur ? cur.name : on ? P.title || 'Wiedergabe' : P ? 'Bereit' : 'Kein Player erreichbar';
    const sub = cur ? [P.title && P.title !== cur.name ? P.title : '', P.artist && P.artist !== cur.name ? P.artist : ''].filter(Boolean).join(' · ') || 'Hörspiel von Deezer' : on ? P.artist || '' : P ? 'Tippe unten auf ein Hörspiel' : 'Alle Lautsprecher sind offline';
    return `<div class="rx">
        <section class="c rx-hbar"><span class="rxc sm" style="${cur ? `background:${this._rdCol(cur.name)}` : ''}"><i>${cur ? esc(cur.emoji || '🎧') : '🎧'}</i></span>
          <div class="rx-tr"><div class="rx-k">${pl ? 'JETZT LÄUFT' : P?.ps ? 'PAUSIERT' : 'HÖRSPIELE'}</div><div class="rx-t">${esc(title)}</div><div class="rx-a">${esc(sub)}</div></div>
          <div class="rx-tp">${b('rdprev', 'prev', 'Zurück', on && f & 16)}${b('rdpower', pl ? 'pause' : 'play', pl ? 'Pause' : 'Abspielen', P && (pl ? c.pause || c.stop : true), 1)}${b('rdnext', 'next', 'Weiter', on && f & 32)}</div>
          <div class="rx-vol rx-hv"><div class="rx-vh2"><span>LAUTSTÄRKE</span><b>${vol != null ? vol + ' %' : '–'}</b></div>
            <input class="rx-bar" type="range" min="0" max="100" value="${vol ?? 0}" data-act="rdvol" aria-label="Lautstärke" ${vol != null ? '' : 'disabled'}></div></section>
        ${players}
        <div class="h">${ic('music', 14)} Hörspiele <span class="r">Tippen = Folge auswählen</span></div>${chips}
        <div class="rx-hs">${tiles}<button class="c rxh rxadd" data-act="rdedit" data-new="1"><span class="rxc">${ic('plus', 30)}</span><span class="rxn">Hörspiel hinzufügen</span></button></div>
      </div>`;
  }
  /* Alexa nimmt Sender nur als Sprachbefehl: über Alexa Devices (send_text_command) oder Alexa Media (play_media custom);
     andere Player bekommen die Stream-Adresse, wenn der Sender eine hat */
  _rdCall(P, st) {
    const reg = this._h.entities || {}, text = st.cmd || this._rdK().cmd(st.name);
    for (const e of P.ents || []) { const r = reg[e]; if (r?.platform === 'alexa_devices' && r.device_id) return ['alexa_devices', 'send_text_command', { device_id: r.device_id, text_command: text }]; }
    const am = (P.ents || []).find(e => reg[e]?.platform === 'alexa_media') || (!reg[P.e] ? P.e : null);
    if (am) return ['media_player', 'play_media', { entity_id: am, media: { media_content_type: 'custom', media_content_id: text } }];
    if (st.url) return ['media_player', 'play_media', { entity_id: P.e, media: { media_content_type: 'music', media_content_id: st.url } }];
    return null;
  }
  _rdPlay(id, over) {
    const st0 = this._rdStations().find(x => x.id === id), st = st0 && { ...st0, ...(over || {}) }, P = this._rdPlayer();
    if (!st) { this._toast(this._rdK().noun + ' nicht gefunden'); return; }
    if (!P) { this._toast('Kein Lautsprecher erreichbar'); return; }
    const c = this._rdCall(P, st);
    if (!c) { this._toast(`${P.name} kann ${st.name} nicht abspielen`, 3600); return; }
    (this._rdLast = this._rdLast || {})[P.name] = st.name;
    const before = this._h.states[P.e]?.attributes?.media_title;
    Promise.resolve(this._h.callService(...c)).then(() => { this._toast(`${st.label || st.name} auf ${P.name}`); if (st.spot) setTimeout(() => this._rdFallback(P, st, before), 12000); }, () => this._toast(this._rdK().noun + ' konnte nicht gestartet werden', 3600));
    this._sig = ''; this._render();
  }
  /* Startet Deezer nicht (Alexa meldet nichts gefunden), versucht Alexa denselben Titel über Spotify */
  _rdFallback(P, st, before) {
    const s = this._h.states[P.e];
    if (!s) return;
    if (!this._rdMiss(P) && (s.state === 'playing' || s.attributes?.media_title !== before)) return;
    const reg = this._h.entities || {}, am = (P.ents || []).find(e => reg[e]?.platform === 'alexa_media') || (!reg[P.e] ? P.e : null);
    if (st.alt && am) {   // erst nur der Folgenname über die Deezer-Suche von Alexa Media, danach Spotify
      this._toast(`Album nicht gefunden, suche „${st.alt}“`, 3600);
      const b2 = this._h.states[am]?.attributes?.media_title;
      Promise.resolve(this._h.callService('media_player', 'play_media', { entity_id: am, media: { media_content_type: 'DEEZER', media_content_id: st.alt } }))
        .then(() => setTimeout(() => this._rdFallback(P, { ...st, alt: '' }, b2), 12000), () => this._rdFallback(P, { ...st, alt: '' }, b2));
      return;
    }
    const c = this._rdCall(P, { ...st, cmd: st.spot });
    if (!c) return;
    this._toast(`Auf Deezer nicht gefunden, versuche Spotify`, 3600);
    Promise.resolve(this._h.callService(...c)).catch(() => this._toast(this._rdK().noun + ' konnte nicht gestartet werden', 3600));
  }
  _rdPower() {
    const P = this._rdPlayer(); if (!P) return;
    if (P.pl) { const c = this._mpCaps(P.e); this._h.callService('media_player', c.pause ? 'media_pause' : 'media_stop', { entity_id: P.e }); return; }
    const S = this._rdStations(), st = this._rdNow({ ...P, pl: true }, S) || S.find(x => x.name === this._rdLast?.[P.name]);
    if (P.ps && this._mpCaps(P.e).play) { this._h.callService('media_player', 'media_play', { entity_id: P.e }); return; }
    if (st || S[0]) this._rdPlay((st || S[0]).id);
  }
  _rdVol(v) {
    const P = this._rdPlayer(); if (!P) return;
    this._h.callService('media_player', 'volume_set', { entity_id: P.e, volume_level: clamp(v, 0, 100) / 100 });
  }
  /* ── Fenster „Sender bearbeiten“: hinzufügen, ersetzen, löschen ── */
  _sRadio() {
    const K = this._rdK(), hs = K.k === 'hs', e = this._rdListE(), S = this._rdStations(), ed = this._rdEd || {}, x = ed.id && S.find(s => s.id === ed.id);
    if (e) this._loadRd();
    const head = `<div class="grab"></div><div class="sh"><div class="ico">${ic(hs ? 'music' : 'radio', 24)}</div><div><h2>${K.nouns} bearbeiten</h2><p>${S.length} ${hs ? (S.length === 1 ? 'Hörspiel' : 'Hörspiele') : 'Sender'} · gilt für alle Geräte</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    if (!e) return head + `<div class="empty">Zum Bearbeiten braucht das Dashboard eine To-do-Liste für die ${K.nouns}. In der Karten-Konfiguration unter <b>${hs ? 'radio: hsp: list:' : 'radio: list:'}</b> eintragen (Standard <b>${hs ? 'todo.horspiele' : 'todo.radiosender'}</b>).</div>`;
    const badge = s => hs ? `<span class="rxc xs" style="background:${this._rdCol(s.name)}"><i>${esc(s.emoji || '🎧')}</i></span>` : `<span class="rxb sm" style="background:${this._rdCol(s.name)}">${esc(this._rdShort(s.name))}</span>`;
    const row = s => `<div class="rxe${x && x.id === s.id ? ' on' : ''}">${badge(s)}<div class="grow"><div class="t">${esc(s.name)}</div><div class="s">${esc([s.genre, s.cmd || K.cmd(s.name)].filter(Boolean).join(' · '))}</div></div>
      <button class="mpb" data-act="rdpick" data-id="${esc(s.id)}" aria-label="${esc(s.name)} ersetzen">${ic('pen', 16)}</button><button class="mpb${this._rdArm === s.id ? ' arm' : ''}" data-act="rddel" data-id="${esc(s.id)}" aria-label="${esc(s.name)} löschen">${ic(this._rdArm === s.id ? 'check' : 'trash', 16)}</button></div>`;
    return head + `<div class="lab2">${x ? (hs ? 'HÖRSPIEL' : 'SENDER') + ' ERSETZEN · ' + esc(x.name) : hs ? 'NEUES HÖRSPIEL' : 'NEUER SENDER'}</div>
      <div class="rxf"><input id="rdn" type="text" maxlength="40" placeholder="${hs ? 'Name, z. B. Die Schule der magischen Tiere' : 'Name, z. B. Radio Hochstift'}" value="${esc(x ? x.name : '')}" autocomplete="off" aria-label="Name">
        <input id="rdc" type="text" maxlength="120" placeholder="Alexa-Befehl (leer = „${hs ? 'spiele das neueste Album von ‹Name› auf Deezer' : 'spiele ‹Name›'}“)" value="${esc(x ? x.cmd : '')}" autocomplete="off" aria-label="Alexa-Befehl">
        <input id="rdg" type="text" maxlength="40" placeholder="${hs ? 'Untertitel, z. B. ab 4 (optional)' : 'Genre, z. B. Pop & Hits (optional)'}" value="${esc(x ? x.genre : '')}" autocomplete="off" aria-label="${hs ? 'Untertitel' : 'Genre'}">
        ${hs ? `<input id="rdj" type="text" maxlength="8" placeholder="Emoji fürs Bild, z. B. 🦄 (optional)" value="${esc(x ? x.emoji : '')}" autocomplete="off" aria-label="Emoji">
        <input id="rdz" type="text" maxlength="60" placeholder="Name bei Deezer für die Folgenliste (leer = Name)" value="${esc(x ? x.dz : '')}" autocomplete="off" aria-label="Name bei Deezer">
        <input id="rdk" type="text" maxlength="30" placeholder="Kategorie, z. B. Krimi (leer = Sonstige)" value="${esc(x ? x.cat : '')}" autocomplete="off" aria-label="Kategorie">` : ''}
        <div class="rxfb">${x ? `<button class="vbt" data-act="rdpick" data-id="">Abbrechen</button>` : ''}<button class="vbt big on" data-act="rdsave" ${this._rdBusy ? 'disabled' : ''}>${ic(x ? 'check' : 'plus', 15)}${x ? 'Ersetzen' : 'Hinzufügen'}</button></div></div>
      <div class="lab2">DEINE ${hs ? 'HÖRSPIELE' : 'SENDER'} · ${S.length}</div>${S.map(row).join('') || `<div class="empty sm">Noch keine ${K.nouns}</div>`}
      ${this._rdCache()?.err ? '<div class="card-note">Die Liste konnte gerade nicht geladen werden.</div>' : ''}`;
  }
  /* Liste noch leer: erst die Sender aus der Konfiguration übernehmen, damit Ersetzen/Löschen an der richtigen Stelle wirkt */
  /* UID des Eintrags; Sender aus der Konfiguration stehen nach dem Übernehmen an derselben Stelle in der Liste */
  _rdUid(s) { return s && (s.uid || this._rdCache()?.list?.[s.i]?.uid); }
  async _rdSeed(e) {
    if (!this._rdCache() || this._rdCache().err) await this._loadRd(true);
    const c = this._rdCache();
    if (!c || c.err) throw new Error('Liste nicht lesbar');
    if (c.list?.length) return;
    for (const s of this._rdStations()) await this._h.callService('todo', 'add_item', { entity_id: e, item: s.name, description: JSON.stringify({ genre: s.genre, cmd: s.cmd, url: s.url, emoji: s.emoji, dz: s.dz, cat: s.cat }) });
    await this._loadRd(true);
  }
  async _rdSave() {
    const e = this._rdListE(), R = this.shadowRoot, v = id => (R.getElementById(id)?.value || '').trim();
    const name = v('rdn'), cmd = v('rdc'), genre = v('rdg'), emoji = v('rdj'), dz = v('rdz'), cat = v('rdk');
    if (!e) return;
    if (!name) { this._toast('Bitte einen Namen eingeben'); R.getElementById('rdn')?.focus(); return; }
    const old = this._rdEd?.id && this._rdStations().find(s => s.id === this._rdEd.id);
    this._rdBusy = true; this._renderSheet();
    try {
      await this._rdSeed(e);
      const hs = this._rdKind() === 'hs', d = JSON.stringify({ genre, cmd, url: old?.url || '', emoji: hs ? emoji : '', dz: hs ? dz : '', cat: hs ? cat : '' });
      const uid = old && this._rdUid(old);
      if (uid) await this._h.callService('todo', 'update_item', { entity_id: e, item: uid, rename: name, description: d });
      else await this._h.callService('todo', 'add_item', { entity_id: e, item: name, description: d });
      this._toast(old ? `${old.name} ersetzt durch ${name}` : `${name} hinzugefügt`);
      this._rdEd = {};
    } catch (er) { this._toast('Speichern hat nicht geklappt', 3600); }
    this._rdBusy = false;
    await this._loadRd(true);
    this._sig = ''; this._render(); this._renderSheet();
  }
  async _rdDel(id) {
    const e = this._rdListE(), s = this._rdStations().find(x => x.id === id); if (!e || !s) return;
    if (this._rdArm !== id) { this._rdArm = id; this._renderSheet(); clearTimeout(this._rdAt); this._rdAt = setTimeout(() => { this._rdArm = null; if (this._sheet?.t === 'radio') this._renderSheet(); }, 3000); return; }
    this._rdArm = null;
    try {
      await this._rdSeed(e);
      const uid = this._rdUid(s);
      if (uid) await this._h.callService('todo', 'remove_item', { entity_id: e, item: uid });
      this._toast(`${s.name} gelöscht`);
    } catch (er) { this._toast('Löschen hat nicht geklappt', 3600); }
    if (this._rdEd?.id === id) this._rdEd = {};
    await this._loadRd(true);
    this._sig = ''; this._render(); this._renderSheet();
  }
  _rdAct(a, el) {
    switch (a) {
      case 'rdplay': this._rdPlay(el.dataset.id); break;
      case 'rdsel': this._rdSel = el.dataset.n; try { localStorage.setItem('home-aurora-radiop', el.dataset.n); } catch (er) { /* ok */ } this._sig = ''; this._render(); break;
      case 'rdpower': this._rdPower(); break;
      case 'rdtab': this._rdTab = el.dataset.m; try { localStorage.setItem('home-aurora-rdtab', el.dataset.m); } catch (er) { /* ok */ } this._sig = ''; this._render(); break;
      case 'rdprev': case 'rdnext': { const P = this._rdPlayer(); if (P) this._h.callService('media_player', a === 'rdnext' ? 'media_next_track' : 'media_previous_track', { entity_id: P.e }); break; }
      case 'rdqv': { const P = this._rdPlayer(), v = parseInt(el.dataset.v, 10); if (P && P.vol != null) this._rdVol(el.dataset.rel === '1' ? Math.round(P.vol * 100) + v : v); break; }
      case 'rdedit': this._rdEd = {}; this._rdArm = null; this._sheet = { t: 'radio' }; this._renderSheet(); this._loadRd(true); if (el.dataset.new) setTimeout(() => this.shadowRoot.getElementById('rdn')?.focus(), 80); break;
      case 'rdpick': this._rdEd = { id: el.dataset.id || null }; this._renderSheet(); if (el.dataset.id) { this._sh.scrollTop = 0; setTimeout(() => this.shadowRoot.getElementById('rdn')?.focus(), 60); } break;
      case 'rdsave': this._rdSave(); break;
      case 'rddel': this._rdDel(el.dataset.id); break;
      case 'hsopen': this._sheet = { t: 'hsf', id: el.dataset.id, n: this._rdStations('hs').find(s => s.id === el.dataset.id)?.name }; this._hsLim = 40; this._renderSheet(); break;
      case 'hsrnd': this._hsRnd(); break;
      case 'hsplay': this._hsPlay(el.dataset.a); break;
      case 'hsold': { const id = el.dataset.id; this._closeSheet(); this._rdPlay(id); break; }
      case 'hscat': this._hsCat = el.dataset.c || ''; try { localStorage.setItem('home-aurora-hscat', this._hsCat); } catch (e) { /* ok */ } this._sig = ''; this._render(); break;
      case 'hsmore': this._hsLim = (this._hsLim || 40) + 60; this._renderSheet(); break;
      case 'hsre': { const x = this._hsX(); if (x) this._hsLoad(x, true); break; }
    }
  }
  /* ── pz37: Folgen-Fenster  · Folgen aus dem öffentlichen Deezer-Katalog (JSONP, ohne Anmeldung), Zufall ohne Wiederholung.
     Alexa bekommt den genauen Albumtitel („spiele das Album Folge 449 Das Rätsel um die Kornkreise von PAW Patrol auf Deezer“). ── */
  /* Die JSONP-Antwort läuft nur in einem abgeschotteten iframe (sandbox ohne allow-same-origin): fremdes Skript kommt
     nicht an hass oder das Dashboard heran; zurück kommen nur Daten per postMessage, die unten einzeln geprüft werden. */
  _dzJsonp(path) {
    return new Promise((res, rej) => {
      const f = document.createElement('iframe'), id = 'dz' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      const url = `https://api.deezer.com/${path}${path.includes('?') ? '&' : '?'}output=jsonp&callback=cb`.replace(/["'<>]/g, c => '%' + c.charCodeAt(0).toString(16)).replace(/&/g, '&amp;');
      const done = (v, er) => { clearTimeout(t); window.removeEventListener('message', on); f.remove(); if (er) rej(er); else res(v); };
      const on = ev => {
        if (ev.source !== f.contentWindow || !ev.data || ev.data.dz !== id) return;
        if (ev.data.e) done(null, new Error('nicht erreichbar')); else if (ev.data.d && ev.data.d.error) done(null, new Error('Deezer')); else done(ev.data.d);
      };
      const t = setTimeout(() => done(null, new Error('Zeitüberschreitung')), 9000);
      window.addEventListener('message', on);
      f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
      f.srcdoc = `<script>function cb(d){try{parent.postMessage({dz:'${id}',d:JSON.parse(JSON.stringify(d))},'*')}catch(e){parent.postMessage({dz:'${id}',e:1},'*')}}<\/script><script src="${url}" onerror="parent.postMessage({dz:'${id}',e:1},'*')"><\/script>`;
      document.body.appendChild(f);
    });
  }
  _hsX() { const H = this._sheet; if (H?.t !== 'hsf') return null; const S = this._rdStations('hs'); return S.find(s => s.id === H.id) || S.find(s => s.name === H.n) || null; }
  _hsKey(x) { return String(x.dz || x.name).trim().toLowerCase(); }
  _hsC(x) {
    const C = this._hsF = this._hsF || {}, k = this._hsKey(x);
    if (!C[k]) { try { const j = JSON.parse(localStorage.getItem('home-aurora-dz:' + k) || 'null'); if (j && j.list && Date.now() - j.t < 864e5) C[k] = j; } catch (e) { /* ok */ } }
    return C[k];
  }
  async _hsLoad(x, force) {
    const k = this._hsKey(x), q = String(x.dz || x.name).trim(), C = this._hsF = this._hsF || {}, old = this._hsC(x);
    if (old && (old.busy || (old.list && !force))) return;
    C[k] = { ...(old || {}), busy: true, err: '' }; if (this._hsX()) this._renderSheet();
    try {
      const norm = s => String(s).toLowerCase().replace(/[^a-z0-9äöüß]/g, '');
      const A = await this._dzJsonp('search/artist?q=' + encodeURIComponent(q) + '&limit=10'), arts = A?.data || [];
      const art = arts.find(a => norm(a.name) === norm(q)) || arts.find(a => norm(a.name).includes(norm(q)) || norm(q).includes(norm(a.name))) || arts[0];
      const aid = parseInt(art?.id, 10); if (!aid) throw new Error('nichts gefunden');
      const all = [], seen = new Set(); let next = `artist/${aid}/albums?limit=100`;
      for (let p = 0; next && p < 8; p++) {
        const r = await this._dzJsonp(next);
        if (!Array.isArray(r?.data)) throw new Error('unerwartete Antwort');
        r.data.forEach(a => { const t = String(a.title || '').trim(); if (t && !seen.has(t.toLowerCase())) { seen.add(t.toLowerCase()); { const img = String(a.cover_medium || a.cover || ''); all.push({ id: String(a.id), t, d: String(a.release_date || ''), img: /^https:\/\/[\w.-]+\.dzcdn\.net\//.test(img) ? img : '' }); } } });
        try { const u = r?.next ? new URL(r.next) : null; if (u) { u.searchParams.delete('output'); u.searchParams.delete('callback'); } next = u && u.hostname === 'api.deezer.com' ? u.pathname.slice(1) + u.search : ''; } catch (e) { next = ''; }
      }
      // Lieder und Filmmusik aussortieren, solange danach noch Folgen übrig bleiben
      const songs = /soundtrack|titelsong|songs?\b|lieder|karaoke|musik zum|music|remix|hits\b/i, eps = all.filter(a => !songs.test(a.t));
      const list = (eps.length ? eps : all).sort((a, b) => b.d.localeCompare(a.d)).slice(0, 600);
      C[k] = { t: Date.now(), art: String(art.name || q).slice(0, 80), list };
      try { localStorage.setItem('home-aurora-dz:' + k, JSON.stringify(C[k])); } catch (e) { /* voll: dann eben nur im Speicher */ }
    } catch (er) { C[k] = { ...(old || {}), busy: false, err: String(er?.message || er || 'Fehler') }; }
    if (this._hsX()) this._renderSheet();
  }
  /* zuletzt gehörte Folgen je Hörspiel (pro Gerät), damit der Zufall sie nicht gleich wiederholt */
  _hsRecent(k, add) {
    let R = {}; try { R = JSON.parse(localStorage.getItem('home-aurora-hsrecent') || '{}') || {}; } catch (e) { R = {}; }
    if (add) { R[k] = [add, ...(R[k] || []).filter(i => i !== add)].slice(0, 30); try { localStorage.setItem('home-aurora-hsrecent', JSON.stringify(R)); } catch (e) { /* ok */ } }
    return R[k] || [];
  }
  /* pz42: Titel so, wie Alexa ihn versteht: Klammern weg (nur „Folge 449“ bleibt), keine Satzzeichen, führende Nummer = „Folge 7“.
     „07 Wo ist Mr. M?“ fand Alexa nicht („Album sieben wo ist mr m.“) */
  _hsSay(t) {
    const s = String(t || '').replace(/\s*[([]([^)\]]*)[)\]]/g, (m, i) => { const f = i.match(/\bFolge\s+\d+/i); return f ? ' ' + f[0] : ''; })
      .replace(/[:–—|/]+|\s-\s/g, ' ').replace(/[?!.,;"„“”'’«»…]+/g, ' ').replace(/^0*(\d+)\s+(?=\D)/, 'Folge $1 ').replace(/\s+/g, ' ').trim();
    return s || String(t || '').trim();
  }
  /* pz50: Suchsatz nur mit dem Folgennamen: „Folge 01: Die magische Perle (Das Original-Hörspiel …)“ → „Die magische Perle von
     Weihnachtsmann und Co KG“. Das Album fand Alexa nicht, den Folgennamen schon (läuft dann am Stück, oft ab Kapitel 2) */
  _hsAlt(t, art) {
    const n = String(t || '').replace(/\s*[([][^)\]]*[)\]]/g, '').replace(/^\s*(folge|episode|teil|band)?\s*\d+\s*[:.\-–—]?\s*/i, '').trim();
    const c = x => String(x || '').replace(/&/g, ' und ').replace(/[^\p{L}\p{N}\s'-]+/gu, ' ').replace(/\s+/g, ' ').trim();
    const s = c(n), a = c(art);
    return s && s.length > 2 ? s + this._hsVon(s, a) : '';
  }
  _hsVon(t, art) { return art && !t.toLowerCase().includes(art.toLowerCase()) ? ' von ' + art : ''; }
  _hsCmd(a, art, dienst = 'Deezer') { const t = this._hsSay(a.t); return `spiele das Album ${t}${this._hsVon(t, art)} auf ${dienst}`; }
  /* Alexa hat geantwortet, dass sie es nicht findet („Ich kann … nicht finden“) */
  _rdMiss(P) {
    const reg = this._h.entities || {}, e = (P.ents || []).find(i => reg[i]?.platform === 'alexa_media') || P.e;
    return /nicht (finden|gefunden)|finde (ich )?(kein|nicht)/i.test(String(this._h.states[e]?.attributes?.last_called_response || ''));
  }
  _hsNorm(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9äöüß]/g, ''); }
  /* Bei Deezer spielt Alexa von einem Album nur ein Kapitel (oft ein mittleres) und danach eine Mischung, „vorheriger Titel“ springt
     nur an den Anfang des Kapitels. Deshalb holt das Dashboard die Kapitel der Folge von Deezer und das HA-Skript radio.hsp.script
     startet sie einzeln („spiele den Titel Kapitel 01 … von PAW Patrol auf Deezer“), jedes nächste, sobald das vorige zu Ende ist. */
  async _hsPlay(aid) {
    const x = this._hsX(), c = x && this._hsC(x), a = c?.list?.find(i => i.id === aid); if (!a) return;
    this._hsRecent(this._hsKey(x), a.id);
    this._closeSheet();
    const label = a.t.replace(/\s*\([^)]*\)/g, ''), alb = { cmd: this._hsCmd(a, c.art), spot: this._hsCmd(a, c.art, 'Spotify'), alt: this._hsAlt(a.t, c.art), label };
    const sc = { ...DEFAULTS.radio.hsp, ...(this._rdC().hsp || {}) }.script, P = this._rdPlayer();
    if (sc && this._h.states[sc] && P && /^\d+$/.test(a.id)) {
      let T = [];
      try { const r = await this._dzJsonp(`album/${a.id}/tracks?limit=100`); T = (r?.data || []).map(i => String(i.title || '').trim()).filter(Boolean).slice(0, 80); } catch (e) { T = []; }
      if (T.length && this._hsChain(P, x, sc, T, c.art, alb)) return;
    }
    this._rdPlay(x.id, alb);
  }
  _hsChain(P, x, sc, T, art, alb, fb = () => this._rdPlay(x.id, alb)) {
    const reg = this._h.entities || {}, ents = P.ents || [];
    const dv = ents.map(e => reg[e]).find(r => r?.platform === 'alexa_devices' && r.device_id)?.device_id || '';
    const watch = ents.find(e => reg[e]?.platform === 'alexa_media') || (!reg[P.e] ? P.e : '');
    if (!watch) return false;
    const tracks = T.map(t => { const s = this._hsSay(t); return { t, c: `spiele den Titel ${s}${this._hsVon(s, art)} auf Deezer` }; });
    (this._rdLast = this._rdLast || {})[P.name] = x.name;
    Promise.resolve(this._h.callService('script', 'turn_on', { entity_id: sc, variables: { watch, device_id: dv, tracks } })).then(() => {
      this._toast(`${alb.label} ab Kapitel 1 auf ${P.name}`);
      // läuft Kapitel 1 nach 15 s nicht, startet Alexa die Folge wie bisher als Album
      setTimeout(() => { if (this._hsNorm(this._h.states[watch]?.attributes?.media_title) !== this._hsNorm(T[0])) fb(); }, 15000);
    }, fb);
    this._sig = ''; this._render();
    return true;
  }
  _hsRnd() {
    const x = this._hsX(), c = x && this._hsC(x);
    if (!c?.list?.length) { this._closeSheet(); this._rdPlay(x?.id || this._sheet?.id); return; }
    const R = this._hsRecent(this._hsKey(x)), keep = Math.min(R.length, Math.floor(c.list.length / 2));
    const pool = c.list.filter(a => !R.slice(0, keep).includes(a.id)), P = pool.length ? pool : c.list;
    this._hsPlay(P[Math.floor(Math.random() * P.length)].id);
  }
  _sHsf() {
    const x = this._hsX(), P = this._rdPlayer();
    const close = `<button class="x" data-act="close">${ic('close', 20)}</button>`;
    if (!x) return `<div class="grab"></div><div class="sh"><div class="ico">${ic('music', 24)}</div><div><h2>Hörspiel</h2><p>nicht gefunden</p></div>${close}</div>`;
    const c = this._hsC(x); if (!c || (!c.list && !c.busy && !c.err)) this._hsLoad(x);
    const L = c?.list || [], R = this._hsRecent(this._hsKey(x)), lim = this._hsLim || 40, n = L.length;
    const yr = d => (d || '').slice(0, 4);
    const row = a => `<button class="hsr${R[0] === a.id ? ' on' : ''}" data-act="hsplay" data-a="${esc(a.id)}">${a.img ? `<img src="${esc(a.img)}" alt="" loading="lazy">` : `<span class="rxc xs" style="background:${this._rdCol(x.name)}"><i>${esc(x.emoji || '🎧')}</i></span>`}
      <span class="grow"><b>${esc(a.t)}</b><small>${esc([yr(a.d), R[0] === a.id ? 'zuletzt gehört' : R.includes(a.id) ? 'schon gehört' : ''].filter(Boolean).join(' · '))}</small></span>${ic('play', 16)}</button>`;
    const sub = c?.busy && !n ? 'Folgen werden bei Deezer gesucht …' : n ? `${n} ${n === 1 ? 'Folge' : 'Folgen'} bei Deezer · ${P ? 'spielt auf ' + esc(P.name) : 'kein Lautsprecher erreichbar'}` : 'Deezer';
    const body = n ? `<div class="hs-top"><button class="vbt big on" data-act="hsrnd" ${P ? '' : 'disabled'}>🎲 Zufällige Folge</button><button class="vbt big" data-act="hsplay" data-a="${esc(L[0].id)}" ${P ? '' : 'disabled'}>${ic('play', 15)}Neueste Folge</button></div>
        <div class="lab2">ALLE FOLGEN · NEUESTE ZUERST</div><div class="hs-list">${L.slice(0, lim).map(row).join('')}</div>
        ${n > lim ? `<button class="vbt hs-more" data-act="hsmore">Weitere ${Math.min(60, n - lim)} Folgen zeigen</button>` : ''}`
      : c?.busy || !c ? `<div class="empty sm">Folgen werden bei Deezer gesucht …</div>`
      : `<div class="card-note">Die Folgenliste von Deezer ist gerade nicht erreichbar. Du kannst das Hörspiel trotzdem starten, Alexa sucht dann selbst eine Folge aus.</div>
        <div class="hs-top"><button class="vbt big on" data-act="hsold" data-id="${esc(x.id)}" ${P ? '' : 'disabled'}>${ic('play', 15)}Trotzdem abspielen</button><button class="vbt big" data-act="hsre">Nochmal laden</button></div>`;
    return `<div class="grab"></div><div class="sh"><span class="rxc sm" style="background:${this._rdCol(x.name)}"><i>${esc(x.emoji || '🎧')}</i></span><div><h2>${esc(x.name)}</h2><p>${sub}</p></div>${close}</div>${body}`;
  }
  /* ───────────── v11: Kindersicherung TV (Integration „kindersicherung“) ───────────── */
  /* ───────────── pz16: Musik & Alexa (Lautsprecher steuern, Durchsagen) ───────────── */
  _spk() {
    const M = this._c.music || {}, rank = { playing: 0, paused: 1, buffering: 1, idle: 2, on: 3, standby: 4, off: 5 };
    let list = M.speakers;
    if (!list) list = Object.keys(this._h.states).filter(k => k.startsWith('media_player.') && this._attr(k, 'device_class') === 'speaker').map(k => ({ name: this._name(k), media: [k] }));
    return list.map((x, i) => {
      const ents = (Array.isArray(x.media) ? x.media : [x.media]).filter(e => { const s = this._s(e); return s && s.state !== 'unavailable'; });
      if (!ents.length) return null;
      // Steuerung über das Gerät mit Play/Pause (Alexa Media), sonst über das erste verfügbare
      const score = e => (this._mpCaps(e).pp ? 0 : 20) + (rank[this._val(e)] ?? 9);
      const e = ents.slice().sort((a, b) => score(a) - score(b))[0];
      const live = ents.map(k => this._s(k)).sort((a, b) => (rank[a.state] ?? 9) - (rank[b.state] ?? 9))[0];
      const a = live.attributes || {}, st = live.state;
      return { i, name: x.name || this._name(e), icon: x.icon || 'speaker', e, ents, notify: x.notify && this._s(x.notify) ? x.notify : null, st, pl: st === 'playing', ps: st === 'paused', title: a.media_title || '', artist: a.media_artist || a.media_album_name || '', pic: a.entity_picture_local || a.entity_picture || '', vol: this._attr(e, 'volume_level') };
    }).filter(Boolean);
  }
  _spkNow(L) { return L.find(x => x.pl) || L.find(x => x.ps && x.title) || null; }
  _picUrl(p) { if (!p) return ''; return p.startsWith('/') && this._h.hassUrl ? this._h.hassUrl(p) : p; }
  _musicRow() {
    const L = this._spk(); if (!L.length) return '';
    const N = this._spkNow(L);
    const sub = N ? `${N.pl ? 'Spielt' : 'Pausiert'} · ${esc(N.title || 'Musik')}${N.artist ? ' – ' + esc(N.artist) : ''} · ${esc(N.name)}` : `${L.length} Lautsprecher · Durchsage senden`;
    return `<div class="xr mpr mus" data-act="music"><div class="ico" style="${N && N.pl ? 'background:rgba(94,234,212,.2);color:#5eead4' : ''}">${ic('music', 19)}</div><div class="grow"><div class="t">Musik &amp; Alexa</div><div class="s">${sub}</div></div>${N ? this._mpBtns(N.e, N.pl).replace(/<button class="mpb"[^>]*data-s="volume_(down|up)"[^>]*>.*?<\/button>/g, '') : ''}</div>`;
  }
  _musicTb() {
    const L = this._spk(); if (!L.length) return '';
    const N = this._spkNow(L);
    return `<button class="tb mus ${N && N.pl ? 'on' : ''}" data-act="music" aria-label="Musik und Durchsage">${ic(N && N.pl ? 'music' : 'announce', 15)}<span>${N && N.pl ? esc(N.title || N.name) : 'Musik &amp; Durchsage'}</span></button>`;
  }
  _sMusic() {
    const M = this._c.music || {}, L = this._spk(), all = M.all && this._s(M.all.notify) ? M.all : null;
    const T = [...(all ? [['all', all.name || 'Überall']] : []), ...L.filter(x => x.notify).map(x => [String(x.i), x.name])];
    if (!T.some(t => t[0] === this._annT)) this._annT = T[0]?.[0];
    const pl = L.filter(x => x.pl).length;
    const card = x => {
      const c = this._mpCaps(x.e), f = this._attr(x.e, 'supported_features') || 0, b = (s, ico, l, main) => `<button class="mpb${main ? ' main' : ''}" data-act="mp" data-e="${x.e}" data-s="${s}" aria-label="${l}">${ic(ico, 18)}</button>`;
      const pic = this._picUrl(x.pic), v = x.vol != null ? Math.round(x.vol * 100) : null;
      const pp = x.pl ? (c.pause ? b('media_pause', 'pause', 'Pause', 1) : c.stop ? b('media_stop', 'close', 'Stopp', 1) : '') : (c.play && (x.ps || x.title) ? b('media_play', 'play', 'Wiedergabe', 1) : '');
      const ctl = (f & 16 && (x.pl || x.ps) ? b('media_previous_track', 'prev', 'Zurück') : '') + pp + (f & 32 && (x.pl || x.ps) ? b('media_next_track', 'next', 'Weiter') : '');
      return `<div class="spk ${x.pl ? 'on' : ''}"><div class="art" ${pic ? `style="background-image:url('${esc(pic)}')"` : ''} data-act="more" data-e="${x.e}">${pic ? '' : ic(x.icon, 24)}</div>
        <div class="inf" data-act="more" data-e="${x.e}"><div class="n">${esc(x.name)}${x.pl ? '<span class="eq"><i></i><i></i><i></i></span>' : ''}</div><div class="s">${x.title ? esc(x.title) + (x.artist ? ' – ' + esc(x.artist) : '') : ({ idle: 'Bereit', off: 'Aus', standby: 'Standby', on: 'An', paused: 'Pausiert' })[x.st] || esc(x.st)}</div></div>
        <div class="ctl">${ctl}</div>
        ${v != null && c.vol ? `<div class="vol">${ic('speaker', 15)}<input type="range" min="0" max="100" value="${v}" style="--v:${v}%;--lc:94,234,212" data-act="vol" data-e="${x.e}" aria-label="Lautstärke ${esc(x.name)}"><span class="vp">${v} %</span></div>` : ''}</div>`;
    };
    return `<div class="grab"></div><div class="sh"><div class="ico">${ic('music', 24)}</div><div><h2>Musik &amp; Alexa</h2><p>${L.length} Lautsprecher · ${pl ? pl + ' spielt' + (pl > 1 ? 'en' : '') : 'gerade keine Musik'}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>
      ${T.length ? `<div class="lab2">DURCHSAGE</div>
      <div class="annt">${T.map(t => `<button class="${t[0] === this._annT ? 'on' : ''}" data-act="annt" data-i="${t[0]}">${esc(t[1])}</button>`).join('')}</div>
      <div class="qnew"><input id="annq" type="text" maxlength="200" placeholder="Was soll Alexa sagen?" autocomplete="off" enterkeyhint="send"><button class="vbt big on" data-act="annsend">${ic('announce', 15)}Durchsagen</button></div>
      ${(M.phrases || []).length ? `<div class="annp">${M.phrases.map((p, i) => `<button data-act="annph" data-i="${i}">${esc(p)}</button>`).join('')}</div>` : ''}` : ''}
      <div class="lab2">LAUTSPRECHER · ${L.length}</div>${L.length ? L.map(card).join('') : '<div class="empty">Keine Lautsprecher gefunden</div>'}`;
  }
  async _annSend() {
    const M = this._c.music || {}, inp = this.shadowRoot.getElementById('annq'), msg = (inp?.value || '').trim();
    if (!msg) { this._toast('Bitte erst einen Text eingeben'); inp?.focus(); return; }
    const L = this._spk(), x = this._annT === 'all' ? M.all : L.find(s => String(s.i) === this._annT), ent = x?.notify;
    if (!ent) { this._toast('Kein Lautsprecher für die Durchsage gewählt'); return; }
    try {
      await this._h.callService('notify', 'send_message', { entity_id: ent, message: msg });
      if (inp) inp.value = '';
      this._toast(`Durchsage an ${x.name || 'Alexa'} gesendet`);
    } catch (er) { this._toast('Durchsage hat nicht geklappt', 3600); }
  }
  _tvs() {
    const E = this._h?.entities || {}, D = this._h?.devices || {}, S = this._h?.states || {}, g = {};
    for (const id in E) {
      const r = E[id]; if (!r || r.platform !== 'kindersicherung' || !S[id]) continue;
      const k = r.device_id || id, o = g[k] || (g[k] = { dev: k, e: {} }), dom = id.split('.')[0], fn = String(S[id].attributes?.friendly_name || '');
      const dn = D[k] && (D[k].name_by_user || D[k].name) || ''; if (dn) o.name = dn;
      const nm = (dn && fn.startsWith(dn) ? fn.slice(dn.length) : fn).trim().toLowerCase();
      if (dom === 'binary_sensor') o.e.locked = id;
      else if (dom === 'sensor') { if (/gesperrt bis/.test(nm)) o.e.until = id; else if (/fehlversuche/.test(nm)) o.e.attempts = id; else if (/falsche/.test(nm)) o.e.wrong = id; else if (/best[aä]tigungen/.test(nm)) o.e.confs = id; else if (/zeit/.test(nm)) o.e.timeouts = id; else if (/sperren$/.test(nm)) o.e.locks = id; }
      else if (dom === 'switch') { if (/kindersicherung aktiv|aktiv$/.test(nm)) o.e.enabled = id; else if (/best[aä]tigung/.test(nm)) o.e.confirm = id; }
      else if (dom === 'button') { if (/entsperren/.test(nm)) o.e.unlock = id; else if (/sperren/.test(nm)) o.e.lock = id; }
    }
    return Object.values(g).filter(o => o.e.locked || o.e.enabled).map(o => {
      const e = o.e, st = id => id && S[id], v = id => st(id)?.state, n = id => { const x = parseFloat(v(id)); return isNaN(x) ? null : x; };
      const la = st(e.locked)?.attributes || {}, name = o.name || String(la.friendly_name || 'Fernseher').replace(/\s+Gesperrt$/i, '');
      const locked = v(e.locked) === 'on', enabled = e.enabled ? v(e.enabled) === 'on' : true, waiting = !!st(e.confirm)?.attributes?.waiting;
      let until = okv(v(e.until)) ? new Date(v(e.until)) : (la.lock_until ? new Date(la.lock_until) : null); if (until && isNaN(until)) until = null;
      const att = la.attempts != null ? Number(la.attempts) : n(e.attempts), max = la.max_attempts != null ? Number(la.max_attempts) : null;
      const tone = !enabled ? 'warn' : locked ? 'hot' : waiting ? 'warn' : 'live';
      const h1 = !enabled ? 'Kindersicherung aus' : locked ? 'Gesperrt' : waiting ? 'Wartet auf Bestätigung' : 'Freigegeben';
      const parts = []; if (locked && until) parts.push('bis ' + hhmm(until) + ' Uhr'); if (att != null) parts.push(`Fehlversuche ${att}${max ? ' von ' + max : ''}`);
      const h2 = !enabled ? 'Der Fernseher ist nicht geschützt' : parts.join(' · ') || (locked ? 'Sperre aktiv' : 'Keine Sperre aktiv');
      return { id: o.dev, name, e, locked, enabled, waiting, until, att, max, tone, h1, h2, short: name.replace(/\s*TV$/i, ''), n: { confs: n(e.confs), wrong: n(e.wrong), locks: n(e.locks), timeouts: n(e.timeouts) } };
    }).sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }
  _tvRows() {
    const T = this._tvs(); if (!T.length) return [];
    const bad = T.some(t => t.locked), warn = T.some(t => !t.enabled || t.waiting);
    const s = T.map(t => `${esc(t.short)} ${t.locked ? 'gesperrt' : !t.enabled ? 'Schutz aus' : t.waiting ? 'wartet' : 'frei'}`).join(' · ');
    return [`<button class="xr kid" data-act="tv"><div class="ico">${ic('shield', 19)}</div><div><div class="t">Kindersicherung TV</div><div class="s">${s}</div></div><span class="kdot ${bad ? 'lk' : warn ? 'off' : 'ok'}"></span></button>`];
  }
  _sTv() {
    const T = this._tvs(), busy = !!this._tvBusy, ok = Date.now() < (this._kidUntil || 0) && this._kidPin;
    const head = (p) => `<div class="grab"></div><div class="sh"><div class="ico">${ic('shield', 24)}</div><div><h2>Kindersicherung TV</h2><p>${p}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    if (!T.length) return head('Nicht verfügbar') + `<div class="empty">Keine Fernseher gefunden. Ist die Integration „Kindersicherung“ eingerichtet?</div>`;
    const b = (a, e, cls, ico, txt, sub) => `<button class="kb ${cls || ''}" data-act="tvact" data-a="${a}" data-e="${e}" ${busy ? 'disabled' : ''}>${ic(ico, 22)}<b>${txt}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;
    const body = T.map(t => {
      const tiles = [['confs', 'Bestätigungen', 'check'], ['wrong', 'Falsche Codes', 'close'], ['locks', 'Sperrungen', 'lock'], ['timeouts', 'Zeitüberschr.', 'clock']].filter(x => t.n[x[0]] != null).map(x => this._tile(Math.round(t.n[x[0]]), x[1], x[2])).join('');
      const btn = [];
      if (t.e.unlock && (t.locked || (t.att || 0) > 0)) btn.push(b('entsperren', t.e.unlock, 'good', 'unlock', 'Entsperren', 'Sperre aufheben · PIN'));
      if (t.e.lock && !t.locked) btn.push(b('sperren', t.e.lock, 'danger', 'lock', 'Jetzt sperren', 'sofort sperren'));
      if (t.waiting && t.e.confirm) btn.push(b('bestaetigen', t.e.confirm, 'good', 'check', 'Bestätigen', 'Fernsehen freigeben · PIN'));
      if (t.e.enabled) btn.push(t.enabled ? b('schutz_aus', t.e.enabled, '', 'shield', 'Schutz ausschalten', 'nur mit PIN') : b('schutz_an', t.e.enabled, 'good', 'shield', 'Schutz einschalten', 'Kindersicherung aktivieren'));
      return `<div class="lab2">${ic('tv' in ICONS ? 'tv' : 'shield', 13)} ${esc(t.name).toUpperCase()}</div>
        <div class="vst ${t.tone}"><div class="vsi">${ic(t.locked ? 'lock' : t.enabled ? 'unlock' : 'shield', 26)}</div><div class="vsx"><div class="vkick">STATUS</div><div class="vh1">${esc(t.h1)}</div><div class="vh2">${esc(t.h2)}</div></div></div>
        ${tiles ? `<div class="dg kdg tvdg">${tiles}</div>` : ''}
        <div class="kgrid k2">${btn.join('')}</div>`;
    }).join('');
    const sum = T.map(t => `${esc(t.short)}: ${t.locked ? 'gesperrt' : !t.enabled ? 'Schutz aus' : t.waiting ? 'wartet' : 'frei'}`).join(' · ');
    return head(sum) + `<div class="lab2" style="margin-top:2px">${ic(ok ? 'unlock' : 'lock', 13)} ${ok ? 'PIN akzeptiert' : 'Entsperren, Bestätigen und Ausschalten nur mit PIN'}</div>` + body + `<div class="card-note">Die Integration „Kindersicherung“ sperrt den Fernseher nach zu vielen falschen Codes automatisch. Entsperren, Bestätigen und das Ausschalten des Schutzes brauchen die PIN (Home Assistant prüft sie zusätzlich). Sperren und Einschalten gehen ohne PIN. Die PIN gilt danach 90 Sekunden.</div>`;
  }
  _tvAct(a, e) {
    if (!e || this._tvBusy) return;
    if (a === 'sperren') { this._h.callService('button', 'press', { entity_id: e }); this._toast('Fernseher gesperrt 🔒'); return; }
    if (a === 'schutz_an') { this._h.callService('switch', 'turn_on', { entity_id: e }); this._toast('Kindersicherung eingeschaltet 🛡️'); return; }
    if (Date.now() < (this._kidUntil || 0) && this._kidPin) return this._tvRun(a, e);
    this._kidPend = { tv: true, a: 'tv_' + a, op: a, e }; this._pin = ''; this._pinBad = 0; this._sheet = { t: 'pin', kid: true, tv: true }; this._renderSheet();
  }
  _tvRun(a, e) {
    const MSG = { entsperren: 'Fernseher entsperrt 🔓', schutz_aus: 'Kindersicherung ausgeschaltet', bestaetigen: 'Bestätigt ✓' };
    this._tvBusy = a; if (this._sheet?.t === 'tv') this._renderSheet();
    let p; try { p = this._h.callService('script', 'kindersicherung_aktion', { aktion: a, entity_id: e, pin: this._kidPin }); } catch (x) { p = Promise.reject(x); }
    Promise.resolve(p).then(() => this._toast(MSG[a] || 'Erledigt')).catch(x => {
      const m = String((x && (x.message || x.error)) || x || '');
      if (/pin/i.test(m)) { this._kidUntil = 0; this._kidPin = ''; this._toast('Falsche PIN ✕'); } else this._toast('Aktion fehlgeschlagen' + (m ? ': ' + m : ''), 4200);
    }).finally(() => { this._tvBusy = null; if (this._sheet?.t === 'tv') this._renderSheet(); });
  }

  /* ───────────── v12: Putzplan-Statistik · letzte 7 Tage (aus dem Verlauf von Home Assistant) ───────────── */
  _pzDayKey(ms) { const d = new Date(ms); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  async _pzLoadStat(force) {
    const c = this._pzS;
    if (!force && c && c.ok && Date.now() - c.t < 6e4) return;
    if (this._pzSBusy) return; this._pzSBusy = true;
    const T = this._pzTasks(), info = {}; T.forEach(t => { info[t.e] = t; });
    const d0 = new Date(); d0.setHours(0, 0, 0, 0); d0.setDate(d0.getDate() - 6);
    const from = d0.getTime(), st = from - 2 * 864e5;
    try {
      const res = await this._h.callWS({ type: 'history/history_during_period', start_time: new Date(st).toISOString(), end_time: new Date().toISOString(), entity_ids: T.map(t => t.e), include_start_time_state: true, significant_changes_only: false, minimal_response: false, no_attributes: false });
      const evs = [];
      for (const e in res) {
        let prevLd, at = {}, mine = [];
        for (const x of res[e] || []) {
          if (x.a) at = x.a; else if (x.attributes) at = x.attributes;
          const ts = x.lu != null ? x.lu * 1000 : (x.last_updated ? new Date(x.last_updated).getTime() : st), ld = at.last_done || null;
          if (prevLd !== undefined && ld && ld !== prevLd) {
            if (ld === this._pzDayKey(ts)) mine.push({ e, ts, ld });
            else if (prevLd && ld < prevLd) { const i = mine.map(m => m.ld).lastIndexOf(prevLd); if (i >= 0) mine.splice(i, 1); }
          }
          prevLd = ld;
        }
        const t = info[e];
        for (const m of mine) if (m.ts >= from) evs.push({ e, ts: m.ts, name: t ? t.name : (at.task_name || e), room: t ? t.room : (at.room || 'Allgemein'), t });
      }
      evs.sort((a, b) => b.ts - a.ts);
      this._pzS = { ok: true, t: Date.now(), evs, from };
    } catch (err) { this._pzS = { ok: false, t: Date.now(), evs: [], from }; }
    this._pzSBusy = false;
    if (this._sheet && this._sheet.t === 'pzstat') this._renderSheet();
  }
  _sPzStat() {
    const S = this._pzS, back = !this._pzView() ? `<button class="vbt" data-act="pzback" style="margin-top:14px;width:100%">${ic('chevron', 15)}<span>Zurück zum Putzplan</span></button>` : '';
    const head = p => `<div class="grab"></div><div class="sh"><div class="ico">${ic('broom', 24)}</div><div><h2>Putzplan · letzte 7 Tage</h2><p>${p}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    if (!S) return head('Lade Verlauf …') + `<div class="empty">Verlauf wird geladen …</div>`;
    if (!S.ok) return head('Nicht verfügbar') + `<div class="empty">Der Verlauf konnte nicht geladen werden.</div><button class="vbt" data-act="pzstatr" style="width:100%">${ic('refresh', 15)}<span>Nochmal versuchen</span></button>` + back;
    const days = [], today = new Date(); today.setHours(0, 0, 0, 0);
    for (let i = 0; i < 7; i++) { const d = new Date(today); d.setDate(d.getDate() - i); days.push({ d, k: this._pzDayKey(d.getTime()), ev: [] }); }
    const by = {}; days.forEach(x => { by[x.k] = x; });
    for (const ev of S.evs) { const x = by[this._pzDayKey(ev.ts)]; if (x) x.ev.push(ev); }
    const tot = S.evs.length, mx = Math.max(1, ...days.map(x => x.ev.length)), wd = d => d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '');
    const bars = days.slice().reverse().map((x, i) => `<div class="c1${x.k === days[0].k ? ' t' : ''}"><b>${x.ev.length || ''}</b><i style="height:${x.ev.length ? Math.max(6, Math.round(88 * x.ev.length / mx)) : 3}px"></i><span>${x.k === days[0].k ? 'Heute' : wd(x.d)}</span></div>`).join('');
    const rooms = {}; S.evs.forEach(ev => { rooms[ev.room] = (rooms[ev.room] || 0) + 1; });
    const rl = Object.keys(rooms).sort((a, b) => rooms[b] - rooms[a] || a.localeCompare(b, 'de'));
    const chips = rl.length ? `<div class="lab2" style="margin-top:14px">NACH RAUM</div><div class="qfl">${rl.map(r => `<span class="qfc pzsc">${esc(r)} <b>${rooms[r]}</b></span>`).join('')}</div>` : '';
    const lbl = (x, i) => (i === 0 ? 'HEUTE' : i === 1 ? 'GESTERN' : x.d.toLocaleDateString('de-DE', { weekday: 'long' }).toUpperCase()) + ' · ' + x.d.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' }).toUpperCase() + ' · ' + x.ev.length + ' erledigt';
    const list = days.map((x, i) => `<div class="lab2" style="margin-top:14px">${lbl(x, i)}</div>` + (x.ev.length ? x.ev.map(ev => `<div class="pzsr"><span class="pzt">${hhmm(ev.ts)}</span><div class="ico">${ic(ev.t ? this._pzIcon(ev.t) : 'broom', 17)}</div><div><div class="t">${esc(ev.name)}</div><div class="s">${esc(ev.room)}</div></div></div>`).join('') : `<div class="pzsn">nichts erledigt</div>`)).join('');
    const avg = (tot / 7).toFixed(1).replace('.', ',');
    return head(tot ? `${tot} ${tot === 1 ? 'Aufgabe' : 'Aufgaben'} erledigt · Ø ${avg} pro Tag` : 'Noch nichts erledigt') + `<div class="pzsb">${bars}</div>` + chips + list + `<div class="card-note">Die Zeiten kommen aus dem Verlauf von Home Assistant. Erledigungen vor dem Start des Putzplans sind nicht enthalten.</div>` + back;
  }

  /* ───────────── v13: Kompakt-Vorhersage (stündlich) im Stil der Kachelmann-Kompaktvorhersage ───────────── */
  _wxEnt() { const e = this._c.weatherCompact; return e && this._s(e) ? e : this._c.weather; }
  async _loadFcX(force) {
    const w = this._wxEnt();
    if (this._wxb || (!force && this._wxF && this._wxF.e === w && Date.now() - this._wxF.t < 9e5)) return;
    this._wxb = true;
    let hourly = [];
    try { const r = await this._h.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type: 'hourly' }, target: { entity_id: w }, return_response: true }); hourly = r?.response?.[w]?.forecast || []; } catch (e) { hourly = []; }
    this._wxF = { t: Date.now(), e: w, hourly };
    this._wxb = false;
    if (this._v === 'weather') this._renderSoon();
  }
  _wxBear(b) {
    if (b == null || b === '') return null;
    const n = parseFloat(b); if (!isNaN(n)) return n;
    const M = { N: 0, NNO: 22.5, NO: 45, ONO: 67.5, O: 90, OSO: 112.5, SO: 135, SSO: 157.5, S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5 };
    return M[String(b).trim().toUpperCase()] ?? null;
  }
  /* Sonnenauf-/untergang (Näherung nach „Sunrise equation“), day = lokales Datum 00:00 */
  _wxSun(day) {
    const cf = this._h.config || {}, lat = cf.latitude ?? 51.7, lon = cf.longitude ?? 8.4, R = Math.PI / 180;
    const J = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), 12) / 864e5 + 2440587.5;
    const n = Math.round(J - 2451545.0 + 0.0008), Js = n - lon / 360;
    const M = (357.5291 + 0.98560028 * Js) % 360, Mr = M * R;
    const C = 1.9148 * Math.sin(Mr) + 0.02 * Math.sin(2 * Mr) + 0.0003 * Math.sin(3 * Mr);
    const lam = (M + C + 180 + 102.9372) % 360, lr = lam * R;
    const Jt = 2451545.0 + Js + 0.0053 * Math.sin(Mr) - 0.0069 * Math.sin(2 * lr);
    const dec = Math.asin(Math.sin(lr) * Math.sin(23.44 * R));
    const cw = (Math.sin(-0.833 * R) - Math.sin(lat * R) * Math.sin(dec)) / (Math.cos(lat * R) * Math.cos(dec));
    const w0 = Math.acos(Math.max(-1, Math.min(1, cw))) / R;
    return { rise: (Jt - w0 / 360 - 2440587.5) * 864e5, set: (Jt + w0 / 360 - 2440587.5) * 864e5 };
  }
  _wxGeo() {
    const F = this._wxF; if (!F || F.hourly.length < 6) return null;
    const now = Date.now(), all = F.hourly.filter(d => new Date(d.datetime).getTime() >= now - 36e5 && d.temperature != null);
    const bw = (this._main && this._main.getBoundingClientRect().width) || 0;
    const W = Math.max(290, Math.min(1180, Math.floor((bw || 390) - 62)));
    const span = this._wxSpan || (W < 600 ? 48 : 72);
    const hr = all.slice(0, span).map(d => ({ ...d, ts: new Date(d.datetime).getTime() }));
    if (hr.length < 6) return null;
    return { W, span, hr, N: hr.length };
  }
  _wxChart(G) {
    const { W, hr, N } = G, wide = W > 640, HT = wide ? 220 : 180, L = 32, Rr = 30, pw = W - L - Rr, px = pw / N, T0 = hr[0].ts, T1 = hr[N - 1].ts;
    const X = t => L + (t - T0) / 36e5 * px + px / 2, pt = 8, ph = HT - pt - 3;
    const wu = this._attr(this._wxEnt(), 'wind_speed_unit') || 'km/h', kw = /m\/s/.test(wu) ? 3.6 : /mph/.test(wu) ? 1.609 : 1;
    const T = hr.map(d => d.temperature), D = hr.map(d => d.dew_point != null ? d.dew_point : d.temperature), P = hr.map(d => d.precipitation || 0);
    const lo = Math.min(...T, ...D), hi = Math.max(...T, ...D), steps = [2, 4, 5, 8, 10, 20];
    const step = steps.find(s => Math.ceil(hi / s) - Math.floor(lo / s) <= 5) || 20;
    let y0 = Math.floor(lo / step) * step, y1 = Math.ceil(hi / step) * step; if (y1 - y0 < step * 2) y1 = y0 + step * 2;
    const nl = Math.round((y1 - y0) / step) + 1, Y = v => pt + (1 - (v - y0) / (y1 - y0)) * ph;
    const pm = Math.max(...P), q = [0.25, 0.5, 1, 2, 5, 10, 20].find(v => v * (nl - 1) >= Math.max(pm, 0.01)) || 20, rm = q * (nl - 1);
    const fmt = v => (Math.round(v * 100) / 100).toString().replace('.', ',');
    let g = '';
    /* Nacht */
    const d0 = new Date(T0); d0.setHours(0, 0, 0, 0); const sun = [];
    for (let k = -1; k <= Math.ceil(N / 24) + 1; k++) sun.push(this._wxSun(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + k)));
    for (let k = 0; k < sun.length - 1; k++) { const a = Math.max(sun[k].set, T0 - 18e5), b = Math.min(sun[k + 1].rise, T1 + 18e5); if (b > a) { const xa = Math.max(L, X(a)), xb = Math.min(L + pw, X(b)); if (xb > xa) g += `<rect class="wxn" x="${xa.toFixed(1)}" y="0" width="${(xb - xa).toFixed(1)}" height="${HT}"/>`; } }
    /* Gitter + Achsen */
    for (let k = 0; k < nl; k++) {
      const v = y0 + k * step, yy = Y(v).toFixed(1);
      g += `<line class="gl" x1="${L}" x2="${L + pw}" y1="${yy}" y2="${yy}"/><text x="${L - 6}" y="${yy}" text-anchor="end" dy=".35em">${v}°</text><text x="${L + pw + 6}" y="${yy}" dy=".35em" class="mm">${fmt(k * q)}</text>`;
    }
    /* Tageswechsel + Tageslabels */
    const days = []; const mids = [];
    for (let k = 0; k <= Math.ceil(N / 24) + 1; k++) { const m = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + k).getTime(); mids.push(m); if (m > T0 && m < T1) g += `<line class="dl" x1="${X(m).toFixed(1)}" x2="${X(m).toFixed(1)}" y1="0" y2="${HT}"/>`; }
    const todayK = new Date(); todayK.setHours(0, 0, 0, 0);
    for (let k = 0; k < mids.length - 1; k++) {
      const a = Math.max(mids[k], T0), b = Math.min(mids[k + 1], T1 + 36e5); if (b <= a) continue;
      const xa = Math.max(L, X(a) - (a === T0 ? px / 2 : 0)), xb = Math.min(L + pw, X(b) - px / 2); if (xb - xa < 22) continue;
      const dd = new Date(mids[k]);
      days.push(`<div class="wxd" style="left:${xa.toFixed(1)}px;width:${(xb - xa).toFixed(1)}px${a === T0 && xb - xa < 110 ? ';justify-content:flex-start;padding-left:6px;box-sizing:border-box' : ''}">${mids[k] === todayK.getTime() ? 'Heute' : dd.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '')}${xb - xa > 80 ? `<small>${dd.getDate()}.${dd.getMonth() + 1}.</small>` : ''}</div>`);
    }
    /* Regen */
    const bwid = Math.max(1.6, px * 0.78);
    P.forEach((v, i) => { if (v > 0.001) { const h = Math.max(1.5, Math.min(1, v / rm) * ph); g += `<rect class="wxr" x="${(X(hr[i].ts) - bwid / 2).toFixed(1)}" y="${(pt + ph - h).toFixed(1)}" width="${bwid.toFixed(1)}" height="${h.toFixed(1)}" rx="1.4"/>`; } });
    /* Kurven */
    const pts = hr.map((d, i) => [X(d.ts), Y(T[i])]), dpts = hr.map((d, i) => [X(d.ts), Y(D[i])]);
    g += `<defs><linearGradient id="wxg" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${Y(y1).toFixed(1)}" y2="${Y(y0).toFixed(1)}"><stop offset="0" stop-color="#fb923c"/><stop offset=".5" stop-color="#fbbf24"/><stop offset="1" stop-color="#60a5fa"/></linearGradient></defs>`;
    g += `<path class="wxp" d="${smooth(dpts)}"/><path class="tp" stroke="url(#wxg)" d="${smooth(pts)}"/>`;
    g += `<line class="wxcl" x1="0" x2="0" y1="0" y2="${HT}" style="display:none"/><circle class="wxcd" r="5" cx="0" cy="0" style="display:none"/>`;
    /* Symbole + Wind */
    const pick = min => [1, 2, 3, 6, 12, 24].find(s => s * px >= min) || 24;
    const top = 54, wt = top + HT + 6, tot = wt + 38;
    const si = pick(wide ? 34 : 28), sw = pick(wide ? 30 : 26), isz = wide ? 28 : 24;
    const onGrid = (d, s) => s === 24 ? new Date(d.ts).getHours() === 12 : new Date(d.ts).getHours() % s === 0;
    let ic1 = '', wnd = '';
    hr.forEach(d => {
      if (onGrid(d, si)) ic1 += `<div class="wxi" style="left:${X(d.ts).toFixed(1)}px">${wx(d.condition, isz)}</div>`;
      if (onGrid(d, sw)) {
        const b = this._wxBear(d.wind_bearing), v = d.wind_speed != null ? d.wind_speed * kw : null; if (b == null || v == null) return;
        const col = v >= 50 ? '#fb7185' : v >= 30 ? '#fbbf24' : 'currentColor';
        wnd += `<div class="wxw" style="top:${wt}px;left:${X(d.ts).toFixed(1)}px;color:${col}"><svg width="16" height="16" viewBox="0 0 16 16" style="transform:rotate(${Math.round(b + 180)}deg)"><path d="M8 1.5 12.6 9H9.3v5.5H6.7V9H3.4z" fill="currentColor"/></svg>${Math.round(v)}</div>`;
      }
    });
    this._wxG = { G, L, px, N, hr, T0, X, Y, HT, top, W, pw, kw, wu, T, D, P };
    return `<div class="wxc" data-w="${W}" style="width:${W}px;height:${tot}px">${days.join('')}${ic1}<svg class="wxs" width="${W}" height="${HT}" viewBox="0 0 ${W} ${HT}" style="top:${top}px">${g}</svg>${wnd}<div class="wxt" style="display:none"></div></div>`;
  }
  _wxTip(i) {
    const Q = this._wxG, d = Q.hr[i], x = Q.X(d.ts), v = Q.kw, f = (a, u, n = 0) => a == null ? '–' : de(a * (u || 1), n);
    const dt = new Date(d.ts);
    return { x, y: Q.Y(Q.T[i]), html: `<div class="wxth"><b>${dt.toLocaleDateString('de-DE', Q.W < 600 ? { weekday: 'short', day: 'numeric', month: 'numeric' } : { weekday: 'long', day: 'numeric', month: 'long' })}, ${hhmm(d.ts)} Uhr</b></div><div class="wxtl">
      <div class="wxtr"><i class="wxdt t"></i>Temperatur<b>${de(d.temperature, 1)} °C</b></div>
      ${d.dew_point != null ? `<div class="wxtr"><i class="wxdt"></i>Taupunkt<b>${de(d.dew_point, 1)} °C</b></div>` : ''}
      ${d.wind_gust_speed != null ? `<div class="wxtr"><i class="wxdt"></i>Windböen<b>${Math.round(d.wind_gust_speed * v)} ${esc(Q.wu === 'm/s' ? 'km/h' : Q.wu)}</b></div>` : ''}
      ${d.wind_speed != null ? `<div class="wxtr"><i class="wxdt"></i>Mittelwind<b>${Math.round(d.wind_speed * v)} ${esc(Q.wu === 'm/s' ? 'km/h' : Q.wu)}</b></div>` : ''}
      <div class="wxtr"><i class="wxdt r"></i>Niederschlag<b>${de(d.precipitation || 0, 1)} mm</b></div></div><div class="wxti">${wx(d.condition, 38)}<span>${COND[d.condition] || ''}</span></div>` };
  }
  _wxCur(c, i) {
    const Q = this._wxG; if (!Q || !c) return;
    const t = this._wxTip(i), s = c.querySelector('svg.wxs'), ln = s.querySelector('.wxcl'), dot = s.querySelector('.wxcd'), tip = c.querySelector('.wxt');
    ln.setAttribute('x1', t.x); ln.setAttribute('x2', t.x); ln.style.display = ''; dot.setAttribute('cx', t.x); dot.setAttribute('cy', t.y); dot.style.display = '';
    tip.innerHTML = t.html; tip.style.display = '';
    const nar = Q.W < 600, tw = nar ? 168 : 252, left = t.x > Q.W * 0.52 ? Math.max(0, t.x - 12 - tw) : Math.min(Q.W - tw, t.x + 12);
    tip.classList.toggle('nar', nar);
    tip.style.left = left + 'px'; tip.style.top = (Q.top + (nar ? 2 : 6)) + 'px'; tip.style.width = tw + 'px';
  }
  _wxPtr(ev, ty) {
    if (ty === 'u') { this._wxDrag = false; return; }
    const c = ev.target && ev.target.closest ? ev.target.closest('.wxc') : null, Q = this._wxG;
    if (!c || !Q) return;
    if (ty === 'd') { this._wxDrag = true; this._busy = true; } else if (!this._wxDrag && ev.pointerType !== 'mouse') return;
    const x = ev.clientX - c.getBoundingClientRect().left, i = Math.max(0, Math.min(Q.N - 1, Math.round((x - Q.L - Q.px / 2) / Q.px)));
    this._wxSelT = Q.hr[i].ts; this._wxCur(c, i);
  }
  _wxCard() {
    const G = this._wxGeo(); if (!G) return this._wxF && !this._wxF.hourly.length && this._wxF.t ? '' : null;
    const src = this._attr(this._wxEnt(), 'friendly_name') || '', n = G.hr.length;
    const chips = [[48, '48 h'], [72, '3 Tage'], [120, '5 Tage'], [216, '9 Tage']].map(x => `<button class="qfc ${x[0] === G.span ? 'on' : ''}" data-act="wxspan" data-n="${x[0]}">${x[1]}</button>`).join('');
    const ch = this._wxChart(G);
    return `<div class="h">${ic('cloudsun', 14)}Vorhersage kompakt<span class="r">${esc(src)}</span></div><div class="qfl wxsp">${chips}</div><div class="wxwrap">${ch}</div><div class="card-note" style="margin-top:6px">Tippen oder wischen für Details · Temperatur (Linie), Taupunkt (gestrichelt), Regen (Balken, mm), Wind (Pfeile in km/h) · Nacht dunkel hinterlegt</div>`;
  }
  _wxRestore() {
    const Q = this._wxG, c = this.shadowRoot && this.shadowRoot.querySelector('.wxc'); if (!Q || !c || !this._wxSelT) return;
    const i = Q.hr.findIndex(d => d.ts === this._wxSelT); if (i >= 0) this._wxCur(c, i);
  }
  /* ───────────── v14: 14-Tage-Trend (Kachelmann) – gleiche Bauweise wie die Kompakt-Vorhersage ───────────── */
  _trDays() {
    const e = this._c.trend, a = e && this._s(e) ? this._s(e).attributes : null, d = a && Array.isArray(a.days) ? a.days : null;
    if (!d || d.length < 3) return null;
    const CW = { clear: 'sunny', scattered: 'partlycloudy', broken: 'cloudy', overcast: 'cloudy' };
    return d.slice(0, 14).map(x => {
      const dt = new Date(x.date + 'T12:00:00');
      let cond = x.condition;
      if (!cond) cond = (x.precipitation_type && (x.precipitation || 0) >= 1) ? 'rainy' : (CW[x.cloud_word] || 'cloudy');
      return { ...x, dt, cond, hi: x.temp_max, lo: x.temp_min, hh: x.temp_max_high ?? x.temp_max, hl: x.temp_max_low ?? x.temp_max, lh: x.temp_min_high ?? x.temp_min, ll: x.temp_min_low ?? x.temp_min };
    });
  }
  _trGeo() {
    const D0 = this._trDays(); if (!D0) return null;
    const bw = (this._main && this._main.getBoundingClientRect().width) || 0, W = Math.max(290, Math.min(1180, Math.floor((bw || 390) - 62)));
    const span = this._trSpan || (W < 600 ? 10 : 14), D = D0.slice(0, span);
    return { W, span, D, n: D.length };
  }
  _trChart(G) {
    const { W, D, n } = G, wide = W > 640, HT = wide ? 220 : 170, L = 32, Rr = 30, pw = W - L - Rr, colW = pw / n, X = i => L + colW * (i + 0.5), pt = 8, ph = HT - pt - 3, top = 54;
    const vals = D.flatMap(d => [d.hh, d.hl, d.lh, d.ll, d.hi, d.lo]).filter(v => v != null), lo = Math.min(...vals), hi = Math.max(...vals), steps = [2, 4, 5, 8, 10, 20];
    const step = steps.find(s => Math.ceil(hi / s) - Math.floor(lo / s) <= 5) || 20;
    let y0 = Math.floor(lo / step) * step, y1 = Math.ceil(hi / step) * step; if (y1 - y0 < step * 2) y1 = y0 + step * 2;
    const nl = Math.round((y1 - y0) / step) + 1, Y = v => pt + (1 - (v - y0) / (y1 - y0)) * ph;
    const pm = Math.max(...D.map(d => d.precipitation || 0)), q = [0.25, 0.5, 1, 2, 5, 10, 20, 50].find(v => v * (nl - 1) >= Math.max(pm, 0.01)) || 50, rm = q * (nl - 1);
    const fmt = v => (Math.round(v * 100) / 100).toString().replace('.', ',');
    let g = '';
    /* Wochenende dunkel hinterlegt (wie die Nacht in der Kompakt-Vorhersage) */
    D.forEach((d, i) => { if (d.is_weekend) g += `<rect class="wxn" x="${(L + colW * i).toFixed(1)}" y="0" width="${colW.toFixed(1)}" height="${HT}"/>`; });
    /* Gitter + Achsen */
    for (let k = 0; k < nl; k++) {
      const v = y0 + k * step, yy = Y(v).toFixed(1);
      g += `<line class="gl" x1="${L}" x2="${L + pw}" y1="${yy}" y2="${yy}"/><text x="${L - 6}" y="${yy}" text-anchor="end" dy=".35em">${v}°</text><text x="${L + pw + 6}" y="${yy}" dy=".35em" class="mm">${fmt(k * q)}</text>`;
    }
    /* Wochenwechsel */
    D.forEach((d, i) => { if (i > 0 && d.dt.getDay() === 1) g += `<line class="dl" x1="${(L + colW * i).toFixed(1)}" x2="${(L + colW * i).toFixed(1)}" y1="0" y2="${HT}"/>`; });
    /* Regen */
    const bwid = Math.max(4, Math.min(colW * 0.4, 34));
    D.forEach((d, i) => { const p = d.precipitation || 0; if (p > 0.04) { const h = Math.max(1.5, Math.min(1, p / rm) * ph), pr = (d.precipitation_probability_1mm ?? 100) / 100; g += `<rect class="wxr" style="opacity:${(0.45 + 0.4 * pr).toFixed(2)}" x="${(X(i) - bwid / 2).toFixed(1)}" y="${(pt + ph - h).toFixed(1)}" width="${bwid.toFixed(1)}" height="${h.toFixed(1)}" rx="2"/>`; } });
    /* Bandbreite + Linien */
    const band = (up, lw) => { const u = D.map((d, i) => [X(i), Y(d[up])]), l = D.map((d, i) => [X(i), Y(d[lw])]).reverse(); return `${smooth(u)}L${l[0][0].toFixed(1)} ${l[0][1].toFixed(1)}${smooth(l).replace(/^M[^C]*/, '')}Z`; };
    if (D.every(d => d.hh != null && d.hl != null)) g += `<path class="trb h" d="${band('hh', 'hl')}"/>`;
    if (D.every(d => d.lh != null && d.ll != null)) g += `<path class="trb l" d="${band('lh', 'll')}"/>`;
    const line = k => { const run = D.map((d, i) => d[k] != null ? [X(i), Y(d[k])] : null).filter(Boolean); return run.length > 1 ? smooth(run) : ''; };
    g += `<path class="trl h" d="${line('hi')}"/><path class="trl l" d="${line('lo')}"/>`;
    const lab = (x, y, t, c) => `<g class="trp"><rect x="${(x - 11).toFixed(1)}" y="${(y - 8).toFixed(1)}" width="22" height="15" rx="7"/><text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="middle" fill="${c}" dy="0">${Math.round(t)}°</text></g>`;
    D.forEach((d, i) => { if (colW < 24 && i % 2) return; if (d.hi != null) g += lab(X(i), Y(d.hi) - 12, d.hi, '#fda4af'); if (d.lo != null) g += lab(X(i), Y(d.lo) + 14, d.lo, '#93c5fd'); });
    /* Auswahl-Cursor */
    const sel = this._trI != null && this._trI < n ? this._trI : null;
    if (sel != null) { const d = D[sel], yv = d.hi ?? (d.hl != null && d.hh != null ? (d.hl + d.hh) / 2 : y0); g += `<line class="wxcl" x1="${X(sel).toFixed(1)}" x2="${X(sel).toFixed(1)}" y1="0" y2="${HT}"/><circle class="wxcd" r="5" cx="${X(sel).toFixed(1)}" cy="${Y(yv).toFixed(1)}"/>`; }
    /* Sonnenanteil (Streifen unter dem Diagramm) */
    D.forEach((d, i) => { const s = Math.max(0, Math.min(100, d.sun_hours_relative ?? 0)) / 100; g += `<rect class="trs" style="opacity:${(0.2 + s * 0.8).toFixed(2)}" x="${(L + colW * i + 2).toFixed(1)}" y="${HT + 8}" width="${(colW - 4).toFixed(1)}" height="14" rx="5"/>`; });
    D.forEach((d, i) => { g += `<rect class="trhit" data-act="trsel" data-i="${i}" x="${(L + colW * i).toFixed(1)}" y="0" width="${colW.toFixed(1)}" height="${HT + 26}"/>`; });
    /* Tageslabels + Symbole (wie in der Kompakt-Vorhersage) */
    const isz = wide ? 28 : 22, tk = new Date(); tk.setHours(0, 0, 0, 0);
    const days = D.map((d, i) => { const dn = d.dt.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', ''); return `<div class="wxd" style="left:${(L + colW * i).toFixed(1)}px;width:${colW.toFixed(1)}px">${dn}${colW > 62 ? `<small>${d.dt.getDate()}.${d.dt.getMonth() + 1}.</small>` : ''}</div>`; }).join('');
    const icons = D.map((d, i) => `<div class="wxi" style="left:${X(i).toFixed(1)}px">${wx(d.cond, isz)}</div>`).join('');
    const nar = W < 600;
    let tip = '';
    if (sel != null) {
      const d = D[sel], f = (v, k = 0) => v == null ? '–' : de(v, k), rg = (a, b, k = 0) => nar || a == null || b == null ? '' : ` <small>(${de(a, k)}–${de(b, k)})</small>`;
      const tw = nar ? 168 : 280, x = X(sel), left = x > W * 0.52 ? Math.max(0, x - 12 - tw) : Math.min(W - tw, x + 12);
      const mid = (a, b) => a != null && b != null ? (a + b) / 2 : null;
      tip = `<div class="wxt${nar ? ' nar' : ''}" style="left:${left.toFixed(0)}px;top:${top + (nar ? 2 : 6)}px;width:${tw}px"><div class="wxth"><b>${d.dt.toLocaleDateString('de-DE', nar ? { weekday: 'short', day: 'numeric', month: 'numeric' } : { weekday: 'long', day: 'numeric', month: 'long' })}</b></div>
        <div class="wxtl"><div class="wxtr"><i class="wxdt t"></i>Höchstwert<b>${f(d.hi ?? mid(d.hl, d.hh))} °C${rg(d.hl, d.hh)}</b></div>
        <div class="wxtr"><i class="wxdt b"></i>Tiefstwert<b>${f(d.lo ?? mid(d.ll, d.lh))} °C${rg(d.ll, d.lh)}</b></div>
        <div class="wxtr"><i class="wxdt r"></i>Niederschlag<b>${f(d.precipitation, 1)} mm${rg(d.precipitation_low, d.precipitation_high, 1)}</b></div>
        <div class="wxtr"><i class="wxdt"></i>Regen ≥ 1 mm<b>${f(d.precipitation_probability_1mm)} %</b></div>
        <div class="wxtr"><i class="wxdt s"></i>Sonne<b>${f(d.sun_hours, 1)} h${d.sun_hours_relative != null ? ` <small>(${f(d.sun_hours_relative)} %)</small>` : ''}</b></div></div><div class="wxti">${wx(d.cond, 38)}<span>${COND[d.cond] || ''}</span></div></div>`;
    }
    return `<div class="trw" data-w="${W}" style="width:${W}px;height:${top + HT + 30}px">${days}${icons}<svg class="wxs" width="${W}" height="${HT + 26}" viewBox="0 0 ${W} ${HT + 26}" style="top:${top}px">${g}</svg>${tip}</div>`;
  }
  _trCard() {
    const G = this._trGeo(); if (!G) return null;
    const chips = [[7, '7 Tage'], [10, '10 Tage'], [14, '14 Tage']].map(x => `<button class="qfc ${x[0] === G.span ? 'on' : ''}" data-act="trspan" data-n="${x[0]}">${x[1]}</button>`).join('');
    return `<div class="h">${ic('cloudsun', 14)}14-Tage-Trend<span class="r">Kachelmann</span></div><div class="qfl wxsp">${chips}</div><div class="wxwrap">${this._trChart(G)}</div><div class="card-note" style="margin-top:6px">Tippen für Details · Höchst- (rot) und Tiefstwert (blau) mit Bandbreite der Prognose, Regen (Balken, mm), Sonnenanteil (gelb) · Wochenende dunkel hinterlegt</div>`;
  }
  /* ───────────── v15: Alexa-Timer (Sensoren „Nächster Timer") als Live-Countdown ───────────── */
  _timers() {
    const h = this._h, now = Date.now(), seen = new Set(), out = [];
    for (const k in h.states) {
      if (!k.startsWith('sensor.') || !/(nachster|naechster|next)_timer(_\d+)?$/.test(k)) continue;
      const s = h.states[k], t = new Date(s.state).getTime();
      if (isNaN(t) || t < now - 120e3 || t > now + 48 * 36e5) continue;
      const nm = String(s.attributes?.friendly_name || k).replace(/\s*(n[äa]e?chster|next)\s*timer\s*$/i, '').trim() || 'Alexa', key = nm + '|' + t;
      if (seen.has(key)) continue; seen.add(key); out.push({ e: k, name: nm, t });
    }
    return out.sort((a, b) => a.t - b.t);
  }
  _tmrFmt(ms) {
    const s = Math.ceil(ms / 1000);
    if (s <= 0) return 'abgelaufen';
    const hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60, p = n => String(n).padStart(2, '0');
    return hh ? `${hh}:${p(mm)}:${p(ss)}` : `${mm}:${p(ss)}`;
  }
  _tmrAlerts() {
    const now = Date.now();
    return this._timers().map(x => { const left = x.t - now; return { id: 'tmr' + x.e, crit: left <= 0, cls: left <= 0 ? 'warn' : 'info', icon: 'clock', text: 'Timer · ' + x.name, sub: this._tmrFmt(left), tmr: x.t, act: 'nav', attrs: 'data-v="home"' }; });
  }
  _tmrTick() {
    const root = this.shadowRoot; if (!root) return;
    const els = root.querySelectorAll('[data-tmr]'); if (!els.length) return;
    const now = Date.now();
    els.forEach(el => { const t = this._tmrFmt(+el.dataset.tmr - now); if (el._l !== t) { el._l = t; el.textContent = t; } });
    const ex = [...els].reduce((m, el) => Math.max(m, +el.dataset.tmr - now <= -120e3 ? 2 : +el.dataset.tmr - now <= 0 ? 1 : 0), 0);
    if (ex !== (this._tmrEx || 0)) { this._tmrEx = ex; this._sig = ''; this._tick(); }
  }


  /* ───────────── pz20: Heizungssteuerung automatisch erkennen ─────────────
     1. „Dynamische Heizungssteuerung“ (dynamic_heating): ein Status-Sensor mit dem Attribut thermostat_setpoints
        nennt die Thermostate eines Raums. Der Raum bekommt dann heat/climate/climate_more automatisch –
        stellst du weitere Räume um, braucht das Dashboard keine Änderung.
     2. Blueprint „Advanced Heating Control“: die Automation nennt Thermostate, Zeitpläne (schedule.*),
        den Umschalter zwischen den Plänen und die Komfort-/Eco-Temperaturen. Daraus entsteht der Heizplan eines Raums. */
  _heatScan(dhs) {
    const rooms = this._c.rooms, add = new Set();
    for (const r of rooms) {
      if (!r._orig) r._orig = { climate: r.climate, climate_more: r.climate_more, heat: r.heat };
      const o = r._orig;
      // eingetragene Steuerung hat Vorrang; nur Räume ohne heat-Eintrag werden automatisch zugeordnet
      let st = null;
      if (!o.heat) {
        const own = [o.climate, ...(o.climate_more || [])].filter(Boolean);
        st = dhs.find(s => { const k = Object.keys(s.attributes.thermostat_setpoints || {}); return k.some(e => own.includes(e)) || s.entity_id.startsWith(`sensor.${r.id}_heizung`); }) || null;
      }
      if (st) {
        const trv = Object.keys(st.attributes.thermostat_setpoints).sort((a, b) => (b === o.climate) - (a === o.climate));
        const sw = st.entity_id.replace(/^sensor\./, 'switch.').replace(/_status$/, '_regelung_aktiv');
        r.heat = { status: st.entity_id, switch: this._s(sw) ? sw : null }; r.climate = trv[0]; r.climate_more = trv.slice(1); r._auto = 'dh';
        [st.entity_id, sw, ...trv].forEach(e => add.add(e));
      } else if (r._auto) { r.climate = o.climate; r.climate_more = o.climate_more; r.heat = o.heat; r._auto = null; }
      if (r.heat?.status) for (const e of this._dhXIds(r.heat.status)) add.add(e);
      for (const e of this._planIds(r)) add.add(e);
    }
    // ersetzte Einträge (z. B. ein gelöschtes Better-Thermostat) nicht als „fehlt“ melden
    this._autoRepl = new Set(rooms.filter(r => r._auto && r._orig.climate && !(r._orig.climate in this._h.states)).map(r => r._orig.climate));
    return [...add].filter(e => e && e in this._h.states);
  }
  /* pz30: weitere Bedienelemente der Dynamischen Heizungssteuerung. Die Entitäten eines Raums heißen wie sein
     Status-Sensor ohne „_status“ (sensor.wohnzimmer_heizung_status → select.wohnzimmer_heizung_betriebsart …).
     Ohne Betriebsart-Auswahl (ältere Version der Integration) bleibt es bei der einfachen Ansicht. */
  _dhX(sid) {
    const S = this._h.states, b = sid.replace(/^sensor\./, '').replace(/_status$/, ''), has = e => (e in S ? e : null);
    const mode = has(`select.${b}_betriebsart`); if (!mode) return null;
    // Raum-Thermostat der Integration (z. B. climate.wohnzimmer_heizung_2) und Hausmodus: Suche über alle Entitäten, darum gemerkt
    const C = this._dhXc || (this._dhXc = {});
    let c = C[sid];
    if (!c || Date.now() - c.t > 6e4 || (c.cl && !(c.cl in S))) {
      let cl = null, house = null;
      for (const k in S) {
        if (!cl && k.startsWith(`climate.${b}`) && S[k].attributes?.control_active !== undefined) cl = k;
        if (!house && k.startsWith('select.') && k.endsWith('_hausmodus') && (S[k].attributes?.options || []).includes('Urlaub')) house = k;
      }
      c = C[sid] = { t: Date.now(), cl, house };
    }
    const T = [['Komfort', 'komforttemperatur', 'sofa'], ['Zuhause', 'zuhause_temperatur', 'home'], ['Aktivität', 'aktivitat_temperatur', 'bolt'], ['Eco', 'eco_temperatur', 'leaf'], ['Schlafen', 'schlafen_temperatur', 'bed'], ['Boost', 'boost_temperatur', 'flame'], ['Abwesend', null, 'door'], ['Wohlfühlen', 'wohlfuhlen_temperatur', 'sun']];
    return {
      b, mode, cl: c.cl, house: c.house, dur: has(`select.${b}_betriebsart_dauer`), sched: has(`select.${b}_zeitplan`), lock: has(`switch.${b}_kindersicherung`),
      roff: has(`number.${b}_raum_versatz`), demand: has(`sensor.${b}_warmebedarf`), trend: has(`sensor.${b}_temperaturtrend`), out: has(`sensor.${b}_aussentemperatur`),
      prob: [`binary_sensor.${b}_heizproblem`, `binary_sensor.${b}_thermostat_problem`].filter(e => e in S),
      presets: T.map(([n, k, i]) => ({ n, i, num: k ? has(`number.${b}_${k}`) : null })),
      off: e => has(`number.${b}_versatz_${e.replace(/^climate\./, '')}`),
      // pz43 (Integration 0.13–0.15): Tagesplan, Lüften, Wärmemenge, Batterie, Heizkörper, Zeitplan-Vorschlag, „kurz wärmer“, Temperaturstufen am Haus
      day: has(`sensor.${b}_tagesplan`), air: has(`sensor.${b}_luften`), kwh: has(`sensor.${b}_warmemenge`), bat: has(`sensor.${b}_batterie_fallig_in`),
      rad: has(`sensor.${b}_heizkorper`), tip: has(`sensor.${b}_zeitplan_vorschlag`), warm: has(`button.${b}_kurz_warmer`),
      // pz50 (Integration 0.21): Haus-Schalter „Heute heizen“ und „Gute Nacht automatisch“, gelernte Schlafenszeit
      today: c.house ? has(c.house.replace(/^select\./, 'switch.').replace(/_hausmodus$/, '_heute_heizen')) : null,
      gn: c.house ? has(c.house.replace(/^select\./, 'switch.').replace(/_hausmodus$/, '_gute_nacht_automatisch')) : null,
      bed: c.house ? has(c.house.replace(/^select\./, 'sensor.').replace(/_hausmodus$/, '_ubliche_schlafenszeit')) : null,
      lv: c.house ? [['morgen', 'Morgen'], ['tag', 'Tag'], ['abend', 'Abend'], ['nacht', 'Nacht']].map(([k, n]) => ({ n, e: has(c.house.replace(/^select\./, 'number.').replace(/_hausmodus$/, '_stufe_' + k)) })).filter(x => x.e) : [],
    };
  }
  _dhXIds(sid) {
    const X = this._dhX(sid); if (!X) return [];
    const S = this._h.states, trv = Object.keys(S[sid]?.attributes?.thermostat_setpoints || {});
    return [X.mode, X.cl, X.house, X.dur, X.sched, X.lock, X.roff, X.demand, X.trend, X.out, X.day, X.air, X.kwh, X.bat, X.rad, X.tip, X.warm, X.today, X.gn, X.bed, ...X.lv.map(l => l.e), ...X.prob, ...X.presets.map(p => p.num), ...trv.map(X.off)].filter(Boolean);
  }
  /* Automations-Konfigurationen lesen (alle 30 Min.) und Räume mit Advanced-Heating-Control-Plänen verbinden.
     Über die REST-Schnittstelle kommt die gespeicherte Konfiguration mit use_blueprint (klein, braucht Admin-Rechte);
     das WebSocket-Kommando automation/config liefert dagegen den ausgerollten Blueprint (~80 KB pro Automation). */
  async _loadPlans() {
    if (this._plB || (this._plans && Date.now() - this._plans.t < 18e5)) return;
    this._plB = true;
    const map = {};
    try {
      const ids = Object.keys(this._h.states).filter(k => k.startsWith('automation.') && this._h.states[k].attributes?.id);
      const cfgs = await Promise.all(ids.map(e => this._h.callApi('GET', `config/automation/config/${encodeURIComponent(this._h.states[e].attributes.id)}`).then(x => [e, x], () => [e, null])));
      for (const [e, cfg] of cfgs) {
        const bp = cfg?.use_blueprint, inp = bp?.input || {};
        if (!bp || !/heating/i.test(bp.path || '') || !inp.input_trvs) continue;
        const trvs = [].concat(inp.input_trvs);
        const r = this._c.rooms.find(x => trvs.includes(x._orig?.climate ?? x.climate) || trvs.includes(x.climate) || (inp.input_temperature_sensor && inp.input_temperature_sensor === x.temp));
        if (!r) continue;
        map[r.id] = { auto: e, on: this._val(e) === 'on', sch: [].concat(inp.input_schedulers || []), sel: inp.input_scheduler_selector || null, comfort: inp.input_temperature_comfort_static ?? null, eco: inp.input_temperature_eco_static ?? null };
      }
    } catch (err) { /* ohne Rechte oder ohne Automationen: kein Heizplan */ }
    this._plans = { t: Date.now(), map };
    this._plB = false; this._xw = null; this._sig = '';
    this._renderSoon();
  }
  _planIds(r) { const p = this._plans?.map[r.id]; return p ? [p.auto, ...p.sch, p.sel].filter(Boolean) : []; }
  /* Heizplan eines Raums: welcher Zeitplan gilt gerade, Komfort oder Eco, und wann ist der nächste Wechsel */
  _plan(r) {
    const D = r.heat && this._dh(r);
    if (D) {
      const a = D.a, nx = a.next_event ? new Date(a.next_event) : null, M = { comfort: 'Komfort', eco: 'Eco', away: 'Abwesend', off: 'Aus', boost: 'Boost', preheat: 'Vorheizen', manual: 'Manuell', quick_manual: 'Von Hand', early_stop: 'Früher Schluss', solar: 'Sonne heizt mit' };
      return { src: 'Dynamische Heizungssteuerung', mode: M[a.mode] || (a.mode ? String(a.mode) : ''), next: nx && !isNaN(nx) ? nx : null, on: D.auto };
    }
    const p = this._plans?.map[r.id]; if (!p) return null;
    const scs = p.sch.filter(e => this._s(e));
    // Umschalter: an/aus wählt den 2. Plan; eine Zahl den n-ten (ab 1); ein Text den Plan mit diesem Namen oder dieser ID
    let cur = scs[0];
    const sv = p.sel && scs.length > 1 ? this._val(p.sel) : null;
    if (sv === 'on') cur = scs[1];
    else if (okv(sv) && sv !== 'off') {
      const n = parseInt(sv, 10), t = String(sv).trim().toLowerCase();
      cur = !isNaN(n) && String(n) === String(sv).trim() ? scs[clamp(n - 1, 0, scs.length - 1)] : scs.find(e => e.toLowerCase() === t || e.slice(9).toLowerCase() === t || this._name(e).trim().toLowerCase() === t) || scs[0];
    }
    const s = cur && this._s(cur), nx = s?.attributes?.next_event ? new Date(s.attributes.next_event) : null, on = s?.state === 'on';
    return { src: 'Heizplan', sched: cur, schedName: s ? this._name(cur) : '', mode: s ? (on ? 'Komfort' : 'Eco') : '', temp: s ? (on ? p.comfort : p.eco) : null, next: nx && !isNaN(nx) ? nx : null, nextMode: s ? (on ? 'Eco' : 'Komfort') : '', on: this._val(p.auto) === 'on' };
  }
  /* pz43: Tagesplan der Integration als Balken für die nächsten 24 Stunden (Attribut segments: eco/preheat/comfort,
     supply_off = Zentralheizung liefert meist nichts). Mit Zielwerten im Balken, „jetzt“ links, Stunden darunter. */
  _dayBar(segs, opt = {}) {
    const t0 = Date.now(), t1 = t0 + 864e5, W = t1 - t0, K = { comfort: 'Komfort', preheat: 'Vorheizen', eco: 'Eco' };
    const L = (Array.isArray(segs) ? segs : []).map(x => ({ ...x, s: Math.max(new Date(x.start).getTime(), t0), e: Math.min(new Date(x.end).getTime(), t1) })).filter(x => !isNaN(x.s) && !isNaN(x.e) && x.e > x.s);
    if (!L.length) return '';
    const pc = v => ((v - t0) / W * 100).toFixed(2);
    const bars = L.map(x => { const w = (x.e - x.s) / W * 100, k = K[x.kind] ? x.kind : 'eco', tg = parseFloat(x.target);
      return `<i class="hplk ${k} ${x.supply_off ? 'so' : ''}" style="left:${pc(x.s)}%;width:${w.toFixed(2)}%" title="${hhmm(new Date(x.s))}–${hhmm(new Date(x.e))} ${K[k]}${isNaN(tg) ? '' : ' ' + de(tg, 1) + ' °C'}">${w > (opt.small ? 9 : 7) && !isNaN(tg) ? `<span>${de(tg, tg % 1 ? 1 : 0)}°</span>` : ''}</i>`; }).join('');
    // volle Stunden 6-stündlich als Achse
    const ax = [], h0 = new Date(t0); h0.setMinutes(0, 0, 0);
    for (let t = h0.getTime() + 36e5; t < t1; t += 36e5) { const d = new Date(t); if (d.getHours() % 6 === 0 && t - t0 > W * .09) ax.push(`<em style="left:${pc(t)}%">${d.getHours() === 0 ? 'morgen' : String(d.getHours()).padStart(2, '0') + ':00'}</em>`); }
    const leg = opt.small ? '' : `<div class="hplg">${[['comfort', 'Komfort'], ['preheat', 'Vorheizen'], ['eco', 'Eco']].filter(([k]) => L.some(x => x.kind === k)).map(([k, n]) => `<span><i class="hplk ${k}"></i>${n}</span>`).join('')}${L.some(x => x.supply_off) ? '<span><i class="hplk eco so"></i>Therme meist aus</span>' : ''}</div>`;
    return `<div class="hpl ${opt.small ? 'sm' : ''}"><div class="hplb">${bars}<b></b></div><div class="hplx"><em style="left:0">jetzt</em>${ax.join('')}</div>${leg}</div>`;
  }
  _whenTxt(d) {
    if (!d) return '';
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const days = Math.floor((new Date(d).setHours(0, 0, 0, 0) - t0) / 864e5);
    return (days === 0 ? '' : days === 1 ? 'morgen ' : d.toLocaleDateString('de-DE', { weekday: 'short' }) + ' ') + hhmm(d);
  }

  /* Heizdauer heute: Verlauf der Thermostate seit Mitternacht (mit Attributen), alle 10 Minuten neu.
     Ein Raum heizt, solange eines seiner Thermostate heizt (hvac_action, sonst Sollwert über Ist-Temperatur). */
  async _loadHeatTime() {
    if (this._htB || (this._ht && Date.now() - this._ht.t < 6e5)) return;
    const rooms = this._c.rooms.filter(r => r.climate), ents = [...new Set(rooms.flatMap(r => [r.climate, ...(r.climate_more || [])]).filter(e => this._s(e)))];
    if (!ents.length) return;
    this._htB = true;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const out = {};
    try {
      const res = await this._h.callWS({ type: 'history/history_during_period', start_time: t0.toISOString(), end_time: new Date().toISOString(), entity_ids: ents, minimal_response: false, no_attributes: false, significant_changes_only: false, include_start_time_state: true });
      const iv = {};
      for (const e of ents) {
        const L = res?.[e] || [], v = []; let a = {}, on = null;
        for (const x of L) {
          if (x.a) a = x.a; else if (x.attributes) a = x.attributes;
          const s = x.s ?? x.state, ts = Math.max(t0.getTime(), x.lu != null ? x.lu * 1000 : (x.lc != null ? x.lc * 1000 : new Date(x.last_updated || x.last_changed || t0).getTime()));
          const h = s !== 'off' && okv(s) && (a.hvac_action != null ? a.hvac_action === 'heating' : (a.temperature != null && a.current_temperature != null && a.temperature > a.current_temperature + 0.2));
          if (h && on == null) on = ts; else if (!h && on != null) { v.push([on, ts]); on = null; }
        }
        if (on != null) v.push([on, Date.now()]);
        iv[e] = v;
      }
      for (const r of rooms) {
        const all = [r.climate, ...(r.climate_more || [])].flatMap(e => iv[e] || []).sort((p, q) => p[0] - q[0]);
        let sum = 0, cs = null, ce = null;
        for (const [s, e] of all) { if (cs == null || s > ce) { if (cs != null) sum += ce - cs; cs = s; ce = e; } else ce = Math.max(ce, e); }
        if (cs != null) sum += ce - cs;
        out[r.id] = sum;
      }
    } catch (err) { this._ht = { t: Date.now(), ok: false, by: {} }; this._htB = false; return; }
    this._ht = { t: Date.now(), ok: true, by: out };
    this._htB = false;
    this._renderSoon();
  }
  _heatTime(r) { this._loadHeatTime(); const v = this._ht?.ok ? this._ht.by[r.id] : null; return v == null ? null : v; }
  _durTxt(ms) { const m = Math.round(ms / 6e4); return m < 60 ? `${m} Min.` : `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} h`; }
  /* ───────────── pz22: Einkaufsliste & Rezepte (HA-To-do-Listen) ───────────── */
  /* Die Einträge holt todo/item/list. Neu geladen wird nur, wenn sich die Listen-Entität ändert (Zahl offener Einträge),
     die Rezepte (mit Bildern recht groß) erst, wenn der Reiter Rezepte offen ist. */
  _shopC() { return this._c.shopping || {}; }
  _shopOk() { const e = this._shopC().list, s = e && this._s(e); return !!s && okv(s.state); }
  /* was die Liste kann (supported_features: 1 = anlegen, 2 = löschen, 4 = ändern); ohne Angabe alles */
  _shopCan(b) { const f = this._attr(this._shopC().list, 'supported_features'); return f == null || !!(f & b); }
  _rcpOk() { const e = this._shopC().recipes, s = e && this._s(e); return !!s && okv(s.state); }
  async _loadShop(force) {
    const e = this._shopC().list, s = e && this._s(e);
    if (!s || !okv(s.state) || this._shopB) return;
    const k = s.last_updated || s.state;
    if (!force && this._shop && this._shop.k === k) return;
    this._shopB = true;
    try {
      const r = await this._h.callWS({ type: 'todo/item/list', entity_id: e });
      this._shop = { k, items: (r?.items || []).filter(i => i && i.summary) };
    } catch (er) { this._shop = { k, items: this._shop?.items || [], err: true }; }
    this._shopB = false;
    this._renderSoon();
  }
  async _loadRcp(force) {
    const e = this._shopC().recipes, s = e && this._s(e);
    if (!s || !okv(s.state) || this._rcpB) return;
    const k = s.last_updated || s.state;
    if (!force && this._rcp && this._rcp.k === k) return;
    this._rcpB = true;
    let items = null;
    try { items = (await this._h.callWS({ type: 'todo/item/list', entity_id: e }))?.items || []; } catch (er) { items = null; }
    if (items) {
      (this._rcp?.urls || []).forEach(u => { try { URL.revokeObjectURL(u); } catch (x) { /* ok */ } });
      const list = [], urls = []; let plan = null;
      for (const it of items) {
        let d = null; try { d = it.description ? JSON.parse(it.description) : null; } catch (x) { d = null; }
        if (/^__.*wochenplan__$/.test(it.summary || '')) { plan = d; continue; }
        if (!it.summary || /^__/.test(it.summary)) continue;
        const img = d?.image ? this._imgUrl(d.image) : '';
        if (img.startsWith('blob:')) urls.push(img);
        list.push({ uid: it.uid, name: String(it.summary).trim(), cat: d?.category || '', serv: parseFloat(d?.servings) || 0, ing: Array.isArray(d?.ingredients) ? d.ingredients.filter(x => x && String(x.name || '').trim()) : [], steps: Array.isArray(d?.steps) ? d.steps.filter(x => String(x || '').trim()) : [], img, note: !d && it.description ? String(it.description) : '' });
      }
      list.sort((a, b) => a.name.localeCompare(b.name, 'de'));
      this._rcp = { k, list, plan, urls };
    } else this._rcp = { k, list: this._rcp?.list || [], plan: this._rcp?.plan || null, urls: this._rcp?.urls || [], err: true };
    this._rcpB = false;
    this._renderSoon();
  }
  /* Bilder liegen als data:-URL im Rezept: einmal in eine kurze blob:-URL umwandeln, damit nicht bei jedem Zeichnen 70 kB Text verglichen werden */
  _imgUrl(d) {
    const m = /^data:([^;,]+);base64,(.*)$/.exec(String(d));
    if (!m) return /^(https?:|\/)/.test(String(d)) ? String(d) : '';
    try { const b = atob(m[2]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return URL.createObjectURL(new Blob([u], { type: m[1] })); } catch (x) { return ''; }
  }
  /* offene Einträge, gleiche zusammengefasst (zweimal „Öl“ → eine Zeile ×2) */
  _shopOpen() {
    const g = new Map();
    for (const i of this._shop?.items || []) {
      if (i.status === 'completed') continue;
      const k = String(i.summary).trim().toLowerCase();
      if (!g.has(k)) g.set(k, { name: String(i.summary).trim(), uids: [], due: i.due || '' });
      g.get(k).uids.push(i.uid);
    }
    return [...g.values()];
  }
  _shopDone() { return (this._shop?.items || []).filter(i => i.status === 'completed').sort((a, b) => String(b.completed || '').localeCompare(String(a.completed || ''))); }
  /* Einkaufsliste & Rezepte zeigen oder ausblenden; pro Gerät umschaltbar, Vorgabe per YAML einkauf: false */
  _shopOn() { return this._shsPref != null ? this._shsPref === '1' : this._c?.einkauf !== false; }
  _shopRow() {
    if (!this._shopOn()) return '';
    if (!this._shopOk()) return this._rcpOk() ? `<button class="xr" data-act="shop"><div class="ico">${ic('cook', 19)}</div><div><div class="t">Rezepte</div><div class="s">${parseInt(this._val(this._shopC().recipes), 10) || 0} Rezepte</div></div></button>` : '';
    this._loadShop();
    const n = parseInt(this._val(this._shopC().list), 10) || 0, O = this._shop ? this._shopOpen() : [];
    const sub = n ? `${n} offen${O.length ? ' · ' + O.slice(0, 3).map(o => esc(o.name)).join(', ') + (O.length > 3 ? ' …' : '') : ''}` : 'Nichts auf der Liste';
    return `<button class="xr" data-act="shop"><div class="ico" ${n ? 'style="background:rgba(52,211,153,.18);color:#6ee7b7"' : ''}>${ic('cart', 19)}</div><div><div class="t">Einkaufsliste</div><div class="s">${sub}</div></div></button>`;
  }
  /* Mengen beim Umrechnen auf andere Portionen: „250“, „1,5“, „½“, „1 ½“, „1/2“ */
  _amt(a, f) {
    a = String(a ?? '').trim();
    if (!a || f === 1) return a;
    const FR = { '½': .5, '¼': .25, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': .125 };
    let v = null, m;
    if ((m = /^(\d+)\s*\/\s*(\d+)$/.exec(a)) && +m[2]) v = m[1] / m[2];
    else if ((m = /^(\d+(?:[.,]\d+)?)?\s*([½¼¾⅓⅔⅛])?$/.exec(a)) && (m[1] || m[2])) v = (m[1] ? parseFloat(m[1].replace(',', '.')) : 0) + (m[2] ? FR[m[2]] : 0);
    if (v == null || isNaN(v)) return a;
    const x = v * f; if (x >= 10) return String(x >= 100 ? Math.round(x / 5) * 5 : Math.round(x));
    const w = Math.floor(x + 1e-6), r = x - w;
    const fr = [[0, ''], [.25, '¼'], [1 / 3, '⅓'], [.5, '½'], [2 / 3, '⅔'], [.75, '¾'], [1, '']].find(q => Math.abs(r - q[0]) < .04);
    if (fr) { const ww = w + (fr[0] === 1 ? 1 : 0); return ww && fr[1] ? `${ww} ${fr[1]}` : fr[1] || String(ww); }
    return de(x, 1).replace(/,0$/, '');
  }
  _ingTxt(g, f) { return [this._amt(g.amount, f), String(g.unit || '').trim(), String(g.name || '').trim()].filter(Boolean).join(' ').replace(/\s+/g, ' '); }
  _onList(name) { const n = String(name || '').trim().toLowerCase(); return !!n && this._shopOpen().some(o => o.name.toLowerCase().includes(n)); }
  _weekPlan() {
    const P = this._rcp?.plan; if (!P || !P.days || !P.weekStart) return null;
    const t = new Date(); t.setHours(0, 0, 0, 0); const mo = new Date(+t - ((t.getDay() + 6) % 7) * 864e5), z = x => String(x).padStart(2, '0');
    const key = `${mo.getFullYear()}-${z(mo.getMonth() + 1)}-${z(mo.getDate())}`;
    const days = P.weekStart === key ? P.days : null; if (!days) return null;
    const N = ['montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag', 'sonntag'], L = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], ti = (t.getDay() + 6) % 7;
    const out = N.map((d, i) => ({ i, l: L[i], r: (this._rcp.list || []).find(x => x.uid === days[d]) || null, today: i === ti }));
    return out.some(x => x.r) ? out : null;
  }
  _sShop() {
    const C = this._shopC(), ok = this._shopOk(), rOk = this._rcpOk(), cA = ok && this._shopCan(1), cD = this._shopCan(2), cU = this._shopCan(4);
    const head = p => `<div class="grab"></div><div class="sh"><div class="ico">${ic('cart', 24)}</div><div><h2>Einkaufsliste${rOk ? ' &amp; Rezepte' : ''}</h2><p>${p}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    if (!ok && !rOk) return head('Nicht verfügbar') + `<div class="empty">Keine Einkaufsliste gefunden. In der Karten-Konfiguration unter <b>shopping: list:</b> eine To-do-Liste eintragen.</div>`;
    const tab = rOk && (this._shopTab === 'rcp' || !ok) ? 'rcp' : 'list';
    if (ok) this._loadShop(); if (tab === 'rcp') this._loadRcp();
    const n = ok ? parseInt(this._val(C.list), 10) || 0 : 0, R = this._rcp?.list || [];
    const tabs = ok && rOk ? `<div class="lstab"><button class="${tab === 'list' ? 'on' : ''}" data-act="shoptab" data-m="list">${ic('cart', 15)} Einkaufen${n ? ' · ' + n : ''}</button><button class="${tab === 'rcp' ? 'on' : ''}" data-act="shoptab" data-m="rcp">${ic('cook', 15)} Rezepte${this._rcp ? ' · ' + R.length : ''}</button></div>` : '';
    if (tab === 'rcp') return head(`${R.length || parseInt(this._val(C.recipes), 10) || 0} Rezepte`) + tabs + this._sRcp();
    const O = this._shopOpen(), D = this._shopDone(), qk = (C.quick || []).filter(q => !this._onList(q));
    const row = o => `<div class="todo${cU ? '' : ' ro'}"><button class="ck" data-act="shopdone" data-u="${esc(o.uids.join('|'))}" aria-label="${esc(o.name)} abhaken">${ic('check', 16)}</button><div class="t">${esc(o.name)}</div>${o.uids.length > 1 ? `<span class="shx">×${o.uids.length}</span>` : ''}</div>`;
    const done = D.slice(0, this._shopAll ? 60 : 6);
    return head(n ? `${n} ${n === 1 ? 'Eintrag' : 'Einträge'} offen` : 'Alles eingekauft') + tabs
      + (cA ? `<div class="addrow"><input id="shopq" type="text" maxlength="120" placeholder="Was fehlt? z. B. 2 Liter Milch" autocomplete="off" enterkeyhint="done" aria-label="Neuer Eintrag"><button data-act="shopadd" aria-label="Hinzufügen">${ic('plus', 20)}</button></div>` : '')
      + (cA && qk.length ? `<div class="annp shq">${qk.map(q => `<button data-act="shopq" data-v="${esc(q)}">${ic('plus', 12)} ${esc(q)}</button>`).join('')}</div>` : '')
      + `<div class="lab2">AUF DER LISTE · ${this._shop ? O.length : n}</div>`
      + (!this._shop ? '<div class="empty sm">Liste wird geladen …</div>' : O.length ? O.map(row).join('') : '<div class="empty">🛒 Nichts auf der Liste</div>')
      + (D.length ? `<div class="lab2 shdl"><span>ERLEDIGT · ${D.length}</span>${cD ? `<button class="vbt" data-act="shopclr">${ic('trash', 13)} ${this._shopArm ? 'Wirklich löschen?' : 'Erledigte löschen'}</button>` : ''}</div>
        ${done.map(i => `<div class="todo dn${cU ? '' : ' ro'}"><button class="ck on" data-act="shopundo" data-u="${esc(i.uid)}" aria-label="${esc(i.summary)} wieder auf die Liste">${ic('check', 16)}</button><div class="t">${esc(i.summary)}</div></div>`).join('')}
        ${D.length > done.length ? `<button class="vbt shmore" data-act="shopall">Alle ${D.length} erledigten zeigen</button>` : ''}` : '')
      + (this._shop?.err ? '<div class="card-note">Die Liste konnte gerade nicht geladen werden.</div>' : '');
  }
  _sRcp() {
    if (!this._rcp) return '<div class="empty sm">Rezepte werden geladen …</div>';
    const R = this._rcp.list, r = this._rcpSel && R.find(x => x.uid === this._rcpSel), cA = this._shopOk() && this._shopCan(1);
    if (r) {
      const sv = this._rcpServ || r.serv || 0, f = r.serv && sv ? sv / r.serv : 1;
      const ing = r.ing.map((g, i) => { const on = this._onList(g.name); return `<div class="ing${on ? ' on' : ''}"><span class="q">${esc([this._amt(g.amount, f), String(g.unit || '').trim()].filter(Boolean).join(' '))}</span><span class="n">${esc(String(g.name).trim())}</span>${cA ? `<button class="mpb" data-act="rcpone" data-i="${i}" aria-label="${esc(String(g.name).trim())} auf die Liste" ${on ? 'disabled' : ''}>${ic(on ? 'check' : 'plus', 16)}</button>` : ''}</div>`; }).join('');
      return `<button class="vbt rcback" data-act="rcpsel" data-u="">${ic('chevron', 13)} Alle Rezepte</button>
        <div class="rch"${r.img ? ` style="background-image:url('${esc(r.img)}')"` : ''}>${r.img ? '' : ic('cook', 40)}<div class="rct"><h3>${esc(r.name)}</h3><span>${[r.cat, r.ing.length ? r.ing.length + ' Zutaten' : '', r.steps.length ? r.steps.length + ' Schritte' : ''].filter(Boolean).map(esc).join(' · ')}</span></div></div>
        ${r.ing.length ? `<div class="lab2 shdl"><span>ZUTATEN</span>${r.serv ? `<span class="rsv"><button class="mpb" data-act="rcpserv" data-d="-1" aria-label="Weniger Portionen" ${sv <= 1 ? 'disabled' : ''}>${ic('minus', 15)}</button><b>${sv} ${sv === 1 ? 'Portion' : 'Portionen'}</b><button class="mpb" data-act="rcpserv" data-d="1" aria-label="Mehr Portionen">${ic('plus', 15)}</button></span>` : ''}</div>
          <div class="ings">${ing}</div>
          ${cA ? `<button class="pbtn rcall" data-act="rcpall">${ic('cart', 17)} Fehlende Zutaten auf die Einkaufsliste</button>` : ''}` : ''}
        ${r.steps.length ? `<div class="lab2">ZUBEREITUNG</div><ol class="stp">${r.steps.map(s => `<li>${esc(String(s).trim())}</li>`).join('')}</ol>` : ''}
        ${r.note ? `<div class="card-note">${esc(r.note)}</div>` : ''}`;
    }
    const W = this._weekPlan();
    const card = x => `<button class="rc" data-act="rcpsel" data-u="${esc(x.uid)}"><div class="ri"${x.img ? ` style="background-image:url('${esc(x.img)}')"` : ''}>${x.img ? '' : ic('cook', 26)}</div><div class="rn">${esc(x.name)}</div><div class="rs">${[x.cat, x.serv ? x.serv + ' Port.' : '', x.ing.length ? x.ing.length + ' Zutaten' : ''].filter(Boolean).map(esc).join(' · ')}</div></button>`;
    return (W ? `<div class="lab2">DIESE WOCHE</div><div class="rwk">${W.map(d => `<button class="${d.today ? 'on' : ''}${d.r ? '' : ' no'}" ${d.r ? `data-act="rcpsel" data-u="${esc(d.r.uid)}"` : 'disabled'}><b>${d.l}</b><span>${d.r ? esc(d.r.name) : '–'}</span></button>`).join('')}</div>` : '')
      + `<div class="lab2">REZEPTE · ${R.length}</div>` + (R.length ? `<div class="rcg">${R.map(card).join('')}</div>` : '<div class="empty">Noch keine Rezepte</div>')
      + (this._rcp.err ? '<div class="card-note">Die Rezepte konnten gerade nicht geladen werden.</div>' : '');
  }
  async _shopAdd(list) {
    const e = this._shopC().list, L = (Array.isArray(list) ? list : [list]).map(x => String(x || '').trim()).filter(Boolean);
    if (!e || !L.length) return 0;
    try {
      for (const it of L) await this._h.callService('todo', 'add_item', { entity_id: e, item: it });
      if (this._shop) this._shop.items.push(...L.map((s, i) => ({ uid: 'neu' + Date.now() + i, summary: s, status: 'needs_action' })));
      this._renderSheet();
      return L.length;
    } catch (er) { this._toast('Eintragen hat nicht geklappt', 3600); return 0; }
  }
  _shopInput() {
    const inp = this.shadowRoot.getElementById('shopq'), v = (inp?.value || '').trim();
    if (!v) { inp?.focus(); return; }
    if (inp) inp.value = '';
    this._shopAdd(v).then(n => { if (n) this._toast(`„${v}“ steht auf der Liste`); });
  }
  _shopSet(uids, status) {
    const e = this._shopC().list; if (!e) return;
    const U = String(uids || '').split('|').filter(Boolean);
    for (const u of U) {
      const it = this._shop?.items.find(i => i.uid === u);
      if (it) { it.status = status; it.completed = status === 'completed' ? new Date().toISOString() : undefined; }
      // gerade erst eingetragen: die echte UID kennt die Karte noch nicht, Home Assistant findet den Eintrag auch über den Text
      const item = /^neu\d/.test(u) ? it?.summary : u;
      if (item) this._h.callService('todo', 'update_item', { entity_id: e, item, status });
    }
    this._renderSheet();
  }
  _shopAct(a, el) {
    const R = this._rcp?.list || [], r = this._rcpSel && R.find(x => x.uid === this._rcpSel);
    const f = r && r.serv && this._rcpServ ? this._rcpServ / r.serv : 1;
    switch (a) {
      case 'shop': this._sheet = { t: 'shop' }; this._shopArm = false; this._renderSheet(); this._loadShop(true); break;
      case 'shoptab': this._shopTab = el.dataset.m; this._rcpSel = null; this._renderSheet(); break;
      case 'shopadd': this._shopInput(); break;
      case 'shopq': this._shopAdd(el.dataset.v).then(n => { if (n) this._toast(`„${el.dataset.v}“ steht auf der Liste`); }); break;
      case 'shopdone': this._shopSet(el.dataset.u, 'completed'); break;
      case 'shopundo': this._shopSet(el.dataset.u, 'needs_action'); break;
      case 'shopall': this._shopAll = !this._shopAll; this._renderSheet(); break;
      case 'shopclr':
        if (!this._shopArm) { this._shopArm = true; this._renderSheet(); clearTimeout(this._shopAt); this._shopAt = setTimeout(() => { this._shopArm = false; if (this._sheet?.t === 'shop') this._renderSheet(); }, 3000); break; }
        this._shopArm = false; clearTimeout(this._shopAt);
        this._h.callService('todo', 'remove_completed_items', { entity_id: this._shopC().list });
        if (this._shop) this._shop.items = this._shop.items.filter(i => i.status !== 'completed');
        this._renderSheet(); this._toast('Erledigte gelöscht'); break;
      case 'rcpsel': this._rcpSel = el.dataset.u || null; this._rcpServ = 0; this._shopTab = 'rcp'; this._renderSheet(); this._sh.scrollTop = 0; break;
      case 'rcpserv': if (r) { this._rcpServ = clamp((this._rcpServ || r.serv) + parseInt(el.dataset.d, 10), 1, 50); this._renderSheet(); } break;
      case 'rcpone': { const g = r?.ing[+el.dataset.i]; if (g) { const t = this._ingTxt(g, f); this._shopAdd(t).then(n => { if (n) this._toast(`„${t}“ steht auf der Liste`); }); } break; }
      case 'rcpall': {
        if (!r) break;
        const L = r.ing.filter(g => !this._onList(g.name)).map(g => this._ingTxt(g, f));
        if (!L.length) { this._toast('Alle Zutaten stehen schon auf der Liste'); break; }
        this._shopAdd(L).then(n => { if (n) this._toast(`${n} ${n === 1 ? 'Zutat' : 'Zutaten'} für ${r.name} auf der Liste`); });
        break;
      }
    }
  }
  /* ───────────── pz45: Aufgaben & Punkte (Integration ChoreOps) ───────────── */
  /* ChoreOps legt pro Person einen Sensor „… UI-Dashboard-Helfer“ an (Attribut purpose = purpose_dashboard_helper) mit
     Aufgaben, Strafen und Punkte-Knöpfen. Pro Aufgabe gibt es einen Status-Sensor mit den Knöpfen zum Erledigen (claim),
     Genehmigen und Ablehnen. Das Dashboard drückt nur diese Knöpfe; Punkte rechnet ChoreOps selbst.
     YAML: chores: { users: ['Leonie', 'Nele', 'Lisa'] } legt Reihenfolge und Auswahl fest (leer = alle). aufgaben: false blendet aus. */
  _choC() { return this._c.chores || {}; }
  _choKeys() {
    const h = this._h, now = Date.now();
    if (this._choK && now - this._choKT < 6e4 && this._choK.every(k => k in h.states)) return this._choK;
    const l = [];
    for (const k in h.states) if (k.startsWith('sensor.') && k.includes('choreops') && h.states[k].attributes?.purpose === 'purpose_dashboard_helper') l.push(k);
    this._choK = l; this._choKT = now;
    return l;
  }
  _choUsers() {
    return this._memo('cho', () => {
      const want = (this._choC().users || []).map(n => String(n).toLowerCase());
      const U = [];
      for (const k of this._choKeys()) {
        const a = this._s(k)?.attributes || {}, name = a.user_name; if (!name) continue;
        if (want.length && !want.includes(String(name).toLowerCase())) continue;
        const pe = a.core_sensors?.points_eid, pts = this._num(pe);
        const ch = (a.chores || []).map(c => {
          const s = this._s(c.eid); if (!s) return null;
          const x = s.attributes || {};
          return { eid: c.eid, name: c.name || x.chore_name || '', st: s.state, grp: c.primary_group || '', pts: parseFloat(x.default_points) || 0, due: x.due_date || '', icon: x.icon || '', turn: x.turn_user_name || '', freq: x.recurring_frequency || '', desc: x.description || '', claim: x.claim_button_eid, ok: x.approve_button_eid, no: x.disapprove_button_eid, canClaim: x.can_claim !== false, canOk: x.can_approve !== false, at: x.last_approved || '' };
        }).filter(Boolean);
        const rw = (a.rewards || []).map(r => {
          const x = this._s(r.eid)?.attributes || {}, st = this._val(r.eid) || r.status || '';
          return { eid: r.eid, name: r.name || x.reward_name || '', cost: parseFloat(r.cost ?? x.cost) || 0, st, icon: x.icon || '', desc: x.description || '', claim: x.claim_button_eid, ok: x.approve_button_eid, no: x.disapprove_button_eid, wait: (parseInt(x.pending_claims, 10) || 0) > 0 || /^(claimed|pending)$/.test(st) };
        }).filter(r => r.eid && r.name).sort((p, q) => p.cost - q.cost || p.name.localeCompare(q.name, 'de'));
        U.push({ name, key: k, pts, ch, rw, pen: (a.penalties || []).filter(p => p && p.eid), pb: (a.points_buttons || []).filter(p => p && p.eid), paused: !!a.chores_paused });
      }
      if (want.length) U.sort((a, b) => want.indexOf(a.name.toLowerCase()) - want.indexOf(b.name.toLowerCase()));
      return U;
    });
  }
  _choOk() { return this._choUsers().length > 0; }
  _choOn() { return this._chsPref != null ? this._chsPref === '1' : this._c?.aufgaben !== false; }
  /* Was heute dran ist: fällig/überfällig/wartend oder von ChoreOps unter „heute“ einsortiert; erledigt zählt mit */
  _choToday(c) {
    if (['overdue', 'due', 'claimed'].includes(c.st)) return true;
    if (c.st === 'not_my_turn' || c.st === 'completed_by_other') return false;
    if (c.grp === 'today') return true;
    const d = Date.parse(c.due); if (!isNaN(d)) { const e = new Date(); e.setHours(23, 59, 59, 999); if (d <= +e) return true; }
    return false;
  }
  _choDone(c) { return c.st === 'approved' || c.st === 'completed'; }
  _choSum() {
    return this._memo('chosum', () => {
      const U = this._choUsers().map(u => { const T = u.ch.filter(c => this._choToday(c)); return { ...u, T, open: T.filter(c => !this._choDone(c) && c.st !== 'claimed').length, wait: u.ch.filter(c => c.st === 'claimed').length + u.rw.filter(r => r.wait).length, late: T.filter(c => c.st === 'overdue').length }; });
      return { U, open: U.reduce((a, u) => a + u.open, 0), wait: U.reduce((a, u) => a + u.wait, 0) };
    });
  }
  _choLab(c) {
    const t = Date.parse(c.due), when = !isNaN(t) ? (new Date(t).toDateString() === new Date().toDateString() ? 'bis ' + hhmm(c.due) + ' Uhr' : new Date(t).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' }) + ', ' + hhmm(c.due)) : '';
    return { pending: when ? 'Offen · ' + when : 'Offen', due: 'Jetzt fällig' + (when ? ' · ' + when : ''), overdue: 'Überfällig', claimed: 'Wartet auf OK', approved: 'Erledigt', completed: 'Erledigt', not_my_turn: c.turn ? c.turn + ' ist dran' : 'Nicht dran', completed_by_other: 'Schon erledigt', missed: 'Verpasst' }[c.st] || c.st;
  }
  /* mdi-Icon der Aufgabe auf die eigenen Strich-Icons abbilden */
  _choIco(c) {
    const s = (c.icon + ' ' + c.name).toLowerCase();
    const M = [[/bed|bett/, 'bed'], [/dish|spül/, 'dishwasher'], [/silverware|tisch decken|fork/, 'cook'], [/table|tisch/, 'table'], [/trash|müll/, 'trash'], [/water|gieß|pflanz/, 'flower'], [/tooth|zähne/, 'sparkle'], [/basket|wäsche/, 'washer'], [/toy|brick|spielzeug/, 'brick'], [/bag|ranzen|schule/, 'backpack'], [/book|hausaufgab/, 'list'], [/broom|aufräum|zimmer/, 'broom'], [/dog|gassi|hund/, 'shoe'], [/vacuum|saug/, 'vacuum']];
    return (M.find(m => m[0].test(s)) || [0, 'check'])[1];
  }
  _rwIco(r) {
    const s = (r.icon + ' ' + r.name).toLowerCase();
    const M = [[/cellphone|tablet|handy|bildschirm/, 'phone'], [/ice|eis|süß|candy/, 'heart'], [/food|essen/, 'cook'], [/movie|film/, 'tv'], [/night|bett/, 'moon'], [/piggy|geld|€/, 'cart'], [/ticket|ausflug|kino/, 'star']];
    return (M.find(m => m[0].test(s)) || [0, 'sparkle'])[1];
  }
  _rwHtml(u, busy) {
    if (!u.rw.length) return '';
    const card = r => {
      const have = u.pts ?? 0, ok = have >= r.cost, pct = r.cost ? Math.min(100, Math.round(100 * have / r.cost)) : 100;
      let act;
      if (r.wait) act = `<div class="rwda"><button class="chb no" data-act="chono" data-e="${esc(r.no || '')}" aria-label="${esc(r.name)} ablehnen" ${busy ? 'disabled' : ''}>${ic('close', 16)}</button><button class="chb ok" data-act="rwok" data-e="${esc(r.ok || '')}" ${busy ? 'disabled' : ''}>${ic('check', 16)} OK</button></div>`;
      else if (ok && r.claim) act = `<button class="chb go${this._choArm === r.claim ? ' arm' : ''}" data-act="rwclaim" data-e="${esc(r.claim)}" data-n="${esc(r.name)}" ${busy ? 'disabled' : ''}>${this._choArm === r.claim ? 'Wirklich einlösen?' : ic('star', 15) + ' Einlösen'}</button>`;
      else act = `<span class="rwdn">noch ${de(r.cost - have, 0)} ⭐</span>`;
      return `<div class="rwd${r.wait ? ' wait' : ok ? ' ok' : ''}"><div class="rwdt"><div class="ico">${ic(this._rwIco(r), 18)}</div><div class="tx"><div class="t">${esc(r.name)}</div><div class="s">${r.wait ? 'Wartet auf OK' : '⭐ ' + de(r.cost, 0)}</div></div></div><div class="rwdb"><i style="width:${pct}%"></i></div>${act}</div>`;
    };
    return `<div class="lab2">BELOHNUNGEN · ⭐ ${u.pts != null ? de(u.pts, 0) : '–'} GESAMMELT</div><div class="rwdg">${u.rw.map(card).join('')}</div>`;
  }
  _choRow() {
    if (!this._choOn() || !this._choOk()) return '';
    const S = this._choSum();
    const sub = S.wait ? `${S.wait} ${S.wait === 1 ? 'wartet' : 'warten'} auf OK` : S.open ? `${S.open} heute offen` : 'Heute alles erledigt';
    const pts = S.U.filter(u => u.pts != null).slice(0, 4).map(u => `${esc(u.name)} ${de(u.pts, 0)}`).join(' · ');
    return `<button class="xr" data-act="cho"><div class="ico" ${S.wait ? 'style="background:rgba(251,191,36,.18);color:#fcd34d"' : ''}>${ic('star', 19)}</div><div><div class="t">Aufgaben &amp; Punkte</div><div class="s">${sub}${pts ? ' · ⭐ ' + pts : ''}</div></div>${S.wait ? '<span class="kdot lk" style="background:#fbbf24;box-shadow:0 0 10px rgba(251,191,36,.6)"></span>' : ''}</button>`;
  }
  _choTb() {
    if (!this._choOn() || !this._choOk()) return '';
    const S = this._choSum();
    return `<button class="tb${S.wait ? ' on' : ''}" data-act="cho" aria-label="Aufgaben und Punkte">${ic('star', 15)}<span>${S.wait ? S.wait + ' warten auf OK' : S.open ? 'Aufgaben · ' + S.open + ' offen' : 'Aufgaben'}</span></button>`;
  }
  _sCho() {
    const head = p => `<div class="grab"></div><div class="sh"><div class="ico">${ic('star', 24)}</div><div><h2>Aufgaben &amp; Punkte</h2><p>${p}</p></div><button class="x" data-act="close">${ic('close', 20)}</button></div>`;
    const S = this._choSum();
    if (!S.U.length) return head('Nicht verfügbar') + '<div class="empty">Keine Personen in ChoreOps gefunden. Ist die Integration geladen?</div>';
    const u = S.U.find(x => x.name === this._choSel) || S.U.find(x => x.wait) || S.U[0];
    const tabs = `<div class="chu">${S.U.map(x => `<button class="${x === u ? 'on' : ''}" data-act="chou" data-u="${esc(x.name)}"><b>${esc(x.name)}</b><span>⭐ ${x.pts != null ? de(x.pts, 0) : '–'}</span>${x.wait ? `<i class="w">${x.wait}</i>` : x.open ? `<i>${x.open}</i>` : ''}</button>`).join('')}</div>`;
    const busy = this._choBusy || '';
    const row = c => {
      const done = this._choDone(c), cl = c.st === 'claimed', late = c.st === 'overdue', off = c.st === 'not_my_turn' || c.st === 'completed_by_other';
      let act = '';
      if (cl) act = `<button class="chb no" data-act="chono" data-e="${esc(c.no || '')}" aria-label="${esc(c.name)} ablehnen" ${busy ? 'disabled' : ''}>${ic('close', 16)}</button><button class="chb ok" data-act="chook" data-e="${esc(c.ok || '')}" ${busy ? 'disabled' : ''}>${ic('check', 16)} OK</button>`;
      else if (!done && !off && c.claim && c.canClaim) act = `<button class="chb go" data-act="choclaim" data-e="${esc(c.claim)}" ${busy ? 'disabled' : ''}>${ic('check', 16)} Erledigt</button>`;
      else if (done) act = `<span class="chd">${ic('check', 16)}</span>`;
      return `<div class="chr${done ? ' dn' : ''}${late ? ' late' : ''}${cl ? ' wait' : ''}${off ? ' off' : ''}"><div class="ico">${ic(this._choIco(c), 18)}</div><div class="tx"><div class="t">${esc(c.name)}</div><div class="s">${esc(this._choLab(c))}</div></div><span class="chp">+${de(c.pts, 0)}</span>${act}</div>`;
    };
    const T = u.ch.filter(c => this._choToday(c)), L = u.ch.filter(c => !T.includes(c) && c.st !== 'not_my_turn' && c.st !== 'completed_by_other'), O = u.ch.filter(c => c.st === 'not_my_turn' || c.st === 'completed_by_other');
    const ord = c => ({ claimed: 0, overdue: 1, due: 2, pending: 3 }[c.st] ?? 5);
    T.sort((a, b) => ord(a) - ord(b) || String(a.due).localeCompare(String(b.due)));
    L.sort((a, b) => String(a.due).localeCompare(String(b.due)));
    const doneT = T.filter(c => this._choDone(c)).length;
    const pen = u.pen.slice().sort((a, b) => (a.points || 0) - (b.points || 0) || String(a.name).localeCompare(String(b.name), 'de'));
    const plus = u.pb.filter(p => /\+/.test(p.name || '')), minus = u.pb.filter(p => /-/.test(p.name || ''));
    const pbt = p => { const v = String(p.name || '').replace(/^\D*/, '').replace(/\.0$/, ''); return `<button data-act="chopt" data-e="${esc(p.eid)}" ${busy ? 'disabled' : ''}>${/-/.test(p.name || '') ? '−' : '+'}${esc(v.replace(/^[-+]/, ''))}</button>`; };
    return head(`${esc(u.name)} · ⭐ ${u.pts != null ? de(u.pts, 0) + ' Punkte' : '–'}${u.paused ? ' · pausiert' : ''}`) + tabs
      + `<div class="lab2">HEUTE · ${doneT} VON ${T.length} ERLEDIGT</div>`
      + (T.length ? `<div class="pzbar chbar"><i style="width:${T.length ? Math.round(100 * doneT / T.length) : 0}%"></i></div>${T.map(row).join('')}` : '<div class="empty sm">Heute nichts zu tun 🎉</div>')
      + (L.length ? `<div class="lab2">DEMNÄCHST · ${L.length}</div>${L.map(row).join('')}` : '')
      + (O.length ? `<div class="lab2">ANDERE SIND DRAN · ${O.length}</div>${O.map(row).join('')}` : '')
      + this._rwHtml(u, busy)
      + (pen.length ? `<div class="lab2">STRAFE GEBEN · zweimal tippen</div><div class="chpen">${pen.map(p => `<button class="${this._choArm === p.eid ? 'arm' : ''}" data-act="chopen" data-e="${esc(p.eid)}" data-n="${esc(p.name)}" ${busy ? 'disabled' : ''}><b>${de(p.points, 0)}</b><span>${this._choArm === p.eid ? 'Wirklich?' : esc(p.name)}</span></button>`).join('')}</div>` : '')
      + (plus.length || minus.length ? `<div class="lab2">PUNKTE VON HAND</div><div class="chpts">${minus.map(pbt).join('')}<span>⭐ ${u.pts != null ? de(u.pts, 0) : '–'}</span>${plus.map(pbt).join('')}</div>` : '')
      + `<div class="card-note">„Erledigt“ meldet die Aufgabe, mit „OK“ gibt es die Punkte. Eingelöste Belohnungen ziehen die Punkte erst nach „OK“ ab. Aufgaben, Strafen und Belohnungen werden in Home Assistant unter ChoreOps verwaltet.</div>`;
  }
  async _choPress(e, msg) {
    if (!e || this._choBusy) return;
    this._choBusy = e; this._renderSheet();
    try { await this._h.callService('button', 'press', { entity_id: e }); if (msg) this._toast(msg); }
    catch (er) { this._toast('Ging nicht: ' + (er?.message || 'Fehler'), 4200); }
    this._choBusy = ''; this._renderSheet();
  }
  _choAct(a, el) {
    const e = el.dataset.e;
    switch (a) {
      case 'cho': this._sheet = { t: 'cho' }; this._choArm = ''; if (el.dataset.u) this._choSel = el.dataset.u; this._renderSheet(); break;
      case 'chou': this._choSel = el.dataset.u; this._choArm = ''; this._renderSheet(); this._sh.scrollTop = 0; break;
      case 'choclaim': this._choPress(e, 'Gemeldet · wartet auf OK'); break;
      case 'chook': this._choPress(e, 'Punkte gutgeschrieben ⭐'); break;
      case 'chono': this._choPress(e, 'Abgelehnt'); break;
      case 'chopt': this._choPress(e); break;
      case 'rwok': this._choPress(e, 'Belohnung genehmigt 🎁'); break;
      case 'rwclaim':
        if (this._choArm !== e) { this._choArm = e; this._renderSheet(); clearTimeout(this._choAt); this._choAt = setTimeout(() => { this._choArm = ''; if (this._sheet?.t === 'cho') this._renderSheet(); }, 3000); break; }
        this._choArm = ''; clearTimeout(this._choAt); this._choPress(e, `${el.dataset.n} eingelöst · wartet auf OK`); break;
      case 'chopen':
        if (this._choArm !== e) { this._choArm = e; this._renderSheet(); clearTimeout(this._choAt); this._choAt = setTimeout(() => { this._choArm = ''; if (this._sheet?.t === 'cho') this._renderSheet(); }, 3000); break; }
        this._choArm = ''; clearTimeout(this._choAt); this._choPress(e, `Strafe: ${el.dataset.n}`); break;
    }
  }
  /* ───────────── pz47: Lichtsteuerung (Integration patrickbrundiers-dev/Lichtsteuerung) ───────────── */
  /* Je Raum legt die Integration sensor.lichtsteuerung_<raum>_status (Zustand + Attribute anwesend, dunkel, modus, manuell …),
     switch …_automatik, switch …_schlafmodus, button …_automatik_zurucksetzen und sensor …_leuchtdauer_heute an.
     Erkannt wird automatisch; der Aurora-Raum passt, wenn <raum> seiner id/seinem Namen entspricht oder damit beginnt
     (Bad → badezimmer). Abweichend: im Raum `ls: '<raum>'` eintragen. Hausweite Aktionen über die Dienste lichtsteuerung.* */
  _lsAll() {
    return this._memo('lsAll', () => {
      const S = this._h.states, out = [];
      for (const k in S) {
        const m = /^sensor\.lichtsteuerung_(.+)_status$/.exec(k); if (!m) continue;
        const g = m[1], x = p => (p in S ? p : null);
        out.push({ slug: g, st: k, auto: x(`switch.lichtsteuerung_${g}_automatik`), sleep: x(`switch.lichtsteuerung_${g}_schlafmodus`), reset: x(`button.lichtsteuerung_${g}_automatik_zurucksetzen`), dur: x(`sensor.lichtsteuerung_${g}_leuchtdauer_heute`), name: String(S[k].attributes?.friendly_name || g).replace(/^Lichtsteuerung\s+/i, '').replace(/\s+Status$/i, '') });
      }
      return out.sort((a, b) => a.name.localeCompare(b.name, 'de'));
    });
  }
  _lsSlug(t) { return String(t || '').toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }
  _ls(r) {
    if (!r || r.ls === false) return null;
    const L = this._lsAll(); if (!L.length) return null;
    if (r.ls) return L.find(x => x.slug === r.ls) || null;
    const ids = [this._lsSlug(r.id), this._lsSlug(r.name)].filter(Boolean);
    return L.find(x => ids.includes(x.slug)) || L.find(x => ids.some(i => i.length >= 3 && (x.slug.startsWith(i) || i.startsWith(x.slug)))) || null;
  }
  _lsRoomOf(x) { return this._c.rooms.find(r => this._ls(r)?.slug === x.slug) || null; }
  _lsInfo(x) {
    const s = this._s(x.st), a = s?.attributes || {}, st = s?.state;
    const M = { deaktiviert: ['Automatik aus', '#94a3b8'], aus: ['Licht aus', '#94a3b8'], an: ['Licht an', '#fbbf24'], gedimmt: ['Gedimmt', '#f59e0b'], manuell: ['Von Hand bedient', '#a78bfa'], abwesend: ['Abwesend', '#60a5fa'], simulation: ['Anwesenheit simuliert', '#5eead4'] };
    const P = { tag: 'Tag', morgen: 'Morgen', abend: 'Abend', nacht: 'Nacht', schlaf: 'Schlaf', tv: 'TV' };
    const ph = v => (v ? P[v] || String(v).charAt(0).toUpperCase() + String(v).slice(1) : '');
    const dur = x.dur ? this._num(x.dur) : null;
    return { ok: !!s && okv(st), st, a, label: (M[st] || [okv(st) ? st : 'Nicht erreichbar'])[0], col: (M[st] || [0, '#94a3b8'])[1], modus: ph(a.modus), phase: ph(a.tagesphase), dur, autoOn: x.auto ? this._val(x.auto) === 'on' : st !== 'deaktiviert', sleepOn: x.sleep ? this._val(x.sleep) === 'on' : !!a.schlafmodus, manual: st === 'manuell' || !!a.manuell };
  }
  _lsDur(h) { if (h == null) return ''; const m = Math.round(h * 60); return m < 60 ? m + ' Min.' : de(h, 1) + ' h'; }
  /* Block im Raumfenster (und auf der Bad-Seite): Status, was die Automatik gerade sieht, Schalter */
  _lsCard(r, bare) {
    const x = this._ls(r); if (!x) return '';
    const I = this._lsInfo(x), a = I.a;
    const chips = [I.modus && ['clock', 'Modus <b>' + esc(I.modus) + '</b>'], [a.anwesend ? 'user' : 'door', a.anwesend ? '<b>anwesend</b>' : 'leer'], [a.dunkel ? 'moon' : 'sun', a.dunkel ? '<b>dunkel</b>' : 'hell'],
      a.tv && ['tv', '<b>TV läuft</b>'], I.sleepOn && ['bed', '<b>Schlafmodus</b>'], a.nachtpfad_aktiv && ['moon', '<b>Nachtlicht</b>'], a.ausschalt_timer_aktiv && ['clock', '<b>schaltet gleich aus</b>'], a.laenger_anwesend && ['user', 'länger da']].filter(Boolean)
      .map(c => `<span class="chip">${ic(c[0], 14)}${c[1]}</span>`).join('');
    const sub = [I.dur != null ? 'heute ' + this._lsDur(I.dur) + ' an' : '', a.letzte_aktion ? 'zuletzt: ' + esc(a.letzte_aktion) : ''].filter(Boolean).join(' · ');
    const btn = (on, act, e, icon, txt, extra = '') => e ? `<button class="qb ${on ? 'on' : ''}" data-act="${act}" data-e="${e}"${extra}>${ic(icon, 14)}${txt}</button>` : '';
    return `${bare ? '' : '<div class="lab2">LICHT-AUTOMATIK</div>'}<div class="lsx" style="--lsc:${I.col}">
      <div class="vr"><div class="ico">${ic('bulb', 19)}</div><div><div class="t">${esc(I.label)}</div><div class="s">${sub || 'Lichtsteuerung ' + esc(x.name)}</div></div><div class="m">${I.manual ? '✋' : I.autoOn ? 'Auto' : 'Aus'}<small>Lichtsteuerung</small></div></div>
      ${I.ok ? `<div class="chips">${chips}</div>` : ''}
      <div class="lsb">${btn(I.autoOn, 'toggle', x.auto, 'power', 'Automatik')}${btn(I.sleepOn, 'toggle', x.sleep, 'bed', 'Schlafmodus')}${I.manual ? btn(false, 'press', x.reset, 'refresh', 'Manuell beenden', ' data-msg="Automatik übernimmt wieder"') : ''}</div></div>`;
  }
  _lsHouseE() { const e = this._c.lightCtl?.house || 'input_select.hausmodus'; return this._s(e) ? e : null; }
  /* Block im Lichter-Fenster: hausweite Aktionen, Hausmodus, alle Räume der Lichtsteuerung */
  _lsHouse() {
    const L = this._lsAll(); if (!L.length) return '';
    const he = this._lsHouseE(), hm = he ? this._val(he) : null, anyMan = L.some(x => this._lsInfo(x).manual);
    const b = (m, icon, txt, cls = '') => `<button class="qb ${cls}" data-act="ls" data-m="${m}">${ic(icon, 14)}${txt}</button>`;
    const rows = L.map(x => {
      const I = this._lsInfo(x), r = this._lsRoomOf(x);
      return `<div class="vr ${r ? 'tap' : ''}" style="--lsc:${I.col}" ${r ? `data-act="room" data-room="${r.id}"` : ''}><div class="ico lsi">${ic(r?.icon || 'bulb', 19)}</div><div><div class="t">${esc(r?.name || x.name)}</div><div class="s">${esc(I.label)}${I.modus ? ' · ' + esc(I.modus) : ''}${I.a.anwesend ? ' · anwesend' : ''}${I.sleepOn ? ' · Schlafmodus' : ''}</div></div><div class="m">${I.dur != null ? this._lsDur(I.dur) : ''}<small>${I.manual ? 'von Hand' : I.autoOn ? 'Automatik' : 'Automatik aus'}</small></div></div>`;
    }).join('');
    return `<div class="lab2">LICHT-AUTOMATIK</div>
      ${he ? `<div class="seg wide lsm">${(this._attr(he, 'options') || []).map(o => `<button class="${o === hm ? 'on' : ''}" data-act="lsmode" data-e="${he}" data-m="${esc(o)}">${esc(String(o).trim())}</button>`).join('')}</div>` : ''}
      <div class="lsb">${b('night', 'moon', 'Gute Nacht')}${b('morning', 'sun', 'Guten Morgen')}${b('on', 'power', 'Automatik an')}${b('off', 'close', this._lsArm ? 'Sicher? Alle aus' : 'Automatik aus', this._lsArm ? 'on' : '')}${anyMan ? b('reset', 'refresh', 'Manuell überall beenden') : ''}</div>
      ${rows}`;
  }
  _lsAct(m) {
    const h = this._h;
    if (m === 'off' && !this._lsArm) { this._lsArm = true; this._renderSheet(); clearTimeout(this._lsAt); this._lsAt = setTimeout(() => { this._lsArm = false; if (this._sheet) this._renderSheet(); }, 3000); return; }
    this._lsArm = false; clearTimeout(this._lsAt);
    const A = { night: ['set_sleep_mode', { sleep: true }, 'Gute Nacht 🌙 · Schlafmodus in allen Räumen'], morning: ['set_sleep_mode', { sleep: false }, 'Guten Morgen ☀️ · Schlafmodus aus'], on: ['set_enabled', { enabled: true }, 'Licht-Automatik überall an'], off: ['set_enabled', { enabled: false }, 'Licht-Automatik überall aus'], reset: ['reset', {}, 'Automatik übernimmt wieder überall'] }[m];
    if (!A) return;
    h.callService('lichtsteuerung', A[0], A[1]); this._toast(A[2]); if (this._sheet) this._renderSheet();
  }
  /* ───────────── pz50: „Warum?“ und „Protokoll“ (Dynamische Heizungssteuerung ab 0.21) ─────────────
     Die Integration beantwortet zwei Dienste mit return_response:
       dynamic_heating.why       → { heating, verdict, checks: [{ name, ok: true/false/null, detail }] }
       dynamic_heating.decisions → { room, count, decisions: [{ at, area, mode, text, target, room, outdoor, source }] }
     Das Urteil („Heizt nicht: Fenster – offen“) steht immer im Heizungsfenster; „Warum?“ klappt die Prüfliste auf,
     „Protokoll“ die Entscheidungen der letzten 24 h / 3 / 7 Tage mit Filter nach Bereich. Antworten bleiben eine Minute. */
  _dhPHas() { const S = this._h?.services; return !S || !!S.dynamic_heating?.why; }
  _dhPKey(sid, kind) { const L = this._dhLog || {}; return kind === 'why' ? `why|${sid}` : `log|${sid}|${L.days || 1}|${L.area || ''}`; }
  async _dhPLoad(sid, kind, force) {
    const C = this._dhPc || (this._dhPc = {}), k = this._dhPKey(sid, kind), c = C[k];
    if (c?.busy || (!force && c && Date.now() - c.t < (c.ok ? 6e4 : 3e5))) return;
    C[k] = { ...(c || {}), busy: true, t: c?.t || 0 };
    const L = this._dhLog || {}, data = { entity_id: sid };
    if (kind === 'log') { data.days = L.days || 1; if (L.area) data.area = L.area; }
    let d = null, ok = false;
    try {
      const r = await this._h.callWS({ type: 'call_service', domain: 'dynamic_heating', service: kind === 'why' ? 'why' : 'decisions', service_data: data, return_response: true });
      d = r?.response || {}; ok = true;
    } catch (e) { d = { err: String(e?.message || e?.code || 'unbekannter Fehler') }; }
    C[k] = { t: Date.now(), busy: false, ok, d };
    if (this._sheet?.t === 'heat') this._renderSheet();
  }
  _dhP(sid, kind) { this._dhPLoad(sid, kind); return this._dhPc?.[this._dhPKey(sid, kind)] || null; }
  _dhPAct(a, el) {
    const sh = this._sheet; if (!sh || sh.t !== 'heat') return;
    const r = this._c.rooms.find(x => x.id === sh.id), sid = r?.heat?.status; if (!sid) return;
    if (a === 'dhp') { const m = el.dataset.m; sh.p = sh.p === m ? null : m; if (sh.p) this._dhPLoad(sid, sh.p, true); }
    else if (a === 'dhpre') this._dhPLoad(sid, sh.p || 'why', true);
    else if (a === 'dhpf') {
      const L = this._dhLog || (this._dhLog = {});
      if (el.dataset.k === 'days') L.days = parseFloat(el.dataset.v) || 1; else L.area = el.dataset.v || '';
      this._dhLogN = 40; this._dhPLoad(sid, 'log');
    } else if (a === 'dhpmore') this._dhLogN = (this._dhLogN || 40) + 60;
    this._renderSheet();
  }
  /* kurzes Urteil oben im Heizungsfenster */
  _dhVerdict(sid) {
    if (!this._dhPHas()) return '';
    const w = this._dhP(sid, 'why'), v = w?.ok ? w.d?.verdict : '';
    if (!okv(v) || !v) return '';
    const bad = w.d.heating === false && (w.d.checks || []).some(c => c.ok === false);
    return `<div class="hwhy ${w.d.heating ? 'heat' : bad ? 'bad' : ''}">${ic(w.d.heating ? 'flame' : bad ? 'alert' : 'check', 15)}<span>${esc(String(v))}</span></div>`;
  }
  _dhPanel(sid) {
    if (!this._dhPHas()) return '';
    const p = this._sheet?.p || null;
    const btn = (m, i, l) => `<button class="qb ${p === m ? 'on' : ''}" data-act="dhp" data-m="${m}">${ic(i, 14)}${l}</button>`;
    let body = '';
    if (p) {
      const c = this._dhP(sid, p);
      if (!c || (!c.ok && c.busy)) body = '<div class="sk" style="height:120px"></div>';
      else if (!c.ok) body = `<div class="card-note" style="color:#fb7185">Ging nicht: ${esc(c.d?.err || '')}</div>`;
      else body = p === 'why' ? this._dhWhyHtml(c.d) : this._dhLogHtml(c.d);
      body += `<div class="hbtns"><button class="qb" data-act="dhpre">${ic('refresh', 14)}${p === 'why' ? 'Neu prüfen' : 'Neu laden'}</button></div>`;
    }
    return `<div class="hbtns hwbt">${btn('why', 'search', 'Warum?')}${btn('log', 'list', 'Protokoll')}</div>${p ? `<div class="hwp">${body}</div>` : ''}`;
  }
  _dhWhyHtml(d) {
    const L = Array.isArray(d?.checks) ? d.checks : [];
    if (!L.length) return '<div class="empty">Noch keine Prüfung – die Regelung rechnet gleich.</div>';
    const mk = ok => ok === true ? `<i class="ok">${ic('check', 14)}</i>` : ok === false ? `<i class="no">${ic('close', 14)}</i>` : '<i class="in">·</i>';
    return `<div class="hwl">${L.map(c => `<div class="hwc ${c.ok === false ? 'no' : ''}">${mk(c.ok)}<b>${esc(String(c.name ?? ''))}</b><span>${esc(okv(c.detail) ? String(c.detail) : '')}</span></div>`).join('')}</div>`;
  }
  _dhLogHtml(d) {
    const L = this._dhLog || {}, days = L.days || 1, area = L.area || '';
    const AR = ['Zeitplan', 'Anwesenheit', 'Fenster', 'Wetter', 'Therme', 'Ventile', 'Bedienung', 'Hinweis', 'Störung'];
    const chip = (k, v, l, on) => `<button class="chip ${on ? 'on' : ''}" data-act="dhpf" data-k="${k}" data-v="${esc(String(v))}">${esc(l)}</button>`;
    const f = `<div class="hwf">${[[1, '24 h'], [3, '3 Tage'], [7, '7 Tage']].map(([v, l]) => chip('days', v, l, days === v)).join('')}</div><div class="hwf">${chip('area', '', 'Alle', !area)}${AR.map(a => chip('area', a, a, area === a)).join('')}</div>`;
    const it = Array.isArray(d?.decisions) ? d.decisions : [], n = this._dhLogN || 40;
    if (!it.length) return f + '<div class="empty">Keine Einträge in dieser Zeit.</div>';
    const n1 = (v, s) => { const x = parseFloat(v); return isNaN(x) ? null : s + ' ' + de(x, 1) + ' °C'; };
    let last = '';
    const rows = it.slice(0, n).map(x => {
      const t = new Date(x.at), ok = !isNaN(t), day = ok ? t.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit' }) : '';
      const head = day && day !== last ? `<div class="hwd">${esc(day)}</div>` : ''; if (day) last = day;
      const meta = [okv(x.area) ? x.area : '', n1(x.target, 'Soll'), n1(x.room, 'Raum'), n1(x.outdoor, 'außen'), okv(x.source) ? 'durch ' + x.source : ''].filter(Boolean).map(s => esc(String(s))).join(' · ');
      return `${head}<div class="hwe"><em>${ok ? hhmm(t) : ''}</em><div><div>${esc(okv(x.text) ? String(x.text) : '')}</div>${meta ? `<small>${meta}</small>` : ''}</div></div>`;
    }).join('');
    return f + `<div class="hwl">${rows}</div>` + (it.length > n ? `<div class="hbtns"><button class="qb" data-act="dhpmore">${ic('chevron', 14)}Weitere ${it.length - n}</button></div>` : '');
  }
  /* Hinweise aus den neuen Attributen des Status-Sensors (wenn die Integration sie liefert) */
  _dhNew(a) {
    const out = [], note = (c, s) => `<div class="card-note" style="color:${c}">${esc(s)}</div>`;
    if (a.heating_limit_lifted === 'heat_today') out.push(note('#fbbf24', 'Heizgrenze aufgehoben: „Heute heizen“ ist an'));
    else if (a.heating_limit_lifted === 'cold_snap') out.push(note('#38bdf8', 'Kälteeinbruch – die Heizgrenze gilt gerade nicht'));
    const fr = parseFloat(a.frost_night);
    if (!isNaN(fr)) out.push(note('#38bdf8', `Frostnacht erwartet (${de(fr, 0)} °C) – nachts nur halb abgesenkt`));
    const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? Object.entries(v) : []);
    for (const [k, v] of obj(a.contact_problems)) out.push(note('#fb7185', `Fensterkontakt ${k}: ${v}`));
    for (const [k, v] of obj(a.valve_own_state)) out.push(note('#fb7185', `${this._name(k)} stellt sich selbst: ${v}`));
    return out.join('');
  }
  _facadeTxt(f) { return { n: 'Nord', no: 'Nordost', o: 'Ost', so: 'Südost', s: 'Süd', sw: 'Südwest', w: 'West', nw: 'Nordwest' }[String(f || '').toLowerCase()] || ''; }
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
  /* ───────────── Rendern ───────────── */
  _navHtml() {
    return `<div class="logo"></div>${(WALL_UI && this._pzOn() && this._pzView() ? [...TABS, ['clean', 'Putzplan', 'broom']] : TABS).map(t => `<button class="nb ${this._v === t[0] ? 'on' : ''}" data-act="nav" data-v="${t[0]}">${ic(t[2], 24)}<span class="lab">${t[1]}</span></button>`).join('')}
      <div class="sp"></div>${WALL_UI ? this._xmasMini('xtmn') : ''}${this._lockBtn()}<button class="nb gear" data-act="settings">${ic('cog', 24)}<span class="lab">Einstellungen</span></button>`;
  }
  /* Suchen über alle Entitäten (Lichter, Batterien, Putzplan) laufen pro Zeichenvorgang nur einmal: _memo merkt sich
     ihr Ergebnis, solange _render bzw. _renderSheet läuft, und vergisst es danach wieder. */
  _memo(k, fn) { if (!this._mm) return fn(); return k in this._mm ? this._mm[k] : (this._mm[k] = fn()); }
  _render() { const top = !this._mm; if (top) this._mm = {}; try { this._render0(); } finally { if (top) this._mm = null; } }
  _renderSheet() { const top = !this._mm; if (top) this._mm = {}; try { this._renderSheet0(); } finally { if (top) this._mm = null; } }
  _render0() {
    if (!this._h || !this._built) return;
    this._lastRender = Date.now();
    // Bildschirmschoner offen: nur ihn aktualisieren, das Dashboard dahinter erst beim Beenden neu zeichnen.
    if (this._amb) { this._ambRender(); return; }
    this._applyTheme();
    this._need = new Set();
    const views = { clean: () => this._vClean(), home: () => this._vHome(), rooms: () => this._vRooms(), climate: () => this._vClimate(), bath: () => this._vBath(), weather: () => this._vWeather(), printer: () => this._vPrinter(), radio: () => this._vRadio() };
    this._main.className = this._enter ? 'enter' : '';
    this._rc = (this._rc || 0) + 1;
    if (this._v === 'clean' && !this._pzOn()) this._v = 'home';
    this._morph(this._main, (views[this._v] || views.home)());
    this._morph(this._nav, this._navHtml());
    if (this._sheet) this._renderSheet();
    this._rdrMount();
    this._todSet();
    this._fxKind();
    this._fitHost(); requestAnimationFrame(() => this._fitHost());
    if (this._fitCock) { this._fitCock(); requestAnimationFrame(() => this._fitCock()); }
    if (this._need.size) this._loadHist();
    if (this._v === 'home' || this._v === 'weather') this._loadFc();
    if (this._v === 'weather') { this._loadFcX(); this._wxRestore(); }
    if (this._v === 'home') { this._loadCal(); this._loadSys(); this._loadPower(); }
    this._ambRender();
    if (this._enter && !this._counted) {
      this._counted = true;
      this._countUp();
      clearTimeout(this._et); this._et = setTimeout(() => { this._enter = false; }, 1000);
    }
  }
  /* Aktualisiert das DOM an Ort und Stelle (statt innerHTML zu ersetzen): laufende Animationen
     (Wetter-Icons, Wolken, Regen) starten dadurch bei Datenänderungen nicht jedes Mal neu. */
  _morph(el, html) {
    const t = document.createElement('template'); t.innerHTML = html;
    this._mc(el, t.content);
  }
  _mc(a, b) {
    const ac = a.childNodes, bc = b.childNodes;
    for (let i = 0; i < bc.length; i++) {
      const n = bc[i], o = ac[i];
      if (!o) { a.appendChild(n.cloneNode(true)); continue; }
      if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) { a.replaceChild(n.cloneNode(true), o); continue; }
      if (n.nodeType !== 1) { if (o.nodeValue !== n.nodeValue && !(a._cu > performance.now())) o.nodeValue = n.nodeValue; continue; }
      for (const at of [...o.attributes]) if (!n.hasAttribute(at.name)) o.removeAttribute(at.name);
      for (const at of n.attributes) if (o.getAttribute(at.name) !== at.value) o.setAttribute(at.name, at.value);
      if (o.nodeName === 'INPUT' && o.type !== 'file') { const v = n.getAttribute('value'); if (v != null && o.value !== v && this.shadowRoot.activeElement !== o) o.value = v; }
      if (o.hasAttribute('data-keep')) continue;
      this._mc(o, n);
    }
    while (ac.length > bc.length) a.removeChild(a.lastChild);
  }
  _renderSoon() { clearTimeout(this._rs); this._rs = setTimeout(() => this._render(), 140); }
  _renderSheet0() {
    const st = this._sh.scrollTop;
    if (this._sheet.t === 'sched' && this._schedEl && this._sh.contains(this._schedEl)) { this._schedEl.hass = this._h; this._ov.classList.add('show'); return; }
    const r = this._sheet.t === 'room' ? this._c.rooms.find(x => x.id === this._sheet.id) : null;
    const T = { vroom: () => this._sVRoom(this._sheet.e), persons: () => this._sPersons(), quick: () => this._sQuick(), vent: () => this._sVent(), cal: () => this._sCal(), bat: () => this._sBat(), doors: () => this._sDoors(), sys: () => this._sSys(), waste: () => this._sWaste(), power: () => this._sPower(), sched: () => this._sSched(), set: () => this._sSet(), warn: () => this._sWarn(), radar: () => this._sRadar(), pin: () => this._sPin(), fuel: () => this._sFuel(), plants: () => this._sPlants(), heat: () => this._sHeat(), kid: () => this._sKid(), clean: () => this._sClean(), tv: () => this._sTv(), pzstat: () => this._sPzStat(), music: () => this._sMusic(), radio: () => this._sRadio(), hsf: () => this._sHsf(), shop: () => this._sShop(), cho: () => this._sCho(), nina: () => this._sNina(), hints: () => this._sHints(), fl: () => this._sFl() };
    const qn = this.shadowRoot.getElementById('qname'), qv = qn ? qn.value : null, qf = qn && this.shadowRoot.activeElement === qn;
    const an = this.shadowRoot.getElementById('annq'), av = an ? an.value : null, af = an && this.shadowRoot.activeElement === an;
    const sq = this.shadowRoot.getElementById('shopq'), sv = sq ? sq.value : null, sf = sq && this.shadowRoot.activeElement === sq;
    const pq = this.shadowRoot.getElementById('pzq'), pqf = pq && this.shadowRoot.activeElement === pq, pqs = pq ? pq.selectionStart : 0;
    const html = r ? this._sRoom(r) : (T[this._sheet.t] || (() => this._sLights()))(), key = this._sheet.t + ':' + (this._sheet.id || this._sheet.e || '');
    if (this._shKey === key && this._sh.firstChild) this._morph(this._sh, html); else this._sh.innerHTML = html;
    this._shKey = key;
    if (pqf) { const p2 = this.shadowRoot.getElementById('pzq'); if (p2) { p2.focus(); try { p2.setSelectionRange(pqs, pqs); } catch (x) { } } }
    if (qv != null) { const n2 = this.shadowRoot.getElementById('qname'); if (n2) { n2.value = qv; if (qf) n2.focus(); } }
    if (av != null) { const a2 = this.shadowRoot.getElementById('annq'); if (a2 && a2 !== an) { a2.value = av; if (af) a2.focus(); } }
    if (sv != null) { const s2 = this.shadowRoot.getElementById('shopq'); if (s2 && s2 !== sq) { s2.value = sv; if (sf) s2.focus(); } }
    if (this._sheet.t === 'sched') this._mountSched();
    this._sh.scrollTop = st;
    this._ov.classList.toggle('rdfull', this._sheet.t === 'radar'); this._ov.classList.add('show');
    this._rdrMount();
    if (this._need.size) this._loadHist();
  }
  _closeSheet() { this._sheet = null; this._hnOpen = false; this._shKey = null; this._schedEl = null; this._armed = false; this._ov.classList.remove('show', 'rdfull'); this._rdrMount(); }
  _todSet() {
    const s = this._s(this._c.sun), el = s?.attributes?.elevation;
    let t;
    if (el != null) t = el > 8 ? 'day' : el > -6 ? 'dusk' : 'night';
    else { const h = new Date().getHours(); t = h >= 8 && h < 18 ? 'day' : (h >= 6 && h < 8) || (h >= 18 && h < 21) ? 'dusk' : 'night'; }
    this._app.dataset.tod = t;
    this._fullyApply();
  }
  _clockTick() {
    const nt = WALL_UI ? this._inNight() : null, vis = document.visibilityState === 'visible' && this.getClientRects().length > 0;
    if (this._amb) { if (this._ambBy === 'night' && !nt) this._ambOff(); else { const s = this._clockStr(); if (this._ambClk !== s) { this._ambClk = s; this._ambRender(); } } }
    else if (nt && vis && Date.now() - this._lastAct > nt.after * 6e4) { this._ambOn(); this._ambBy = 'night'; }
    else if (WALL_UI && this._ambMin() > 0 && Date.now() - this._lastAct > this._ambMin() * 6e4 && vis) { this._ambOn(); this._ambBy = 'day'; }
    this._tmrTick();
    const el = this.shadowRoot?.getElementById('clk');
    if (!el) return;
    const s = this._clockStr();
    if (el._last !== s) { el._last = s; el.innerHTML = s; this.shadowRoot.querySelectorAll('.bsn').forEach(b => { b.textContent = this._sinceMin(+b.dataset.t); }); }
  }
  _countUp() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this._main.querySelectorAll('[data-count]').forEach(el => {
      const to = parseFloat(el.dataset.count), d = parseInt(el.dataset.d || '0', 10), node = el.firstChild;
      if (isNaN(to) || !node || node.nodeType !== 3) return;
      const t0 = performance.now(); el._cu = t0 + 850;
      const step = t => {
        const p = clamp((t - t0) / 800, 0, 1), e = 1 - Math.pow(1 - p, 3);
        node.nodeValue = de(to * e, d);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  /* Hintergrund/Navigation bis zur echten Fensterunterkante ziehen (HA-Kopfzeile ist im Kiosk-Modus weg, --header-height bleibt aber gesetzt) */
  _fitHost() {
    if (!this._fhR) { this._fhR = 1; addEventListener('resize', () => this._fitHost()); }
    const t = this.getBoundingClientRect().top, ih = window.innerHeight || document.documentElement.clientHeight;
    if (!(ih > 0) || t < 0 || t > ih / 2) return;
    this.style.setProperty('--hmin', Math.floor(ih - t) + 'px');
  }
  _toast(msg, ms = 2200, a) {
    this._tst.textContent = msg; this._tst.classList.add('show');
    if (a) { this._tst.dataset.act = a.act; this._tst.dataset.e = a.e; this._tst.classList.add('tap'); } else { delete this._tst.dataset.act; delete this._tst.dataset.e; this._tst.classList.remove('tap'); }
    clearTimeout(this._tt); this._tt = setTimeout(() => this._tst.classList.remove('show'), ms);
  }

  /* ───────────── Interaktion ───────────── */
  _events(root) {
    root.addEventListener('click', ev => {
      if (Date.now() < (this._swallow || 0)) { ev.stopPropagation(); ev.preventDefault(); return; }
      if (this._skip) { this._skip = false; return; }
      if (ev.target === this._ov) return this._closeSheet();
      const el = ev.target.closest('[data-act]');
      if (!el || el.dataset.act === 'bright') return;
      this._act(el);
    });
    root.addEventListener('pointerdown', ev => {
      if (ev.target.closest('input')) { this._busy = true; return; }
      const el = ev.target.closest('[data-hold]');
      if (!el) return;
      clearTimeout(this._ht);
      this._ht = setTimeout(() => { this._skip = true; this._more(el.dataset.e); }, 520);
    });
    const cancel = () => clearTimeout(this._ht);
    root.addEventListener('pointerup', cancel); root.addEventListener('pointerleave', cancel); root.addEventListener('pointercancel', cancel);
    root.addEventListener('pointermove', ev => {
      const c = ev.target.closest && ev.target.closest('.c');
      if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); c.style.setProperty('--my', (ev.clientY - r.top) + 'px'); }
      if (this._ht && Math.abs(ev.movementX) + Math.abs(ev.movementY) > 6) cancel();
    });
    root.addEventListener('input', ev => {
      if (ev.target.id === 'dzq') { this._dzQ = ev.target.value; return; }
      if (ev.target.id === 'pzq') { const st = this._pzSt(); if (st) { st.q = ev.target.value; this._pzRefresh(); } return; }
      const el = ev.target.closest('input[data-act="bright"],input[data-act="vol"],input[data-act="rdvol"]');
      if (el) { el.style.setProperty('--v', el.value + '%'); if (el.dataset.act === 'vol' && el.nextElementSibling) el.nextElementSibling.textContent = el.value + ' %'; }
    });
    root.addEventListener('change', ev => {
      const el = ev.target.closest('input[data-act="bright"],input[data-act="vol"],input[data-act="rdvol"]');
      if (!el) return;
      if (el.dataset.act === 'vol') this._h.callService('media_player', 'volume_set', { entity_id: el.dataset.e, volume_level: parseInt(el.value, 10) / 100 });
      else if (el.dataset.act === 'rdvol') this._rdVol(parseInt(el.value, 10));
      else this._h.callService('light', 'turn_on', { entity_id: el.dataset.e, brightness_pct: parseInt(el.value, 10) });
      this._busy = false;
      if (this._dirty) { this._dirty = false; this._sig = ''; this._tick(); }
    });
    root.addEventListener('pointerdown', ev => this._wxPtr(ev, 'd')); root.addEventListener('pointermove', ev => this._wxPtr(ev, 'm'));
    root.addEventListener('pointerup', ev => { this._wxPtr(ev, 'u'); });
    root.addEventListener('pointercancel', ev => this._wxPtr(ev, 'u'));
    root.addEventListener('pointerup', () => {
      if (this._busy) setTimeout(() => { this._busy = false; if (this._dirty) { this._dirty = false; this._sig = ''; this._tick(); } }, 250);
    });
    let sw = null;
    root.addEventListener('touchstart', ev => {
      const r = ev.target.closest && ev.target.closest('[data-sw]');
      if (!r || ev.touches.length !== 1 || ev.target.closest('button')) { sw = null; return; }
      sw = { r, x: ev.touches[0].clientX, y: ev.touches[0].clientY, dx: 0, on: false };
    }, { passive: true });
    root.addEventListener('touchmove', ev => {
      if (!sw) return;
      const t = ev.touches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y;
      if (!sw.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { sw = null; return; } if (dx > 14 && dx > Math.abs(dy) * 1.5) sw.on = true; else return; }
      sw.dx = Math.max(0, dx); sw.r.classList.add('swp'); sw.r.style.transform = `translateX(${Math.min(sw.dx, 160)}px)`; sw.r.style.setProperty('--sw', Math.min(1, sw.dx / 110));
    }, { passive: true });
    const swEnd = () => {
      if (!sw) return; const { r, dx, on } = sw; sw = null; if (!on) return;
      this._swallow = Date.now() + 350; r.classList.remove('swp'); r.style.transform = ''; r.style.removeProperty('--sw');
      if (dx > 110) this._pzDone(r.dataset.sw);
    };
    root.addEventListener('touchend', swEnd); root.addEventListener('touchcancel', swEnd);
    root.addEventListener('keydown', ev => {
      if (ev.key === 'Escape') this._closeSheet();
      else if (ev.key === 'Enter' && ev.target.id === 'annq') { ev.preventDefault(); this._annSend(); }
      else if (ev.key === 'Enter' && ev.target.id === 'shopq') { ev.preventDefault(); this._shopInput(); }
      else if (ev.key === 'Enter' && ev.target.id === 'dzq') { ev.preventDefault(); ev.target.blur(); this._dzSearch(); }
      else if (ev.key === 'Enter' && /^rd[ncgjzk]$/.test(ev.target.id)) { ev.preventDefault(); this._rdSave(); }
    });
    root.addEventListener('contextmenu', ev => { if (ev.target.closest && ev.target.closest('[data-hold]')) ev.preventDefault(); });
  }
  _more(e) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: e }, bubbles: true, composed: true })); }
  _act(el) {
    const a = el.dataset.act, e = el.dataset.e, h = this._h;
    switch (a) {
      case 'nav': this._v = el.dataset.v; this._enter = true; this._counted = false; this._closeSheet(); this._render(); this.scrollIntoView?.({ block: 'start' }); break;
      case 'room': this._sheet = { t: 'room', id: el.dataset.room }; this._renderSheet(); break;
      case 'lights': this._sheet = { t: 'lights' }; this._renderSheet(); break;
      case 'vent': this._sheet = { t: 'vent' }; this._renderSheet(); break;
      case 'vroom': this._sheet = e ? { t: 'vroom', e } : { t: 'vent' }; this._renderSheet(); break;
      case 'vx': this._vx = !this._vx; this._renderSheet(); break;
      case 'persons': this._sheet = { t: 'persons' }; this._renderSheet(); break;
      case 'prange': this._pwr = parseInt(el.dataset.n, 10) || 0; this._renderSheet(); break;
      case 'qedit': this._sheet = { t: 'quick' }; this._renderSheet(); break;
      case 'qmove': { const l = this._quickList().slice(), i = +el.dataset.i, j = i + +el.dataset.d; if (j >= 0 && j < l.length) { [l[i], l[j]] = [l[j], l[i]]; this._quickSave(l); this._sig = ''; this._renderSheet(); this._render(); } break; }
      case 'qfil': if (this._sheet) { this._sheet.qf = e; this._renderSheet(); } break;
      case 'bandis': (this._banDis = this._banDis || {})[el.dataset.id] = Date.now(); this._sig = ''; this._render(); break;
      case 'qdel': { const l = this._quickList().slice(); l.splice(+el.dataset.i, 1); this._quickSave(l); this._sig = ''; this._renderSheet(); this._render(); break; }
      case 'qadd': { const l = this._quickList().slice(); if (!l.some(x => x[0] === e)) l.push([e, e.startsWith('builtin:') ? 'Gute Nacht' : this._name(e), this._qIcon(e)]); this._quickSave(l); this._sig = ''; this._renderSheet(); this._render(); break; }
      case 'qreset': try { localStorage.removeItem('home-aurora-quick'); } catch (er) { /* ok */ } this._sig = ''; this._renderSheet(); this._render(); this._toast('Standard wiederhergestellt'); break;
      case 'qsave': this._sceneSave(); break;
      case 'fanpct': h.callService('fan', 'set_percentage', { entity_id: e, percentage: parseInt(el.dataset.p, 10) }); break;
      case 'preset': h.callService('fan', 'set_preset_mode', { entity_id: e, preset_mode: el.dataset.m }); break;
      case 'hum': { const hs = this._s(e); if (hs) h.callService('humidifier', 'set_humidity', { entity_id: e, humidity: clamp((hs.attributes.humidity || 50) + parseInt(el.dataset.d, 10), hs.attributes.min_humidity ?? 20, hs.attributes.max_humidity ?? 80) }); break; }
      case 'bat': this._sheet = { t: 'bat' }; this._renderSheet(); break;
      case 'doors': this._sheet = { t: 'doors' }; this._renderSheet(); break;
      case 'waste': this._sheet = { t: 'waste' }; this._renderSheet(); break;
      case 'fuel': this._sheet = { t: 'fuel' }; this._renderSheet(); break;
      case 'plants': this._sheet = { t: 'plants' }; this._renderSheet(); break;
      case 'heat': this._sheet = { t: 'heat', id: el.dataset.room }; this._renderSheet(); break;
      case 'settemp': h.callService('climate', 'set_temperature', { entity_id: e, temperature: parseFloat(el.dataset.v) }); break;
      case 'cpreset': h.callService('climate', 'set_preset_mode', { entity_id: e, preset_mode: el.dataset.m }); break;
      case 'chvac': h.callService('climate', 'set_hvac_mode', { entity_id: e, hvac_mode: el.dataset.m }); break;
      case 'dhp': case 'dhpre': case 'dhpf': case 'dhpmore': this._dhPAct(a, el); break;
      case 'dhmode': this._dhSet(this._c.rooms.find(r => r.id === el.dataset.room), el.dataset.m); break;
      case 'selopt': h.callService('select', 'select_option', { entity_id: e, option: el.dataset.v }); if (el.dataset.t) this._toast(el.dataset.t); break;
      case 'numstep': {
        const n = this._s(e); if (!n) break;
        const x = n.attributes, st = parseFloat(x.step) || 0.5, v = clamp(Math.round(((parseFloat(n.state) || 0) + parseFloat(el.dataset.d)) / st) * st, x.min ?? -Infinity, x.max ?? Infinity);
        h.callService('number', 'set_value', { entity_id: e, value: Math.round(v * 100) / 100 }); break;
      }
      case 'maps': { const u = `https://www.google.com/maps/dir/?api=1&destination=${el.dataset.lat},${el.dataset.lon}`; try { window.open(u, '_blank', 'noopener'); } catch (er) { /* ok */ } break; }
      case 'tbright': {
        const T = this._c.tablet, b = this._s(T.brightness); if (!b) break;
        const mx = parseFloat(b.attributes.max) || 255, cur = parseFloat(b.state) || 0;
        const v = el.dataset.v != null ? +el.dataset.v : clamp(Math.round(cur + mx * parseFloat(el.dataset.d) / 100), parseFloat(b.attributes.min) || 1, mx);
        h.callService('number', 'set_value', { entity_id: T.brightness, value: v }); break;
      }
      case 'tauto': h.callService('automation', el.dataset.m === 'on' ? 'turn_on' : 'turn_off', { entity_id: this._c.tablet.auto }); this._toast(el.dataset.m === 'on' ? 'Helligkeit wieder automatisch' : 'Helligkeit bleibt wie eingestellt'); break;
      case 'fuauto': this._fuPref = el.dataset.m; try { localStorage.setItem('home-aurora-fully', el.dataset.m); } catch (er) { /* ok */ } this._fuLast = null; this._fullyApply(true); this._renderSheet(); break;
      case 'fuelk': this._fuelK = el.dataset.k; this._renderSheet(); break;
      case 'sys': this._sheet = { t: 'sys' }; this._renderSheet(); this._loadSys(true); break;
      case 'power': this._sheet = { t: 'power' }; this._renderSheet(); this._loadPower(true); break;
      case 'sched': this._sheet = { t: 'sched' }; this._renderSheet(); break;
      case 'schedtab': this._schedTab = el.dataset.m; this._renderSheet(); break;
      case 'rdplay': case 'rdsel': case 'rdpower': case 'rdqv': case 'rdedit': case 'rdpick': case 'rdsave': case 'rddel': case 'rdtab': case 'rdprev': case 'rdnext': case 'hscat': case 'hsopen': case 'hsrnd': case 'hsplay': case 'hsold': case 'hsmore': case 'hsre': this._rdAct(a, el); break;
      case 'dzplay': case 'dzsearch': case 'dztype': this._dzAct(a, el); break;
      case 'music': this._sheet = { t: 'music' }; this._renderSheet(); break;
      case 'shop': case 'shoptab': case 'shopadd': case 'shopq': case 'shopdone': case 'shopundo': case 'shopall': case 'shopclr': case 'rcpsel': case 'rcpserv': case 'rcpone': case 'rcpall': this._shopAct(a, el); break;
      case 'cho': case 'chou': case 'choclaim': case 'chook': case 'chono': case 'chopt': case 'chopen': case 'rwok': case 'rwclaim': this._choAct(a, el); break;
      case 'annt': this._annT = el.dataset.i; this._renderSheet(); break;
      case 'annph': { const p = (this._c.music?.phrases || [])[+el.dataset.i], inp = this.shadowRoot.getElementById('annq'); if (p && inp) { inp.value = p; inp.focus(); } break; }
      case 'annsend': this._annSend(); break;
      case 'settings': this._sheet = { t: 'set' }; this._renderSheet(); break;
      case 'quick': this._quickRun(e); break;
      case 'theme': this._themePref = el.dataset.m; try { localStorage.setItem('home-aurora-theme', el.dataset.m); } catch (er) { /* ok */ } this._render(); break;
      case 'pzshow': this._pzsPref = el.dataset.m; try { localStorage.setItem('home-aurora-pzshow', el.dataset.m); } catch (er) { /* ok */ } if (el.dataset.m === '0' && this._v === 'clean') this._v = 'home'; this._sig = ''; this._render(); this._renderSheet(); break;
      case 'shopshow': this._shsPref = el.dataset.m; try { localStorage.setItem('home-aurora-shopshow', el.dataset.m); } catch (er) { /* ok */ } this._sig = ''; this._render(); this._renderSheet(); break;
      case 'xmas': this._xmPref = el.dataset.m === 'auto' ? null : el.dataset.m; try { if (el.dataset.m === 'auto') localStorage.removeItem('home-aurora-xmas'); else localStorage.setItem('home-aurora-xmas', el.dataset.m); } catch (er) { /* ok */ } this._fx = { kind: '', p: [] }; this._sig = ''; this._render(); this._renderSheet(); break;
      case 'choshow': this._chsPref = el.dataset.m; try { localStorage.setItem('home-aurora-choshow', el.dataset.m); } catch (er) { /* ok */ } this._sig = ''; this._render(); this._renderSheet(); break;
      case 'pzview': this._pzvPref = el.dataset.m; try { localStorage.setItem('home-aurora-pzview', el.dataset.m); } catch (er) { /* ok */ } if (el.dataset.m === '0' && this._v === 'clean') this._v = 'home'; this._sig = ''; this._render(); this._renderSheet(); break;
      case 'ambnight': this._nightPref = el.dataset.m; try { localStorage.setItem('home-aurora-ambnight', el.dataset.m); } catch (er) { /* ok */ } this._renderSheet(); break;
      case 'ambafter': this._ambPref = el.dataset.m; try { localStorage.setItem('home-aurora-amb', el.dataset.m); } catch (er) { /* ok */ } this._lastAct = Date.now(); this._renderSheet(); break;
      case 'ambient': this._closeSheet(); this._ambOn(); break;
      case 'radar': this._sheet = { t: 'radar' }; this._renderSheet(); break;
      case 'rdsrc': this._rdSetSrc(el.dataset.s); break;
      case 'lock': this._lockToggle(); break;
      case 'kid': this._sheet = { t: 'kid', i: parseInt(el.dataset.i, 10) || 0 }; this._renderSheet(); break;
      case 'flk': this._sheet = { t: 'fl', i: parseInt(el.dataset.i, 10) || 0 }; this._renderSheet(); break;
      case 'nina': this._sheet = { t: 'nina' }; this._renderSheet(); break;
      case 'hints': this._sheet = { t: 'hints' }; this._renderSheet(); break;
      case 'hnmore': this._hnOpen = !this._hnOpen; this._renderSheet(); break;
      case 'fltreset': this._fltReset(el.dataset.e); break;
      case 'pz': if (!this._pzOn()) break; if (!this._pzView()) { this._sheet = { t: 'clean' }; this._renderSheet(); break; } this._v = 'clean'; this._enter = true; this._counted = false; this._closeSheet(); this._render(); this.scrollIntoView?.({ block: 'start' }); break;
      case 'pzf': { const st = this._pzSt(); if (st) { st.f = e; st.q = ''; this._pzRefresh(); } break; }
      case 'pzdone': this._pzDone(e); break;
      case 'pzundo': this._pzUndo(e); this._tst.classList.remove('show'); break;
      case 'pzroom': if (this._pzSt()) { this._pzCol = this._pzCol || {}; this._pzCol[el.dataset.id] = el.dataset.c !== '1'; this._pzRefresh(); } break;
      case 'pzstat': this._sheet = { t: 'pzstat' }; this._renderSheet(); this._pzLoadStat(); break;
      case 'pzstatr': this._pzS = null; this._renderSheet(); this._pzLoadStat(true); break;
      case 'pzback': if (this._pzView()) this._closeSheet(); else { this._sheet = { t: 'clean' }; this._renderSheet(); } break;
      case 'pzstart': { const st = this._pzSt(); if (st) { st.cf = true; this._pzRefresh(); } break; }
      case 'pzcancel': { const st = this._pzSt(); if (st) { st.cf = false; this._pzRefresh(); } break; }
      case 'pzgo': this._pzStart(); break;
      case 'tv': this._sheet = { t: 'tv' }; this._renderSheet(); break;
      case 'tvact': this._tvAct(el.dataset.a, el.dataset.e); break;
      case 'kact': this._kidAct(parseInt(el.dataset.i, 10) || 0, el.dataset.a); break;
      case 'pk': this._pinKey(el.dataset.k); break;
      case 'pdel': this._pin = (this._pin || '').slice(0, -1); this._renderSheet(); break;
      case 'warn': this._sheet = { t: 'warn', k: el.dataset.k, i: +el.dataset.i, from: el.dataset.from ?? (this._sheet?.t === 'radar' ? 'radar' : '') }; this._renderSheet(); break;
      case 'mp': h.callService('media_player', el.dataset.s, { entity_id: e }); break;
      case 'calf': this._calOff.has(e) ? this._calOff.delete(e) : this._calOff.add(e); if (this._sheet && this._sheet.t === 'cal') this._renderSheet(); else this._render(); break;
      case 'cal': this._calMode = 'week'; this._calWk = 0; this._calMo = 0; this._calSel = null; this._sheet = { t: 'cal' }; this._renderSheet(); if (!this._cal) this._loadCal(); break;
      case 'calmode': this._calMode = ['list', 'month'].includes(el.dataset.m) ? el.dataset.m : 'week'; this._renderSheet(); break;
      case 'calwk': this._calWk = +el.dataset.n === 0 ? 0 : clamp((this._calWk || 0) + +el.dataset.n, 0, 8); this._renderSheet(); break;
      case 'calday': { const k = +el.dataset.d, d = new Date(k), t0 = new Date(); t0.setHours(0, 0, 0, 0); this._calSel = k; this._calMo = Math.max(0, Math.min(2, (d.getFullYear() - t0.getFullYear()) * 12 + d.getMonth() - t0.getMonth())); this._renderSheet(); break; }
      case 'calmo': { const n = +el.dataset.n, t0 = new Date(); t0.setHours(0, 0, 0, 0); this._calMo = n === 0 ? 0 : Math.max(0, Math.min(2, (this._calMo || 0) + n)); this._calSel = n === 0 ? +t0 : null; if (n !== 0) { const f = new Date(t0.getFullYear(), t0.getMonth() + this._calMo, 1); this._calSel = this._calMo === 0 ? +t0 : +f; } this._renderSheet(); break; }
      case 'trsel': this._trI = this._trI === +el.dataset.i ? null : +el.dataset.i; this._render(); break;
      case 'trspan': this._trSpan = +el.dataset.n; this._trI = null; this._render(); break;
      case 'wxspan': this._wxSpan = +el.dataset.n; this._wxSelT = null; this._render(); break;
      case 'bathtab': this._bathTab = el.dataset.m; this._render(); break;
      case 'wxmode': this._wxMode = el.dataset.m; this._enter = true; this._counted = false; this._render(); break;
      case 'pcmd': h.callService(el.dataset.d, el.dataset.s, { entity_id: e }); this._toast(el.dataset.msg || 'Gesendet'); break;
      case 'plant': {
        const pe = this._c.plant.entity, at = this._attr(pe, 'has_time') === false ? 'date' : 'datetime', n = new Date(), z = x => String(x).padStart(2, '0');
        const d = `${n.getFullYear()}-${z(n.getMonth() + 1)}-${z(n.getDate())}`;
        h.callService('input_datetime', 'set_datetime', at === 'date' ? { entity_id: pe, date: d } : { entity_id: pe, datetime: `${d} ${z(n.getHours())}:${z(n.getMinutes())}:${z(n.getSeconds())}` });
        this._toast('Gießen eingetragen 🌱'); break;
      }
      case 'press': h.callService('button', 'press', { entity_id: e }); this._toast(el.dataset.msg || 'Erledigt'); break;
      case 'close': this._closeSheet(); break;
      case 'toggle': h.callService(dom(e), 'toggle', { entity_id: e }); break;
      case 'more': this._more(e); break;
      case 'ls': this._lsAct(el.dataset.m); break;
      case 'lsmode': h.callService('input_select', 'select_option', { entity_id: e, option: el.dataset.m }); this._toast('Hausmodus: ' + String(el.dataset.m).trim()); break;
      case 'room-lights': {
        const I = this._room(this._c.rooms.find(r => r.id === el.dataset.room));
        h.callService('light', I.on.length ? 'turn_off' : 'turn_on', { entity_id: I.lights }); break;
      }
      case 'alloff':
        if (!this._armed) { this._armed = true; this._renderSheet(); clearTimeout(this._at); this._at = setTimeout(() => { this._armed = false; if (this._sheet) this._renderSheet(); }, 3000); }
        else { this._armed = false; clearTimeout(this._at); h.callService('light', 'turn_off', { entity_id: this._lightsOn() }); this._toast('Alle Lichter ausgeschaltet'); }
        break;
      case 'temp': {
        const R = this._dhRoom(e);
        // Dynamische Heizungssteuerung mit Raum-Thermostat: dort einstellen, die Regelung verteilt es auf die Thermostate (Betriebsart „Manuell“)
        const DX = R && this._dh(R), rc = DX?.x?.cl && this._s(DX.x.cl);
        if (rc && okv(rc.state)) {
          // Schrittweite der Thermostate beachten: die Regelung rundet auf deren Raster (z. B. 1 °C im Bad und bei Leonie),
          // ein halbes Grad würde dort wieder auf den alten Wert gerundet. Schnelles Tippen zählt vom zuletzt gesendeten Wert weiter.
          const x = rc.attributes, st = Math.max(0.5, ...DX.trv.map(s => parseFloat(s.attributes.target_temp_step) || 0), parseFloat(x.target_temp_step) || 0);
          const P = this._dhPend?.[R.id], base = P && Date.now() - P.t < 8e3 ? P.v : (x.temperature ?? DX.target ?? 20);
          const nt = clamp(Math.round(base / st) * st + Math.sign(parseFloat(el.dataset.d)) * st, x.min_temp ?? 5, x.max_temp ?? 30);
          (this._dhPend || (this._dhPend = {}))[R.id] = { v: nt, t: Date.now() };
          const pre = DX.on && DX.sel === 'Manuell' ? Promise.resolve() : this._dhSet(R, 'heat', true);
          Promise.resolve(pre).then(() => h.callService('climate', 'set_temperature', { entity_id: rc.entity_id, temperature: nt }));
          break;
        }
        // alle Thermostate des Raums gleich verschieben, damit ihr Abstand zueinander bleibt
        if (R) { for (const cl of this._dh(R).trv) { if (!okv(cl.state)) continue; const x = cl.attributes; h.callService('climate', 'set_temperature', { entity_id: cl.entity_id, temperature: clamp(Math.round(((x.temperature ?? 20) + parseFloat(el.dataset.d)) * 2) / 2, x.min_temp ?? 5, x.max_temp ?? 30) }); } break; }
        const cl = this._s(e); if (!cl) break;
        const cur = cl.attributes.temperature ?? cl.attributes.current_temperature ?? 20;
        const nt = clamp(Math.round((cur + parseFloat(el.dataset.d)) * 2) / 2, cl.attributes.min_temp ?? 5, cl.attributes.max_temp ?? 30);
        h.callService('climate', 'set_temperature', { entity_id: e, temperature: nt }); break;
      }
      case 'hvac': {
        const R = this._dhRoom(e);
        if (R) { const D = this._dh(R); this._dhSet(R, D.mode === 'off' ? (D.kind ? 'auto' : 'heat') : 'off'); break; }
        h.callService('climate', 'set_hvac_mode', { entity_id: e, hvac_mode: this._val(e) === 'off' ? 'heat' : 'off' }); break;
      }
    }
  }
  /* Raum zum Thermostat e (nur der Hauptthermostat steht in data-e) */
  _dhRoom(e) { return this._c.rooms.find(r => r.climate === e && this._s(e)) || null; }
  /* auto: Regelung übernimmt · heat: Manuell (Regelung aus, Thermostate an) · off: Regelung und alle Thermostate aus.
     Regelung = Schalter der Dynamischen Heizungssteuerung bzw. die Advanced-Heating-Control-Automation. */
  _dhSet(r, m, quiet) {
    const D = r && this._dh(r); if (!D) return;
    const h = this._h, ids = D.trv.map(s => s.entity_id);
    // neuere Dynamische Heizungssteuerung: Regelung bleibt an, die Betriebsart sagt Automatik / Manuell / Aus
    if (D.x) {
      const sw = D.sw && this._s(D.sw) && !D.on ? h.callService('switch', 'turn_on', { entity_id: D.sw }) : null;
      const p = Promise.resolve(sw).then(() => h.callService('select', 'select_option', { entity_id: D.x.mode, option: m === 'auto' ? 'Automatik' : m === 'off' ? 'Aus' : 'Manuell' }));
      if (!quiet) this._toast(m === 'auto' ? `${r.name}: Automatik an` : m === 'off' ? `${r.name}: Heizung aus` : `${r.name}: manuelle Steuerung`);
      return p;
    }
    if (D.sw && this._s(D.sw)) h.callService(D.kind === 'ahc' ? 'automation' : 'switch', m === 'auto' ? 'turn_on' : 'turn_off', { entity_id: D.sw });
    if (ids.length && (m === 'off' || D.mode === 'off')) h.callService('climate', 'set_hvac_mode', { entity_id: ids, hvac_mode: m === 'off' ? 'off' : 'heat' });
    this._toast(m === 'auto' ? `${r.name}: Automatik an` : m === 'off' ? `${r.name}: Heizung aus` : D.kind ? `${r.name}: manuelle Steuerung` : `${r.name}: Heizung an`);
  }

  /* ───────────── Hintergrund-Effekte (Regen, Schnee, Sterne, Glühpunkte) ───────────── */
  _fxKind() {
    const c = this._val(this._c.weather), night = this._app.dataset.tod === 'night';
    let k = /rainy|pouring/.test(c || '') ? 'rain' : /snowy|hail/.test(c || '') ? 'snow' : (night || c === 'clear-night') ? 'stars' : 'motes';
    // Weihnachten: statt Glühpunkten und Sternen leiser Schneefall (echter Regen bleibt Regen)
    if (this._xmasOn() && k !== 'rain') k = 'xsnow';
    else if (this._light && k !== 'rain') k = 'none';
    if (k !== this._fx.kind) { this._fx = { kind: k, p: [] }; }
  }
  _fxStart() {
    if (this._fxRaf || this._amb || !this._cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = this._cv, ctx = cv.getContext('2d');
    let last = 0;
    const loop = (ts = performance.now()) => {
      this._fxRaf = requestAnimationFrame(loop);
      if (last && ts - last < 32) return;
      const k = last ? Math.min(3, (ts - last) / 16.7) : 1; last = ts;
      const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
      if (!W || !H) return;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); this._fx.p = []; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const f = this._fx, vh = Math.min(H, 1400);
      if (!f.p.length) {
        const n = { rain: 130, snow: 80, xsnow: 60, stars: 70, motes: 26 }[f.kind] || 0;
        f.p = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * vh, v: .5 + Math.random(), r: Math.random(), a: Math.random() * 6.28 }));
      }
      for (const p of f.p) {
        if (f.kind === 'rain') { p.y += 9 * p.v * k; p.x -= 1.6 * p.v * k; if (p.y > vh) { p.y = -20; p.x = Math.random() * W; } ctx.strokeStyle = `rgba(147,197,253,${.12 + .2 * p.r})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 3, p.y + 14 * p.v); ctx.stroke(); }
        else if (f.kind === 'snow') { p.y += .7 * p.v * k; p.a += .01 * k; p.x += Math.sin(p.a) * .5 * k; if (p.y > vh) { p.y = -6; p.x = Math.random() * W; } ctx.fillStyle = `rgba(255,255,255,${.25 + .4 * p.r})`; ctx.beginPath(); ctx.arc(p.x, p.y, 1 + 2 * p.r, 0, 6.28); ctx.fill(); }
        else if (f.kind === 'xsnow') { p.y += .45 * p.v * k; p.a += .008 * k; p.x += Math.sin(p.a) * .35 * k; if (p.y > vh) { p.y = -6; p.x = Math.random() * W; } ctx.fillStyle = this._light ? `rgba(100,116,139,${.18 + .25 * p.r})` : `rgba(255,250,240,${.18 + .35 * p.r})`; ctx.beginPath(); ctx.arc(p.x, p.y, .8 + 1.8 * p.r, 0, 6.28); ctx.fill(); }
        else if (f.kind === 'stars') { p.a += .02 * p.v * k; ctx.fillStyle = `rgba(255,255,255,${.1 + .5 * Math.abs(Math.sin(p.a))})`; ctx.beginPath(); ctx.arc(p.x, p.y * .6, .6 + 1.2 * p.r, 0, 6.28); ctx.fill(); }
        else { p.y -= .12 * p.v * k; p.x += Math.sin(p.a += .004 * k) * .15 * k; if (p.y < -10) { p.y = vh + 10; p.x = Math.random() * W; } const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 7 + 9 * p.r); g.addColorStop(0, `rgba(180,230,255,${.22 + .2 * p.r})`); g.addColorStop(1, 'rgba(180,230,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, 16, 0, 6.28); ctx.fill(); }
      }
    };
    loop();
  }
  _fxStop() { cancelAnimationFrame(this._fxRaf); this._fxRaf = 0; }
}


/* ───────────── Visueller Editor ───────────── */
const EDITOR_SCHEMA = [
  { name: 'theme', selector: { select: { mode: 'dropdown', options: [{ value: 'dark', label: 'Dunkel' }, { value: 'light', label: 'Hell' }, { value: 'auto', label: 'Automatisch (wie Home Assistant)' }] } } },
  { name: 'ambient_after', selector: { select: { mode: 'dropdown', options: [{ value: 0, label: 'Aus' }, { value: 2, label: 'Nach 2 Minuten' }, { value: 5, label: 'Nach 5 Minuten' }, { value: 10, label: 'Nach 10 Minuten' }, { value: 30, label: 'Nach 30 Minuten' }] } } },
  { name: 'putzplan', selector: { boolean: {} } },
  { name: 'putzplan_view', selector: { boolean: {} } },
  { name: 'einkauf', selector: { boolean: {} } },
  { name: 'weihnachten', selector: { boolean: {} } },
  { name: 'weather', selector: { entity: { domain: 'weather' } } },
  { name: 'persons', selector: { entity: { domain: 'person', multiple: true } } },
  { name: 'radar', selector: { entity: { domain: 'camera' } } },
  { name: 'radarUrl', selector: { text: {} } },
  { name: 'calendarDays', selector: { number: { min: 3, max: 60, mode: 'box' } } },
  { name: 'batteryLow', selector: { number: { min: 5, max: 50, mode: 'box', unit_of_measurement: '%' } } },
];
const EDITOR_LABELS = { theme: 'Design', ambient_after: 'Wandtablet-Modus automatisch starten', weather: 'Wetter-Entität', persons: 'Personen', radar: 'Regenradar-Kamera', radarUrl: 'Adresse der eingebetteten Radar-Karte (optional, sonst WetterOnline für deinen Standort)', putzplan: 'Putzplan anzeigen', putzplan_view: 'Putzplan als eigene Ansicht öffnen (sonst als Fenster)', einkauf: 'Einkaufsliste & Rezepte anzeigen', weihnachten: 'Weihnachts-Design vom 1. Advent bis 6. Januar', calendarDays: 'Termine: Tage voraus', batteryLow: 'Batterie schwach ab' };
class HomeAuroraEditor extends HTMLElement {
  setConfig(c) { this._c = c || {}; this._draw(); }
  set hass(h) { this._h = h; if (this._f) this._f.hass = h; }
  _draw() {
    if (!this._f) {
      this._f = document.createElement('ha-form');
      this._f.computeLabel = s => EDITOR_LABELS[s.name] || s.name;
      this._f.addEventListener('value-changed', ev => {
        ev.stopPropagation();
        this._c = { ...this._c, ...ev.detail.value };
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
      });
      const note = document.createElement('p');
      note.style.cssText = 'font-size:12px;opacity:.7;margin:12px 0 0';
      note.textContent = 'Räume, Kalender, Drucker, Stromgeräte und Schnellaktionen stellst du im YAML-Editor ein (siehe Kommentare in home-aurora.js).';
      this.appendChild(this._f); this.appendChild(note);
    }
    this._f.hass = this._h; this._f.schema = WALL_UI ? EDITOR_SCHEMA : EDITOR_SCHEMA.filter(s => s.name !== 'ambient_after'); this._f.data = { theme: 'dark', ambient_after: 0, putzplan: true, putzplan_view: true, einkauf: true, weihnachten: true, ...this._c };
  }
}
/* ───────────── Home Aurora Wide: Querformat für Tablet & Desktop ───────────── */
const CSSW = `
/* Gerüst: volle Breite, Startseite füllt genau den Bildschirm */
@media (min-width:861px){.app.wide .shell{grid-template-columns:84px minmax(0,1fr)}.app.wide main{max-width:none;padding:16px 20px 16px 4px}.app.wide .vh h1{font-size:28px}}

/* Sparprofil fürs Wandtablet: weniger Unschärfe hinter den Karten, kein Körnungs-Overlay, Hintergrund-Farbflächen
   bewegen sich in kleinen Schritten statt mit 60 Bildern/s (bei der langsamen Drift nicht zu sehen). So muss die
   Glas-Unschärfe der Karten nur noch bei jedem Partikel-Bild (30/s) neu berechnet werden. */
.app.wide .c:not(.sky){backdrop-filter:blur(14px) saturate(140%);-webkit-backdrop-filter:blur(14px) saturate(140%)}
.app.wide .blob{filter:blur(60px);animation-timing-function:steps(240)}.app.wide .b4,.app.wide .grain{display:none}

/* Startseite = Cockpit */
.cock{display:flex;flex-direction:column;gap:12px}
@media (min-width:1200px){.cock{height:var(--cockh,calc(100vh - var(--header-height,0px) - 32px));min-height:620px}}
@supports (height:100dvh){@media (min-width:1200px){.cock{height:var(--cockh,calc(100dvh - var(--header-height,0px) - 32px))}}}
.ctop{display:flex;align-items:center;gap:10px;min-height:40px;flex:none}
.ctop .alerts{margin:0;flex-wrap:nowrap;flex:none}.ctop .qa{margin:0;padding:2px 0;flex:1 1 0;min-width:0;flex-wrap:nowrap;overflow-x:auto;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);padding-right:24px}
.ctop .al,.ctop .qp{flex:none;white-space:nowrap}
/* Viele Hinweise oder schmaler Bildschirm: Hinweise scrollen seitlich statt die Knöpfe rechts aus dem Bild zu schieben;
   unter 1200px (Tablet hochkant) stehen die Hinweise in einer eigenen Zeile */
.ctop .alerts{flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none}.ctop .alerts::-webkit-scrollbar{display:none}
@media (max-width:1199px){.ctop{flex-wrap:wrap}.ctop .alerts{flex:1 1 100%}}
/* bis 1500 px: Platz für Schnellaktionen – Musik/Wandtablet nur als Symbol, Zusatzzeilen bei vielen Hinweisen weg */
@media (max-width:1499px){.ctop .tb:not(.on){padding:9px 11px}.ctop .tb:not(.on) span{display:none}.ctop .alerts.many .al small{display:none}.ctop .qa{min-width:150px}}
.ctop .gap{flex:1}
.ctop .qp.qi{padding-left:11px;padding-right:11px}.ctop .qp.qi span{display:none}
.ctop .alerts.ovf{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent);padding-right:28px}
.ctop .tb{flex:none;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;background:rgba(var(--wh),.07);border:1px solid var(--line);font-size:13px;color:var(--tx2);white-space:nowrap}
.ctop .tb:hover{color:var(--tx);background:rgba(var(--wh),.12)}
.ctop .tb.mus span{max-width:170px;overflow:hidden;text-overflow:ellipsis}.ctop .tb.mus.on{color:#5eead4;border-color:rgba(94,234,212,.4);background:rgba(94,234,212,.12)}
.stg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;flex:none}
.app.wide .stg .st{grid-column:auto;display:grid;grid-template-columns:auto auto minmax(0,1fr);grid-template-areas:"ico num lab" "ico num sub";align-items:center;column-gap:14px;row-gap:1px;min-height:0;padding:12px 16px;border-radius:24px}
.app.wide .st .top{grid-area:ico}.app.wide .st .ico{width:44px;height:44px;border-radius:15px}
.app.wide .st>div:last-child{display:contents}
.app.wide .st .v{grid-area:num;font-size:40px;line-height:1;margin:0}.app.wide .st .v[style]{font-size:24px!important}
.app.wide .st .l{grid-area:lab;align-self:end;margin:0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.app.wide .st .sub{grid-area:sub;align-self:start;margin:0;font-size:11.5px}
.cols{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(270px,.9fr) minmax(0,1.75fr) minmax(270px,.95fr);gap:14px}
.col{display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0}
.col>.c{padding:16px 18px;border-radius:26px}
.col>.grow{flex:1 1 0;min-height:0}
.col>.fix{flex:none}
/* Hero */
.app.wide .hero{min-height:0;flex-direction:column;flex-wrap:nowrap;gap:12px;justify-content:space-between}
.app.wide .hero .hl{min-width:0;flex:1;gap:10px}
.app.wide .clock{font-size:clamp(64px,11vh,116px);line-height:.95}
.app.wide .date{margin-top:6px}.app.wide .sum{margin-top:12px;font-size:14.5px}
.app.wide .hero .pp{margin-top:12px!important}
.app.wide .hero .rings{margin:0 0 4px;justify-content:flex-start}.app.wide .hero .rl{min-width:0;flex:1}
/* Alltag */
.alt{display:grid;grid-template-columns:1fr;gap:8px}
.alt .xr{padding:7px 10px;gap:10px;min-width:0;margin:0}.alt .xr .ico{width:34px;height:34px;border-radius:11px}.alt .xr .t{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.alt .xr .s{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.alt .xr>div:nth-child(2){min-width:0;flex:1}.alt .xr .sw{flex:none}
/* Räume */
.rooms{display:flex;flex-direction:column}
.rooms .h{margin-bottom:10px;flex:none}
.rooms .rg{flex:1;min-height:0;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:10px;overflow:auto;scrollbar-width:none}
.rooms .rg::-webkit-scrollbar{display:none}
.rooms .rm{padding:11px 12px 12px;min-height:0;gap:4px;border-radius:22px;justify-content:space-between}.col>.rooms.grow{flex-grow:1.2}
.rooms .rm .rt{font-size:13.5px}
.rooms .rm .rw,.rooms .rm .rw .ring{width:40px;height:40px}.rooms .rm .rw .ri svg{width:17px;height:17px}
.rooms .rm .rv{font-size:25px;white-space:nowrap}.rooms .rm .rv .u{font-size:.5em}.rooms .rm .rmid{gap:8px;min-width:0}
.rooms .rm .rb{font-size:12px;gap:8px;flex-wrap:wrap}
.rooms .rm .spark,.rooms .rm .sk,.rooms .rm .qb{display:none}
.chartc{display:flex;flex-direction:column}.chartc .h{flex:none;margin-bottom:8px}
/* Wetter */
.app.wide .wxh{min-height:0;gap:10px}
.app.wide .wxh .wtemp{font-size:clamp(46px,7.5vh,68px)}
.app.wide .wxh .mini{margin-top:8px}
.col .c.cal{overflow:hidden}
.col .c.cal .vr,.col .c.cal .ev{margin-bottom:6px}
@media (min-width:1700px){
  .app.wide main{padding:22px 28px 22px 6px}.cock{height:var(--cockh,calc(100vh - var(--header-height,0px) - 44px));gap:16px}
  @supports (height:100dvh){.cock{height:var(--cockh,calc(100dvh - var(--header-height,0px) - 44px))}}
  .cols{gap:18px}.col{gap:18px}.stg{gap:16px}
  .rooms .rg{gap:14px}.rooms .rm{padding:16px 16px 14px}.rooms .rm .rw,.rooms .rm .rw .ring{width:52px;height:52px}.rooms .rm .rv{font-size:32px}.rooms .rm .rt{font-size:15px}.rooms .rm .rb{font-size:13px}
  .app.wide .sum{font-size:16px}.alt .xr .t{font-size:13.5px}
}
@media (max-height:899px),(max-width:1699px){.app.wide .hero .rings{display:none}.app.wide .hero{position:relative}.app.wide .hero .pp{position:absolute;top:3px;right:14px;margin:0!important;flex-wrap:nowrap;gap:6px;z-index:2}.app.wide .hero .pp .pc{padding:0;background:none;border:0;box-shadow:none;min-width:0;gap:0}.app.wide .hero .pp .pc>div:last-child{display:none}.app.wide .hero .pp .pc .av{width:28px;height:28px;font-size:12px;flex:none}}
.col.tight .hero .rings{display:none}.col.tight .hero{position:relative}.col.tight .hero .pp{position:absolute;top:3px;right:14px;margin:0!important;flex-wrap:nowrap;gap:6px;z-index:2}.col.tight .hero .pp .pc{padding:0;background:none;border:0;box-shadow:none;min-width:0;gap:0}.col.tight .hero .pp .pc>div:last-child{display:none}.col.tight .hero .pp .pc .av{width:28px;height:28px;font-size:12px;flex:none}
@media (min-height:940px){.rooms .rm .spark{display:block}}
@media (max-height:959px){.col [data-act=power] .okc{display:none}}
/* Niedrige Tablets (ca. 700–800 px Höhe, z. B. Vollbild-Browser): kompakter, damit nichts abgeschnitten wird */
@media (min-width:1200px) and (max-height:820px){
  .app.wide .clock{font-size:clamp(54px,9.5vh,84px)}
  .app.wide .date{margin-top:2px}.app.wide .sum{margin-top:6px;font-size:13.5px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .app.wide .hero .pp{margin-top:8px!important;flex:none}.app.wide .hero{gap:8px}.col>.c{padding:13px 15px}
  .app.wide .hero .hl{overflow:hidden}
  .alt{gap:5px}.alt .xr{padding:5px 10px}.alt .xr .ico{width:30px;height:30px}
  .rooms .rg{gap:8px}.rooms .rm{padding:8px 10px 9px;gap:2px}.rooms .rm .rb{flex-wrap:wrap;row-gap:1px;gap:6px;font-size:11.5px}
  .rooms .rm .rw,.rooms .rm .rw .ring{width:34px;height:34px}.rooms .rm .rv{font-size:22px}.rooms .rm .rt{font-size:12.5px}
}
/* Raumkacheln nie abschneiden: Infozeile genau eine Zeile hoch, was nicht ganz passt, rutscht unsichtbar in die zweite (Inhalt kommt kompakt und nach Wichtigkeit aus _roomTile), Zeilen mindestens so hoch wie der Inhalt – reicht der Platz nicht, scrollt das Raster */
.rooms .rm .rb{min-width:0;flex-wrap:wrap!important;white-space:nowrap;overflow:hidden;height:16px;row-gap:4px!important;align-content:flex-start}.rooms .rm{overflow:hidden}
@media (min-width:1200px){.rooms .rg{grid-auto-rows:minmax(min-content,1fr)}}
.alt .xr .s{white-space:normal;overflow:visible;text-overflow:clip}
/* Tablet quer, schmaler: zwei Spalten, Seite scrollt */
@media (max-width:1199px){
  .cock{height:auto;min-height:0}.cols{flex:none}.col>.grow,.col>.fix{flex:none}.rooms .rg{grid-auto-rows:auto}.chartc{min-height:300px}
  .cols{grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);align-items:start}
  .col.c3{align-items:flex-start}
  .col.c3{grid-column:1 / -1;flex-direction:row;flex-wrap:wrap}.col.c3>.c{flex:1 1 280px}
  .rooms .rg{overflow:visible}
  .stg{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:860px){
  .cols{grid-template-columns:minmax(0,1fr)}
  .stg{grid-template-columns:repeat(2,minmax(0,1fr))}
  .rooms .rg{grid-template-columns:repeat(2,minmax(0,1fr))}
}
`;

class HomeAuroraWide extends HomeAurora {
  _build() {
    super._build();
    this._app.classList.add('wide');
    const st = document.createElement('style'); st.textContent = CSSW; this.shadowRoot.appendChild(st);
  }
  getCardSize() { return 10; }
  /* Cockpit exakt auf die sichtbare Höhe ziehen (HA-Kopfzeile/Kiosk-Modus berücksichtigt): Abstand zur Fensterkante messen statt --header-height zu raten */
  _fitCock() {
    const el = this._main && this._main.querySelector('.cock'); if (!el) return;
    if (!this._fcR) { this._fcR = 1; addEventListener('resize', () => this._fitCock()); }
    this._fitTop(el);
    const t = el.getBoundingClientRect().top, pb = parseFloat(getComputedStyle(this._main).paddingBottom) || 16, ih = window.innerHeight || document.documentElement.clientHeight;
    if (!(ih > 0) || t > ih) return;
    this.style.setProperty('--cockh', Math.max(620, Math.floor(ih - t - pb)) + 'px');
    this._fitCols(el);
    /* Inhalte, die später nachladen (Termine, Strom, Verlauf), ändern die Kartengrößen: dann neu verteilen */
    const refit = () => { const c = this._main && this._main.querySelector('.cock'); if (c && !this._fitting) this._fitCols(c); };
    if (!this._fro && typeof ResizeObserver === 'function') this._fro = new ResizeObserver(() => { cancelAnimationFrame(this._froF); this._froF = requestAnimationFrame(refit); });
    if (this._fro) for (const c of el.querySelectorAll('.col>.c')) this._fro.observe(c);
    clearTimeout(this._fitT); this._fitT = setTimeout(refit, 700);
  }
  /* Kopfleiste: Schnellaktionen, die nicht ganz hineinpassen, von hinten nach vorn nur als Symbol zeigen (statt halber Chips wie „T…“);
     Hinweise, die seitlich scrollen, rechts weich ausblenden, damit man sieht, dass es weitergeht */
  _fitTop(el) {
    const top = el.querySelector('.ctop'); if (!top) return;
    const qa = top.querySelector('.qa'), al = top.querySelector('.alerts');
    if (qa) {
      const B = [...qa.querySelectorAll('.qp:not(.qe)')];
      B.forEach(b => b.classList.remove('qi'));
      for (let i = B.length - 1; i >= 0 && qa.scrollWidth > qa.clientWidth + 1; i--) B[i].classList.add('qi');
    }
    if (al) al.classList.toggle('ovf', al.scrollWidth > al.clientWidth + 1);
  }
  /* Spalten füllen: optionale Zeilen (.fi, data-fp = Reihenfolge) nur einblenden, solange nichts abgeschnitten wird */
  _fitCols(el) {
    this._fitting = true;
    try { this._fitColsX(el); } finally { this._fitting = false; }
  }
  /* Jede Messung (over) erzwingt ein neues Layout und kostet auf dem Tablet spürbar Zeit. Darum:
     - ändert sich seit der letzten Verteilung nichts (gleiches Rendern, gleiche Größen), wird nichts neu gemessen;
     - die Suche startet bei der zuletzt passenden Zeilenzahl statt jedes Mal bei null (meist 2 Messungen statt eine je Zeile). */
  _fitColsX(el) {
    const cols = [...el.querySelectorAll('.col')];
    const sig = () => `${this._rc}|${innerWidth}x${innerHeight}|` + cols.map(c => c.clientWidth + 'x' + c.clientHeight + '/' + c.scrollHeight + ':' + [...c.children].map(k => k.scrollHeight).join(',')).join(';');
    if (this._fitSig && this._fitSig === sig()) return;
    const prev = this._fitN || (this._fitN = {});
    cols.forEach((col, ci) => {
      const fi = [...col.querySelectorAll('.fi')];
      if (!fi.length && !col.querySelector('.hero')) return;
      const over = () => col.scrollHeight > col.clientHeight + 1 || [...col.children].some(c => c.scrollHeight > c.clientHeight + 1 || [...c.children].some(k => k.clientHeight && k.scrollHeight > k.clientHeight + 1 && getComputedStyle(k).overflowY === 'hidden'));
      const grp = new Map();
      fi.forEach((x, k) => { const g = x.dataset.fg || 'i' + k; if (!grp.has(g)) grp.set(g, { p: +x.dataset.fp || 9, k, el: [] }); grp.get(g).el.push(x); });
      const G = [...grp.values()].sort((a, b) => a.p - b.p || a.k - b.k);
      const show = n => G.forEach((g, i) => g.el.forEach(x => x.classList.toggle('fh', i >= n)));
      /* Ergebnis wie zuvor: so viele Zeilen (in Reihenfolge) wie ohne Abschneiden passen, -1 wenn nicht einmal ohne Zeilen */
      const fill = tight => {
        col.classList.toggle('tight', tight);
        const key = ci + (tight ? 't' : '') + ':' + G.length;
        let n = Math.min(prev[key] ?? 0, G.length);
        show(n);
        if (over()) {
          while (n > 0) { n--; show(n); if (!over()) break; }
          if (n === 0 && over()) { prev[key] = 0; return -1; }
        } else {
          while (n < G.length) { show(n + 1); if (over()) { show(n); break; } n++; }
        }
        prev[key] = n;
        return n;
      };
      /* Hero mit Ringen und Personen bevorzugen; kompakt nur, wenn es sonst nicht passt oder dadurch deutlich mehr Zeilen Platz haben */
      const a = fill(false);
      if (col.querySelector('.hero') && (a < 0 || a < G.length)) { const t = fill(true); if (a >= 0 && t < a + 2) fill(false); }
      for (const m of col.querySelectorAll('.fm')) {
        const n = (+m.dataset.n || 0) + (m.closest('.c')?.querySelectorAll('.fi.fh:not(.ccd)').length || 0);
        m.textContent = n > 0 ? (m.dataset.full ? `+ ${n} weitere` : `+ ${n} weitere · `) : '';
      }
    });
    this._fitSig = sig();
  }
  setConfig(cfg) { super.setConfig({ ambient_night: { from: '23:00', to: '06:00', after: 1 }, ...(cfg || {}) }); }

  _vHome() {
    const { c, L, open, V, VD, w, fc, sentence, mini, xr, sunChip, bathState, bathBusy, bathSub } = this._homeBits();
    const AL = this._alerts(), q = this._quick();
    const nv = VD.rooms.length ? VD.prio.length : V;
    const wxCard = `<div class="c wxh tap fix" style="--i:2;--wglow:${this._wxGlow(w.cond)}" data-act="nav" data-v="weather">
        <div class="wtop"><div><div class="wtemp big" data-count="${w.temp ?? 0}" data-d="1">${de(w.temp)}<small class="u">°C</small></div><div class="wcond">${COND[w.cond] || w.cond}</div></div>${wx(w.cond, 72)}</div>
        <div><div class="chips"><span class="chip">${ic('drop', 14)}<b>${de(w.hum, 0)}</b>%</span><span class="chip">${ic('wind', 14)}<b>${de(w.wind, 0)}</b> ${esc(w.windU)}</span>${w.rain ? `<span class="chip">${ic('rain', 14)}<b>${de(w.rain)}</b> ${esc(w.rainU)}</span>` : ''}${sunChip}</div>${mini ? `<div class="mini">${mini}</div>` : ''}</div></div>`;
    const pz0 = this._pzCard(6, 1, 7), alltag = [...xr.filter(x => !/Heizmodus|data-act="music"|data-act="cho"/.test(x) && !(this._pzCard(6, 2) && /Tanken/.test(x))), this._plantRow(), this._sysRow()].filter(Boolean).slice(0, pz0 ? 3 : 5);
    const cal = this._calCard(7, 1, 8), pow = this._powerCard(8);
    const vh = typeof innerHeight === 'number' ? innerHeight : 800;
    return `<div class="cock">
      <div class="ctop">${AL.length ? `<div class="alerts${AL.length > 2 ? ' many' : ''}">${AL.map(a => this._alertHtml(a)).join('')}</div>` : ''}${q || '<div class="gap"></div>'}
        ${this._choTb()}${this._musicTb()}<button class="tb" data-act="ambient" aria-label="Wandtablet-Modus">${ic('expand', 15)}<span>Wandtablet</span></button></div>
      <div class="stg">
        ${this._stat(1, 'bulb', 'Lichter an', L, L ? 'hot' : '', L ? esc(this._lightsOn().slice(0, 2).map(e => this._name(e)).join(', ')) + (L > 2 ? ' …' : '') : 'Alles aus', 'lights')}
        ${this._stat(2, 'window', 'Fenster offen', open.length, open.length ? 'bad' : 'cool', this._winSub(open), 'doors')}
        ${this._stat(3, 'wind', 'Räume zu lüften', nv, nv ? 'hot' : 'cool', nv ? (VD.prio.slice(0, 2).map(r => esc(r.name)).join(', ') + (VD.prio.length > 2 ? ' …' : '')) : (VD.paused.length ? VD.paused.length + ' später empfohlen' : 'Luft ist gut'), 'vent')}
        ${this._stat(4, 'bath', 'Badezimmer', bathState, bathBusy ? 'bad' : 'cool', bathSub, 'nav', 'data-v="bath"')}
      </div>
      <div class="cols">
        <div class="col c1">
          <div class="c hero grow" style="--i:5"><div class="hl"><div><div class="hello">${this._greet()}</div><div class="clock big" id="clk">${this._clockStr()}</div>
            <div class="date">${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</div><div class="sum">${sentence}</div>${this._xmasMsg()}</div>
            ${this._rings()}<div class="pp">${this._persons()}</div></div></div>
          ${pz0}
          ${alltag.length ? `<div class="c fix" style="--i:6"><div class="alt">${alltag.join('')}</div></div>` : ''}
        </div>
        <div class="col c2">
          <div class="c rooms grow" style="--i:3"><div class="h">${ic('grid', 14)}Räume<span class="r">${c.rooms.length} Räume</span></div><div class="rg">${c.rooms.map((r, i) => this._roomTile(r, true, 4 + i, true)).join('')}</div></div>
          <div class="c chartc grow" style="--i:9"><div class="h">${ic('thermo', 14)}Temperaturen<span class="r">letzte 24 Stunden</span></div>${this._chart(this._tempSeries(false), { h: Math.round(Math.max(120, Math.min(340, vh * 0.255))), dec: 1 })}</div>
        </div>
        <div class="col c3">
          ${wxCard}
          ${cal ? cal.replace('<div class="c" ', '<div class="c cal grow" ') : ''}
          ${pow ? pow.replace('<div class="c ', '<div class="c fix ').replace('<div class="c" ', '<div class="c fix" ') : ''}
        </div>
      </div>
    </div>`;
  }
}

customElements.define('home-aurora-wide-editor', HomeAuroraEditor);

customElements.define('home-aurora-wide', HomeAuroraWide);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'home-aurora-wide', name: 'Home Aurora Wide', description: 'Home Aurora im Querformat für Tablet und Desktop (Cockpit ohne Scrollen)', preview: false });
})();
