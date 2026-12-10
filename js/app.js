/* App del colegiado · DEMO · COF Albacete
   Solo datos de ejemplo. No hay conexión con ningún sistema real. */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const LS = {
  get(k, d) { try { const v = localStorage.getItem("cofdemo_" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("cofdemo_" + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem("cofdemo_" + k); } catch {} }
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- iconos ---------- */
const P = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.7-1.6 2-2.4 3.2-2.4s2.5.8 3.2 2.4"/><path d="M14.5 10h4M14.5 13.5h3"/>',
  receipt: '<path d="M6 3h12v18l-3-1.8L12 21l-3-1.8L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  more: '<circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/>',
  cert: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4"/><path d="M10 12h6M10 15.5h6"/><circle cx="9.5" cy="19" r="0"/>',
  school: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5V16c0 1.2 2.5 2.5 5.5 2.5s5.5-1.3 5.5-2.5v-4.5"/><path d="M21.5 9.5V15"/>',
  news: '<rect x="3" y="4" width="15" height="16" rx="2.5"/><path d="M18 8h2.5a1 1 0 0 1 1 1v8a3 3 0 0 1-3 3"/><path d="M7 8.5h7M7 12h7M7 15.5h4"/>',
  phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  pin: '<path d="M12 21s7-5.6 7-11a7 7 0 0 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
  out: '<path d="M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
  phoneapp: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',
  down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
  send: '<path d="M4 12 20 4l-5 16-3-6.5z"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  share: '<path d="M12 15V3.5M8 7l4-4 4 4"/><path d="M6 10.5H5a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8.5a1 1 0 0 0-1-1h-1"/>',
  plussq: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  dots: '<circle cx="12" cy="5.5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/>',
  book: '<path d="M5 4.5h10a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>'
};
const ic = (n, extra = "") => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ' + extra + ">" + (P[n] || "") + "</svg>";

/* ---------- datos de ejemplo (estáticos) ---------- */
const COLEGIADO = {
  nombre: "Colegiado de ejemplo", num: "99999", farmacia: "Farmacia de ejemplo",
  dir: "Calle de Ejemplo, 0 · Albacete", tel: "600 000 000", mail: "colegiado@ejemplo.invalid",
  alta: "01/01/2015 (ejemplo)", sit: "Ejerciente", iban: "ES00 0000 0000 00 0000000000"
};
const RECIBOS = [
  { id: "REC-EJ-004", concepto: "Cuota colegial · 4.º trimestre 2026", fecha: "Vence 31/12/2026", imp: "XX,XX €", est: "pend" },
  { id: "REC-EJ-003", concepto: "Cuota colegial · 3.er trimestre 2026", fecha: "Pagado 02/10/2026", imp: "XX,XX €", est: "ok" },
  { id: "REC-EJ-002", concepto: "Cuota colegial · 2.º trimestre 2026", fecha: "Pagado 01/07/2026", imp: "XX,XX €", est: "ok" },
  { id: "REC-EJ-001", concepto: "Cuota colegial · 1.er trimestre 2026", fecha: "Pagado 01/04/2026", imp: "XX,XX €", est: "ok" },
  { id: "REC-EJ-000", concepto: "Cuota de ejemplo · devuelta", fecha: "Devuelto 15/01/2026", imp: "XX,XX €", est: "dev" }
];
const CURSOS = [
  { id: "c1", t: "Ejemplo: Atención farmacéutica en dermofarmacia", f: "Mié 13 ene 2027 · 17:00", h: "4 h", m: "Presencial", p: "Plazas: 00" },
  { id: "c2", t: "Ejemplo: Novedades en vacunación y consejo al paciente", f: "Jue 21 ene 2027 · 16:30", h: "3 h", m: "Online en directo", p: "Plazas: 00" },
  { id: "c3", t: "Ejemplo: Protección de datos en la oficina de farmacia", f: "Mar 2 feb 2027 · 17:00", h: "2 h", m: "Online", p: "Plazas: 00" },
  { id: "c4", t: "Ejemplo: Formulación magistral, buenas prácticas", f: "Mié 10 feb 2027 · 16:30", h: "6 h", m: "Presencial", p: "Plazas: 00" }
];
const AVISOS = [
  { t: "Recibo pendiente (ejemplo)", d: "Tienes un recibo de ejemplo pendiente de pago. Es solo una muestra de cómo se verían los avisos.", warn: true, go: "recibos" },
  { t: "Nuevo curso disponible (ejemplo)", d: "Hay formación de ejemplo con inscripción abierta.", go: "formacion" },
  { t: "Aviso del Colegio (ejemplo)", d: "Aquí aparecerían las circulares y comunicados oficiales dirigidos a los colegiados." }
];
const NEWS = Array.isArray(window.COF_NEWS) ? window.COF_NEWS : [];
const CONTACTO = { dir1: "Plaza Constitución, 2", dir2: "02002 Albacete", tel: "967 219 711", mail: "cofalbacete@cofalba.com", web: "https://www.cofalba.com" };

/* ---------- horario real (cofalba.com) ---------- */
const HORARIO = {
  invierno: { nombre: "Invierno · nov–mar", tramos: [[9 * 60, 14 * 60], [16.5 * 60, 19 * 60]], txt: "9:00–14:00 y 16:30–19:00 h" },
  verano: { nombre: "Verano · abr–oct", tramos: [[9 * 60, 14 * 60], [17 * 60, 19.5 * 60]], txt: "9:00–14:00 y 17:00–19:30 h" }
};
function madridNow() {
  const parts = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour12: false, weekday: "short", month: "numeric", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date());
  const g = (t) => parts.find((p) => p.type === t).value;
  const wd = { "lun": 1, "mar": 2, "mié": 3, "jue": 4, "vie": 5, "sáb": 6, "dom": 0 }[g("weekday").replace(".", "").toLowerCase()];
  return { wd, month: +g("month"), min: (+g("hour") % 24) * 60 + +g("minute") };
}
function estado() {
  const n = madridNow();
  const inv = n.month >= 11 || n.month <= 3;
  const h = inv ? HORARIO.invierno : HORARIO.verano;
  const laborable = n.wd >= 1 && n.wd <= 5;
  const abierto = laborable && h.tramos.some(([a, b]) => n.min >= a && n.min < b);
  return { h, inv, abierto, otra: inv ? HORARIO.verano : HORARIO.invierno };
}

/* ---------- navegación ---------- */
const TABS = [["inicio", "Inicio", "home"], ["ficha", "Mi ficha", "id"], ["recibos", "Recibos", "receipt"], ["asistente", "Asistente", "spark"], ["mas", "Más", "more"]];
const SUB = { certificados: "Certificados", formacion: "Formación", noticias: "Noticias", contacto: "Contacto y horario" };
const TITLES = { inicio: "Inicio", ficha: "Mi ficha de colegiado", recibos: "Recibos y cuotas", asistente: "Asistente", mas: "Más", ...SUB };
let cur = null, hasPrev = false, deferredPrompt = null;
const depth = (r) => (SUB[r] ? 1 : 0);
const tabOf = (r) => (SUB[r] ? "mas" : r);
const logged = () => !!LS.get("session", false);
const route = () => (location.hash.replace(/^#\/?/, "") || "inicio").split("?")[0];

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2600);
}
function header(r) {
  const sub = depth(r) === 1;
  const h = $("#hdr");
  h.innerHTML = (sub
    ? '<button class="hbtn" data-act="back" aria-label="Volver">' + ic("back") + "</button>"
    : '<img class="logo" src="icons/icon-192.png" alt="" width="34" height="34">') +
    '<h1>' + esc(TITLES[r] || "") + (r === "inicio" ? '<span class="sub">Colegio de Farmacéuticos de Albacete</span>' : "") + "</h1>" +
    (r === "mas" || sub ? "" : '<button class="hbtn" data-act="guide" aria-label="Cómo instalar la app">' + ic("phoneapp") + "</button>");
}
function tabs(r) {
  const t = tabOf(r);
  $("#tabs").innerHTML = TABS.map(([id, l, i]) => '<button data-go="' + id + '"' + (id === t ? ' aria-current="page"' : "") + ">" + ic(i) + "<span>" + l + "</span></button>").join("");
}
function go(r) { if (location.hash !== "#/" + r) location.hash = "#/" + r; }

function render() {
  const r = route();
  if (!logged()) { showLogin(); return; }
  hideLogin();
  const name = TITLES[r] ? r : "inicio";
  if (name === cur) return;
  const view = $("#view");
  const old = view.querySelector(".page:not(.leaving)");
  const dir = cur === null ? "fade" : depth(name) > depth(cur) ? "fwd" : depth(name) < depth(cur) ? "back" : "fade";
  const page = document.createElement("div");
  page.className = "page in-" + dir;
  page.setAttribute("data-route", name);
  page.innerHTML = SCREENS[name]();
  view.appendChild(page);
  if (old) { old.classList.add("leaving", "out-" + dir); setTimeout(() => old.remove(), 340); }
  header(name); tabs(name);
  document.title = (TITLES[name] || "App") + " · COF Albacete (demo)";
  if (cur !== null) hasPrev = true;
  cur = name;
}
function rerender() { const c = cur; cur = null; const view = $("#view"); const old = view.querySelector(".page"); const sc = old ? old.scrollTop : 0; view.innerHTML = ""; const page = document.createElement("div"); page.className = "page in-fade"; page.innerHTML = SCREENS[c](); view.appendChild(page); page.scrollTop = sc; cur = c; }

/* ---------- pantallas ---------- */
function saludo() { const h = +new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", hour12: false }).format(new Date()) % 24; return h < 6 ? "Buenas noches" : h < 14 ? "Buenos días" : h < 21 ? "Buenas tardes" : "Buenas noches"; }
function fechaHoy() { const s = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", weekday: "long", day: "numeric", month: "long" }).format(new Date()); return s.charAt(0).toUpperCase() + s.slice(1); }
const row = (icon, t, s, attrs) => '<button class="row" ' + attrs + '><span class="ic">' + ic(icon) + '</span><span class="t"><b>' + t + "</b>" + (s ? "<span>" + s + "</span>" : "") + "</span>" + ic("chev", 'class="chev"') + "</button>";
const certReq = () => LS.get("cert", null);
const enrolled = () => LS.get("cursos", []);
const pill = (e) => ({ ok: '<span class="pill ok">Pagado</span>', pend: '<span class="pill warn">Pendiente</span>', dev: '<span class="pill bad">Devuelto</span>' }[e]);
function fakeQR() {
  let s = 7, cells = "";
  const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const N = 17, c = 100 / N;
  const finder = (x, y) => x < 5 && y < 5 || x > N - 6 && y < 5 || x < 5 && y > N - 6;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let on = rnd() > 0.52;
    if (finder(x, y)) { const fx = x < 5 ? x : x - (N - 5), fy = y < 5 ? y : y - (N - 5); on = fx === 0 || fx === 4 || fy === 0 || fy === 4 || (fx > 0 && fx < 4 && fy > 0 && fy < 4 && (fx === 2 && fy === 2)); }
    if (on) cells += '<rect x="' + (x * c).toFixed(2) + '" y="' + (y * c).toFixed(2) + '" width="' + (c + .3).toFixed(2) + '" height="' + (c + .3).toFixed(2) + '"/>';
  }
  return '<svg viewBox="0 0 100 100" fill="#123047" aria-label="Código QR de ejemplo">' + cells + "</svg>";
}

const SCREENS = {
  inicio() {
    const e = estado(), req = certReq(), n = NEWS[0];
    return '<div class="hero"><small>' + fechaHoy() + "</small><h2>" + saludo() + ",<br>" + esc(COLEGIADO.nombre.split(" ")[0]) + " 👋</h2>" +
      '<span class="chip">' + ic("check", 'width="16" height="16"') + " Colegiación al corriente (ejemplo)</span></div>" +
      '<div class="grid">' + [["id", "Mi ficha", "ficha"], ["receipt", "Recibos", "recibos"], ["cert", "Certificados", "certificados"], ["school", "Formación", "formacion"], ["news", "Noticias", "noticias"], ["phone", "Contacto", "contacto"]]
        .map(([i, l, r]) => '<button class="qa" data-go="' + r + '"><span class="ic">' + ic(i) + "</span>" + l + "</button>").join("") + "</div>" +
      '<h3 class="h2">Avisos</h3>' +
      AVISOS.map((a) => '<' + (a.go ? 'button data-go="' + a.go + '"' : "div") + ' class="card notice' + (a.warn ? " warn" : "") + '" style="width:100%;text-align:left"><span class="dot"></span><span><b>' + a.t + "</b><p>" + a.d + "</p></span></" + (a.go ? "button" : "div") + ">").join('<div style="height:10px"></div>') +
      (req ? '<div style="height:10px"></div><button data-go="certificados" class="card notice" style="width:100%;text-align:left"><span class="dot"></span><span><b>Certificado solicitado</b><p>Tu solicitud de ejemplo ' + esc(req.ref) + " está en trámite.</p></span></button>" : "") +
      '<h3 class="h2">Horario del Colegio</h3><button data-go="contacto" class="card" style="width:100%;text-align:left;display:flex;align-items:center;gap:12px;justify-content:space-between"><span><span class="open-badge ' + (e.abierto ? "on" : "off") + '">' + (e.abierto ? "Abierto ahora" : "Cerrado ahora") + '</span><span class="small muted" style="display:block;margin-top:8px">' + e.h.nombre + " · " + e.h.txt + "</span></span>" + ic("chev", 'class="chev" style="color:#a9b6c3;width:18px;height:18px;flex:none"') + "</button>" +
      (n ? '<h3 class="h2">Última noticia</h3><a class="card news-item" href="' + esc(n.link) + '" target="_blank" rel="noopener"><span class="d">' + fdate(n.date) + "</span><b>" + esc(n.title) + '</b><span class="more">Leer en cofalba.com ' + ic("ext", 'width="15" height="15"') + "</span></a>" : "") +
      '<p class="tiny">Demo · todos los datos son de ejemplo</p>';
  },
  ficha() {
    const c = COLEGIADO;
    return '<div class="id-card"><div class="top"><img src="icons/icon-192.png" alt="" width="36" height="36"><span>Colegio Oficial de Farmacéuticos<br>de Albacete · Carné de ejemplo</span></div>' +
      '<div class="name">' + c.nombre + '</div><div class="num">Nº de colegiado · ' + c.num + '</div><div class="foot"><div>' + c.farmacia + '<br><span style="opacity:.8">' + c.sit + '</span></div><div class="qr">' + fakeQR() + "</div></div></div>" +
      '<h3 class="h2">Datos personales</h3><div class="card kv"><div><span>Nombre</span><b>' + c.nombre + "</b></div><div><span>Nº colegiado</span><b>" + c.num + "</b></div><div><span>Situación</span><b>" + c.sit + "</b></div><div><span>Fecha de alta</span><b>" + c.alta + "</b></div><div><span>Teléfono</span><b>" + c.tel + "</b></div><div><span>Correo</span><b>" + c.mail + "</b></div></div>" +
      '<h3 class="h2">Oficina de farmacia</h3><div class="card kv"><div><span>Nombre</span><b>' + c.farmacia + "</b></div><div><span>Dirección</span><b>" + c.dir + "</b></div></div>" +
      '<h3 class="h2">Domiciliación</h3><div class="card kv"><div><span>Cuenta (ejemplo)</span><b>' + c.iban + "</b></div></div>" +
      '<button class="btn sec" data-act="toast" data-msg="Demo: aquí podrías pedir la modificación de tus datos.">' + ic("id") + "Solicitar cambio de datos</button>";
  },
  recibos() {
    const pend = RECIBOS.filter((r) => r.est === "pend").length;
    return '<div class="card"><span class="small muted">Pendiente de pago</span><div class="big" style="margin:4px 0 12px">XX,XX €</div>' +
      '<button class="btn" data-act="toast" data-msg="Demo: aquí se abriría el pago seguro. No se cobra nada.">' + ic("card") + "Pagar recibo pendiente</button>" +
      '<p class="small muted" style="margin-top:10px;text-align:center">' + pend + " recibo pendiente · importes de ejemplo</p></div>" +
      '<h3 class="h2">Historial</h3><div class="card list">' + RECIBOS.map((r) => '<div class="row"><span class="ic">' + ic("receipt") + '</span><span class="t"><b style="font-size:14.5px">' + r.concepto + "</b><span>" + r.fecha + " · " + r.id + '</span></span><span style="text-align:right;display:flex;flex-direction:column;gap:5px;align-items:flex-end"><b style="font-size:14.5px">' + r.imp + "</b>" + pill(r.est) + "</span></div>").join("") + "</div>" +
      '<button class="btn sec" data-act="toast" data-msg="Demo: aquí se descargaría el justificante en PDF.">' + ic("down") + "Descargar justificantes</button>";
  },
  certificados() {
    const q = certReq();
    const tipos = ["Certificado de colegiación", "Certificado de ejercicio profesional", "Certificado de estar al corriente de pago"];
    if (q) return '<div class="card"><span class="pill info">Solicitado</span><h3 style="font-size:19px;margin:10px 0 4px">' + q.tipo + '</h3><p class="small muted">Referencia ' + q.ref + " · " + q.fecha + "</p>" +
      '<ol class="steps" style="margin-top:18px"><li class="done"><span class="n">' + ic("check", 'width="14" height="14" stroke-width="3"') + "</span><div><b>Solicitud recibida</b><span>" + q.fecha + '</span></div></li><li class="cur"><span class="n">2</span><div><b>En trámite</b><span>El Colegio está preparando el documento</span></div></li><li><span class="n">3</span><div><b>Disponible para descargar</b><span>Te avisaremos con una notificación</span></div></li></ol></div>' +
      '<button class="btn sec" data-act="cert-cancel">Anular solicitud de ejemplo</button><p class="tiny">Demo · no se genera ningún documento real</p>';
    return '<div class="card"><h3 style="font-size:18px">Solicita un certificado</h3><p class="small muted" style="margin:6px 0 14px;line-height:1.45">Pídelo desde el móvil y recíbelo en la propia app cuando el Colegio lo emita.</p>' +
      tipos.map((t, i) => '<label class="row" style="border:1.5px solid var(--line);border-radius:14px;margin-top:8px;cursor:pointer"><input type="radio" name="tipo" value="' + t + '"' + (i === 0 ? " checked" : "") + ' style="accent-color:var(--brand);width:20px;height:20px"><span class="t"><b style="font-size:14.5px">' + t + "</b></span></label>").join("") +
      '<div style="height:14px"></div><button class="btn" data-act="cert-ask">' + ic("send") + "Solicitar certificado</button></div>" +
      '<h3 class="h2">Historial</h3><div class="card list"><div class="row"><span class="ic">' + ic("cert") + '</span><span class="t"><b style="font-size:14.5px">Certificado de colegiación (ejemplo)</b><span>Emitido 15/09/2026 · CER-EJ-0001</span></span><span class="pill ok">Disponible</span></div></div>';
  },
  formacion() {
    const en = enrolled();
    return '<p class="small muted" style="padding:0 4px">Cursos de ejemplo. Pulsa «Inscribirme» para ver cómo funcionaría.</p>' +
      CURSOS.map((c) => { const on = en.includes(c.id); return '<div class="card course"><div><span class="pill ' + (on ? "ok" : "info") + '">' + (on ? "Inscrito" : "Inscripción abierta") + "</span></div><h3>" + c.t + '</h3><div class="meta"><span>' + ic("cal") + c.f + "</span><span>" + ic("clock") + c.h + "</span><span>" + ic("pin") + c.m + "</span><span>" + ic("book") + c.p + "</span></div>" +
        (on ? '<button class="btn sec" data-act="enrol" data-id="' + c.id + '">Cancelar inscripción</button>' : '<button class="btn" data-act="enrol" data-id="' + c.id + '">Inscribirme</button>') + "</div>"; }).join("");
  },
  noticias() {
    if (!NEWS.length) return '<div class="card"><p>Las noticias del Colegio aparecerán aquí.</p></div>';
    return '<p class="small muted" style="padding:0 4px">Titulares públicos de cofalba.com (copiados al preparar la demo). Se abren en la web del Colegio.</p>' +
      NEWS.map((n) => '<a class="card news-item" href="' + esc(n.link) + '" target="_blank" rel="noopener"><span class="d">' + fdate(n.date) + "</span><b>" + esc(n.title) + "</b><p>" + esc(n.excerpt) + '</p><span class="more">Leer más ' + ic("ext", 'width="15" height="15"') + "</span></a>").join("");
  },
  contacto() {
    const e = estado(), C = CONTACTO;
    const rows = (h) => '<tr><td>Atención general</td><td>' + h.txt.replace(" y ", "<br>") + "</td></tr>";
    return '<div class="card"><span class="open-badge ' + (e.abierto ? "on" : "off") + '">' + (e.abierto ? "Abierto ahora" : "Cerrado ahora") + '</span><p class="small muted" style="margin-top:10px">Horario de ' + e.h.nombre.toLowerCase().replace(" · ", " (") + ")</p>" +
      '<table class="hours" style="margin-top:6px"><tr><td>Atención general<br><span class="small muted" style="font-weight:400">Lunes a viernes</span></td><td>' + e.h.txt.replace(" y ", "<br>") + "</td></tr>" +
      '<tr><td>Departamento Laboral</td><td><span style="font-weight:650">L, X, V: 9:00–14:00 h</span><br><span style="font-weight:650">M, J: 16:30–19:00 h</span></td></tr>' +
      '<tr><td>Facturación</td><td>Lunes a viernes<br>9:00–14:00 h</td></tr></table>' +
      '<p class="small muted" style="margin-top:10px;line-height:1.45">' + e.otra.nombre + ": atención general " + e.otra.txt + ".</p></div>" +
      '<div class="card list"><a class="row" href="tel:+34967219711"><span class="ic">' + ic("phone") + '</span><span class="t"><b>' + C.tel + "</b><span>Llamar al Colegio</span></span>" + ic("chev", 'class="chev"') + '</a>' +
      '<a class="row" href="mailto:' + C.mail + '"><span class="ic">' + ic("mail") + '</span><span class="t"><b>' + C.mail + "</b><span>Enviar un correo</span></span>" + ic("chev", 'class="chev"') + '</a>' +
      '<a class="row" href="https://www.google.com/maps/search/?api=1&query=Plaza+Constituci%C3%B3n+2+02002+Albacete" target="_blank" rel="noopener"><span class="ic">' + ic("pin") + '</span><span class="t"><b>' + C.dir1 + "</b><span>" + C.dir2 + " · Cómo llegar</span></span>" + ic("chev", 'class="chev"') + '</a></div>' +
      '<a class="btn sec" href="' + C.web + '" target="_blank" rel="noopener">' + ic("ext") + "Abrir cofalba.com</a>";
  },
  asistente() {
    return '<div class="card assist"><div class="orb">' + ic("spark") + "</div><span class=\"pill info\">Próximamente</span><h2 style=\"margin-top:10px\">Asistente del Colegio</h2>" +
      "<p>Aquí aparecerá el asistente de chat con inteligencia artificial del Colegio. Responderá a tus dudas sobre horarios, trámites y servicios con la información pública del Colegio.</p>" +
      '<div class="chips"><span>¿Cuál es el horario?</span><span>¿Cómo pido un certificado?</span><span>Cursos próximos</span></div>' +
      '<div class="fakeinput">Escribe tu pregunta…' + ic("send") + "</div></div>" +
      '<p class="tiny">Este asistente será una IA: siempre se te indicará que hablas con un sistema automático.</p>';
  },
  mas() {
    const st = isStandalone();
    return '<div class="card list">' + row("cert", "Certificados", "Solicita y consulta tus certificados", 'data-go="certificados"') + row("school", "Formación", "Cursos y jornadas", 'data-go="formacion"') + row("news", "Noticias", "Novedades del Colegio", 'data-go="noticias"') + row("phone", "Contacto y horario", "Teléfono, dirección y horarios", 'data-go="contacto"') + "</div>" +
      '<h3 class="h2">Esta aplicación</h3><div class="card"><div class="sw ' + (st ? "ok" : "") + '"><i></i><span><b>' + (st ? "Instalada: pantalla completa" : "Abierta en el navegador") + "</b><br><span class=\"small muted\">" + (st ? "Se ejecuta como una app, sin barra del navegador." : "Instálala para verla como una app.") + "</span></span></div>" +
      (st ? "" : '<button class="btn sec sm" style="margin-top:12px" data-act="guide">' + ic("phoneapp") + "Cómo instalarla</button>") + "</div>" +
      '<div class="card list">' + row("reset", "Restablecer datos de la demo", "Borra solicitudes e inscripciones", 'data-act="reset"') + row("out", "Cerrar sesión", "", 'data-act="logout"') + "</div>" +
      '<p class="tiny">Demo v1.0 · datos de ejemplo · sin conexión con sistemas reales</p>';
  }
};
function fdate(d) { return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T00:00:00Z")); }

/* ---------- login ---------- */
function showLogin() {
  $("#shell").hidden = true;
  const L = $("#login");
  if (!L.hidden && L.innerHTML) return;
  L.hidden = false; cur = null;
  L.innerHTML = '<div class="brand"><img src="icons/icon-192.png" alt="" width="92" height="92"><h1>Colegio de Farmacéuticos<br>de Albacete</h1><p>Área del colegiado</p></div>' +
    '<form id="lf" autocomplete="off"><div><label for="u">Nº de colegiado o usuario</label><input id="u" value="colegiado.ejemplo" autocomplete="off" autocapitalize="none"></div>' +
    '<div><label for="p">Contraseña</label><input id="p" type="password" value="ejemplo1234" autocomplete="off"></div>' +
    '<button class="btn" type="submit">Entrar</button><p class="hint">Credenciales de ejemplo ya rellenadas.<br>En esta demo se acepta cualquier dato.</p></form>' +
    '<div class="foot"><span class="demo-pill">Demo · datos de ejemplo</span><button data-act="guide">¿Cómo instalar esta app?</button></div>';
  $("#lf").addEventListener("submit", (e) => { e.preventDefault(); LS.set("session", true); if (!location.hash || location.hash === "#/login") location.hash = "#/inicio"; hideLogin(); render(); });
  maybeGuide();
}
function hideLogin() { const L = $("#login"); if (!L.hidden) { L.hidden = true; L.innerHTML = ""; } $("#shell").hidden = false; }

/* ---------- guía de instalación ---------- */
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches || navigator.standalone === true;
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isIOSSafari = () => isIOS() && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(navigator.userAgent);
let guidePlat = null;
function guideBody(p) {
  if (p === "ios") return (isIOS() && !isIOSSafari() ? '<div class="g-note">Estás en un navegador que no es Safari. Si no ves la opción, abre esta misma dirección en <b>Safari</b>.</div>' : "") +
    '<div class="gstep"><span class="n">1</span><div><p>Toca el botón <b>Compartir</b> de la barra de Safari.</p><div class="ill"><div class="safari-bar"><span>‹</span><span>›</span><span class="hl">' + ic("share", 'style="color:#007aff;width:26px;height:26px"') + "</span>" + ic("book") + ic("dots") + "</div></div></div></div>" +
    '<div class="gstep"><span class="n">2</span><div><p>Desliza el menú y elige <b>«Añadir a pantalla de inicio»</b>.</p><div class="ill"><div class="menu"><div>Copiar<span>⧉</span></div><div>Añadir a marcadores<span>☆</span></div><div class="sel">Añadir a pantalla de inicio' + ic("plussq") + "</div></div></div></div></div>" +
    '<div class="gstep"><span class="n">3</span><div><p>Pulsa <b>«Añadir»</b>. El icono del Colegio aparecerá en tu pantalla de inicio y se abrirá a pantalla completa.</p><div class="ill" style="gap:22px"><span class="addbtn">Añadir</span><span class="homeic"><img src="icons/icon-192.png" alt=""><span>COF Albacete</span></span></div></div></div>';
  const btn = deferredPrompt ? '<button class="btn" data-act="install" style="margin-top:14px">' + ic("down") + "Instalar aplicación</button>" : "";
  return btn + '<div class="gstep"><span class="n">1</span><div><p>' + (deferredPrompt ? "O bien, desde" : "Desde") + ' Chrome, toca el menú <b>⋮</b> (arriba a la derecha).</p><div class="ill"><span class="dots">' + ic("dots", 'width="20" height="20"') + "</span></div></div></div>" +
    '<div class="gstep"><span class="n">2</span><div><p>Elige <b>«Instalar aplicación»</b> (o «Añadir a pantalla de inicio»).</p><div class="ill"><div class="menu"><div>Nueva pestaña<span>＋</span></div><div class="sel">Instalar aplicación' + ic("down") + "</div><div>Compartir…<span>↗</span></div></div></div></div></div>" +
    '<div class="gstep"><span class="n">3</span><div><p>Confirma con <b>«Instalar»</b>. La app queda en tu pantalla de inicio y en el cajón de aplicaciones.</p><div class="ill"><span class="homeic"><img src="icons/icon-192.png" alt=""><span>COF Albacete</span></span></div></div></div>';
}
function openGuide(plat) {
  if (isStandalone()) { toast("Ya estás usando la app instalada ✓"); return; }
  guidePlat = plat || guidePlat || (isIOS() ? "ios" : "android");
  const root = $("#guide-root");
  root.innerHTML = '<div class="g-back" data-act="guide-bg"><div class="sheet" role="dialog" aria-modal="true" aria-label="Cómo instalar la app"><div class="grab"></div>' +
    "<h2>Instala la app en tu móvil</h2><p class=\"lead\">Se abre a pantalla completa, con su propio icono, como cualquier otra aplicación. Sin tiendas ni descargas.</p>" +
    '<div class="seg" role="tablist"><button role="tab" data-plat="ios" aria-selected="' + (guidePlat === "ios") + '">iPhone</button><button role="tab" data-plat="android" aria-selected="' + (guidePlat === "android") + '">Android</button></div>' +
    '<div id="gbody">' + guideBody(guidePlat) + '</div><div class="g-actions"><button class="btn ghost" data-act="guide-close">Ahora no</button></div></div></div>';
  requestAnimationFrame(() => requestAnimationFrame(() => $(".g-back").classList.add("show")));
}
function closeGuide(remember) {
  const g = $(".g-back"); if (!g) return;
  if (remember) LS.set("guide_dismissed", true);
  g.classList.remove("show"); setTimeout(() => ($("#guide-root").innerHTML = ""), 380);
}
function maybeGuide() {
  const force = /[?&]guia=1/.test(location.search + location.hash);
  if (isStandalone()) { closeGuide(false); return; }
  if (force || !LS.get("guide_dismissed", false)) setTimeout(() => { if (!isStandalone() && !$(".g-back")) openGuide(); }, 900);
}

/* ---------- eventos ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-go],[data-act],[data-plat]"); if (!t) return;
  if (t.dataset.go) { go(t.dataset.go); return; }
  if (t.dataset.plat) { guidePlat = t.dataset.plat; document.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.plat === guidePlat))); $("#gbody").innerHTML = guideBody(guidePlat); return; }
  const a = t.dataset.act;
  if (a === "guide-bg") { if (e.target === t) closeGuide(true); return; }
  if (a === "back") { if (hasPrev) history.back(); else go("mas"); }
  else if (a === "toast") toast(t.dataset.msg);
  else if (a === "guide") openGuide();
  else if (a === "guide-close") closeGuide(true);
  else if (a === "install") { if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.finally(() => { deferredPrompt = null; closeGuide(true); }); } }
  else if (a === "cert-ask") { const sel = document.querySelector('input[name="tipo"]:checked'); const d = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date()); LS.set("cert", { tipo: sel ? sel.value : "Certificado de colegiación", ref: "SOL-EJ-0001", fecha: d }); rerender(); toast("Solicitud de ejemplo enviada ✓"); }
  else if (a === "cert-cancel") { LS.del("cert"); rerender(); toast("Solicitud anulada"); }
  else if (a === "enrol") { let en = enrolled(); const id = t.dataset.id; if (en.includes(id)) { en = en.filter((x) => x !== id); toast("Inscripción cancelada"); } else { en.push(id); toast("Inscripción de ejemplo registrada ✓"); } LS.set("cursos", en); rerender(); }
  else if (a === "reset") { LS.del("cert"); LS.del("cursos"); toast("Datos de la demo restablecidos"); }
  else if (a === "logout") { LS.del("session"); location.hash = "#/login"; $("#login").innerHTML = ""; $("#login").hidden = true; document.getElementById("view").innerHTML = ""; cur = null; render(); }
});
window.addEventListener("hashchange", render);
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; const gb = $("#gbody"); if (gb && guidePlat === "android") gb.innerHTML = guideBody("android"); });
window.addEventListener("appinstalled", () => { deferredPrompt = null; LS.set("installed", true); closeGuide(false); toast("App instalada ✓"); });
matchMedia("(display-mode: standalone)").addEventListener?.("change", (e) => { if (e.matches) closeGuide(false); });
const off = () => ($("#offline").hidden = navigator.onLine);
window.addEventListener("online", off); window.addEventListener("offline", off); off();

/* ---------- arranque ---------- */
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js", { scope: "./" }).catch((e) => console.warn("SW", e)));
function start() {
  if (!location.hash) { if (logged()) history.replaceState(null, "", "#/inicio"); }
  render();
  setTimeout(() => $("#boot").classList.add("off"), isStandalone() ? 1100 : 700);
  setTimeout(() => $("#boot").remove(), 1700);
}
start();
})();
