"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => HamLog
});
module.exports = __toCommonJS(main_exports);
var import_obsidian2 = require("obsidian");

// src/core.ts
var bands = [
  ["2190m", 0.1357, 0.1378],
  ["630m", 0.472, 0.479],
  ["560m", 0.501, 0.504],
  ["160m", 1.8, 2],
  ["80m", 3.5, 4],
  ["60m", 5.06, 5.45],
  ["40m", 7, 7.3],
  ["30m", 10.1, 10.15],
  ["20m", 14, 14.35],
  ["17m", 18.068, 18.168],
  ["15m", 21, 21.45],
  ["12m", 24.89, 24.99],
  ["10m", 28, 29.7],
  ["8m", 40, 45],
  ["6m", 50, 54],
  ["5m", 54, 69.9],
  ["4m", 70, 71],
  ["2m", 144, 148],
  ["1.25m", 222, 225],
  ["70cm", 420, 450],
  ["33cm", 902, 928],
  ["23cm", 1240, 1300],
  ["13cm", 2300, 2450],
  ["9cm", 3300, 3500],
  ["6cm", 5650, 5925],
  ["3cm", 1e4, 10500],
  ["1.25cm", 24e3, 24250],
  ["6mm", 47e3, 47200],
  ["4mm", 75500, 81e3],
  ["2.5mm", 119980, 123e3],
  ["2mm", 134e3, 149e3],
  ["1mm", 241e3, 25e4]
];
var bandFor = (freq) => bands.find(([, min, max]) => Number(freq) >= min && Number(freq) <= max)?.[0] || "";
var val = (f, k) => f[k]?.value ?? "";
function put(f, k, v) {
  if (v === "") delete f[k];
  else f[k] = { ...f[k], value: v };
}
function utcNow(d = /* @__PURE__ */ new Date()) {
  const s = d.toISOString();
  return { QSO_DATE: { value: s.slice(0, 10).replace(/-/g, "") }, TIME_ON: { value: s.slice(11, 19).replace(/:/g, "") } };
}
function validDate(s) {
  if (!/^\d{8}$/.test(s)) return false;
  const iso = s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6);
  const d = /* @__PURE__ */ new Date(iso + "T00:00:00Z");
  return Number.isFinite(+d) && d.toISOString().slice(0, 10) === iso;
}
var validTime = (s) => /^([01]\d|2[0-3])[0-5]\d([0-5]\d)?$/.test(s);
function validate(f) {
  const e = [];
  if (!/^[A-Z0-9/]{3,30}$/i.test(val(f, "CALL"))) e.push("Indicativo inv\xE1lido.");
  if (!validDate(val(f, "QSO_DATE"))) e.push("Fecha UTC inv\xE1lida (AAAAMMDD).");
  if (!validTime(val(f, "TIME_ON"))) e.push("Hora UTC inv\xE1lida (HHMM o HHMMSS).");
  if (!val(f, "MODE")) e.push("Seleccion\xE1 un modo.");
  if (!val(f, "BAND")) e.push("Seleccion\xE1 una banda.");
  for (const k of ["FREQ", "FREQ_RX", "TX_PWR"]) if (val(f, k) && (!/^\d+(\.\d+)?$/.test(val(f, k)) || Number(val(f, k)) <= 0)) e.push(k + " debe ser un n\xFAmero positivo.");
  if (val(f, "TIME_OFF") && !validTime(val(f, "TIME_OFF"))) e.push("Hora final inv\xE1lida.");
  if (val(f, "QSO_DATE_OFF") && !validDate(val(f, "QSO_DATE_OFF"))) e.push("Fecha final inv\xE1lida.");
  if (val(f, "TIME_OFF") && (val(f, "QSO_DATE_OFF") || val(f, "QSO_DATE")) + val(f, "TIME_OFF").padEnd(6, "0") < val(f, "QSO_DATE") + val(f, "TIME_ON").padEnd(6, "0")) e.push("El final es anterior al inicio; revis\xE1 la fecha final UTC.");
  if (val(f, "FREQ") && bandFor(val(f, "FREQ")) && bandFor(val(f, "FREQ")) !== val(f, "BAND")) e.push("La frecuencia no corresponde a la banda.");
  return e;
}
function duplicateKey(f) {
  return ["CALL", "QSO_DATE", "BAND", "MODE", "SUBMODE", "STATION_CALLSIGN"].map((k) => val(f, k).trim().toUpperCase()).join("|") + "|" + val(f, "TIME_ON").slice(0, 4);
}
function possibleDuplicate(a, b) {
  return duplicateKey(a) === duplicateKey(b);
}
function parseAdi(input) {
  let s = input.replace(/^\uFEFF/, ""), pos = 0, fields = /* @__PURE__ */ Object.create(null), header = {}, records = [];
  while (pos < s.length) {
    const start = s.indexOf("<", pos);
    if (start < 0) break;
    const end = s.indexOf(">", start);
    if (end < 0) throw Error("Etiqueta ADIF sin cerrar.");
    const tag = s.slice(start + 1, end).trim(), upper = tag.toUpperCase();
    pos = end + 1;
    if (upper === "EOH") {
      header = fields;
      fields = /* @__PURE__ */ Object.create(null);
      continue;
    }
    if (upper === "EOR") {
      if (Object.keys(fields).length) records.push(fields);
      fields = /* @__PURE__ */ Object.create(null);
      continue;
    }
    const m = /^([A-Z0-9_]+):(\d+)(?::([A-Z]))?$/i.exec(tag);
    if (!m) throw Error("Etiqueta ADIF inv\xE1lida: " + tag);
    const n = Number(m[2]);
    if (!Number.isSafeInteger(n) || n > s.length - pos) throw Error("Longitud ADIF inv\xE1lida: " + tag);
    let stop = pos;
    for (let i = 0; i < n; i++) {
      if (stop >= s.length) throw Error("Registro ADIF truncado.");
      stop += s.codePointAt(stop) > 65535 ? 2 : 1;
    }
    const k = m[1].toUpperCase();
    if (Object.prototype.hasOwnProperty.call(fields, k)) throw Error("Campo duplicado en un registro: " + k);
    fields[k] = { value: s.slice(pos, stop), ...m[3] ? { type: m[3].toUpperCase() } : {} };
    pos = stop;
  }
  if (Object.keys(fields).length) throw Error("Falta <EOR> al final del archivo.");
  return { header, records };
}
function writeAdi(records) {
  return "HamLog for Obsidian\n<ADIF_VER:5>3.1.8 <PROGRAMID:6>HamLog <EOH>\n" + records.map((f) => Object.entries(f).map(([k, x]) => "<" + k + ":" + Array.from(x.value).length + (x.type ? ":" + x.type : "") + ">" + x.value).join(" ") + " <EOR>").join("\n") + "\n";
}
function writeCsv(records) {
  const keys = Array.from(/* @__PURE__ */ new Set(["CALL", "QSO_DATE", "TIME_ON", "BAND", "MODE", ...records.flatMap(Object.keys)]));
  const esc = (s) => '"' + (/^[\s]*[=+\-@\t\r]/.test(s) ? "'" : "") + s.replace(/"/g, '""') + '"';
  return "\uFEFF" + [keys.map(esc).join(","), ...records.map((f) => keys.map((k) => esc(val(f, k))).join(","))].join("\r\n") + "\r\n";
}
function filterRecords(qs, f) {
  const query = f.query?.toLowerCase().trim();
  return qs.filter(({ fields: x }) => (!query || Object.values(x).some((v) => v.value.toLowerCase().includes(query))) && (!f.band || val(x, "BAND") === f.band) && (!f.mode || val(x, "MODE") === f.mode) && (!f.country || val(x, "COUNTRY") === f.country) && (!f.from || val(x, "QSO_DATE") >= f.from) && (!f.to || val(x, "QSO_DATE") <= f.to)).sort((a, b) => (val(b.fields, "QSO_DATE") + val(b.fields, "TIME_ON")).localeCompare(val(a.fields, "QSO_DATE") + val(a.fields, "TIME_ON")));
}
function parseCsv(input) {
  const s = input.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], cell = "", quoted = false, closed = false;
  const finish = () => {
    row.push(cell);
    cell = "";
    closed = false;
  };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"') {
        if (s[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
          closed = true;
        }
      } else cell += c;
      continue;
    }
    if (c === '"' && !cell && !closed) {
      quoted = true;
      continue;
    }
    if (c === ",") {
      finish();
      continue;
    }
    if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      finish();
      rows.push(row);
      row = [];
      continue;
    }
    if (closed || c === '"') throw Error("CSV inv\xE1lido: comillas inesperadas.");
    cell += c;
  }
  if (quoted) throw Error("CSV inv\xE1lido: comillas sin cerrar.");
  if (cell || row.length || closed) {
    finish();
    rows.push(row);
  }
  const keys = rows.shift()?.map((x) => x.trim().toUpperCase()) || [];
  if (!keys.includes("CALL") || !keys.includes("QSO_DATE") || keys.some((k) => !/^[A-Z0-9_]+$/.test(k)) || new Set(keys).size !== keys.length) throw Error("CSV requiere encabezados ADIF \xFAnicos, incluyendo CALL y QSO_DATE.");
  return rows.filter((r) => r.some(Boolean)).map((r, i) => {
    if (r.length !== keys.length) throw Error("Cantidad de columnas inv\xE1lida en fila " + (i + 2));
    const f = /* @__PURE__ */ Object.create(null);
    keys.forEach((k, j) => {
      if (r[j]) f[k] = { value: r[j] };
    });
    return f;
  });
}

// src/store.ts
var import_obsidian = require("obsidian");
var ROOT = "HamLog";
function decode(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
  if (!m) return null;
  const x = (0, import_obsidian.parseYaml)(m[1]);
  if (x?.type !== "hamlog-qso" || typeof x.id !== "string" || !x.fields || typeof x.fields !== "object") return null;
  for (const [k, v] of Object.entries(x.fields)) if (!/^[A-Z0-9_]+$/.test(k) || !v || typeof v.value !== "string" || v.type !== void 0 && !/^[A-Z]$/.test(v.type)) throw Error("Campos inv\xE1lidos");
  return { id: x.id, fields: x.fields };
}
function encode(q) {
  return "---\n" + (0, import_obsidian.stringifyYaml)({ type: "hamlog-qso", id: q.id, fields: q.fields }).trimEnd() + "\n---\n";
}
var Store = class {
  constructor(app) {
    this.app = app;
  }
  async folder(path) {
    let p = "";
    for (const bit of path.split("/")) {
      p = p ? p + "/" + bit : bit;
      if (!this.app.vault.getAbstractFileByPath(p)) {
        try {
          await this.app.vault.createFolder(p);
        } catch (e) {
          if (!this.app.vault.getAbstractFileByPath(p)) throw e;
        }
      }
    }
  }
  async list() {
    const result = [];
    const errors = [];
    for (const file of this.app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(ROOT + "/QSO/"))) {
      try {
        const raw = await this.app.vault.read(file);
        const q = decode(raw);
        if (q) result.push({ q, file, raw });
        else errors.push(file.path);
      } catch {
        errors.push(file.path);
      }
    }
    return { result, errors };
  }
  async save(q, original) {
    const path = (0, import_obsidian.normalizePath)(ROOT + "/QSO/" + q.id + ".md");
    if (original) {
      await this.app.vault.process(original.file, (current) => {
        if (current !== original.raw) throw Error("El registro cambi\xF3 en la b\xF3veda. Volv\xE9 a abrirlo antes de editar.");
        const body = current.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "");
        return encode(q) + body;
      });
    } else {
      await this.folder(ROOT + "/QSO");
      await this.app.vault.create(path, encode(q));
    }
  }
  async delete(file) {
    await this.app.fileManager.trashFile(file);
  }
};

// src/main.ts
var VIEW = "hamlog-view";
var uid = () => crypto.randomUUID();
var clone = (x) => JSON.parse(JSON.stringify(x));
var stationFields = [["STATION_CALLSIGN", "Indicativo propio"], ["OPERATOR", "Operador"], ["MY_CITY", "Localidad"], ["MY_GRIDSQUARE", "Locator propio"], ["MY_COUNTRY", "Pa\xEDs propio"], ["MY_RIG", "Equipo"], ["MY_ANTENNA", "Antena"], ["TX_PWR", "Potencia (W)"]];
var extras = [["TIME_OFF", "Hora final UTC (HHMMSS)"], ["QSO_DATE_OFF", "Fecha final UTC (AAAAMMDD)"], ["FREQ_RX", "Frecuencia RX (MHz)"], ["BAND_RX", "Banda RX"], ["DXCC", "Entidad DXCC (c\xF3digo)"], ["CONT", "Continente"], ["STATE", "Provincia / estado"], ["CQZ", "Zona CQ"], ["ITUZ", "Zona ITU"], ["PROP_MODE", "Propagaci\xF3n"], ["SAT_NAME", "Sat\xE9lite"], ["SAT_MODE", "Modo satelital"], ["QSL_SENT", "QSL enviada"], ["QSL_RCVD", "QSL recibida"], ["QSLSDATE", "Fecha QSL enviada"], ["QSLRDATE", "Fecha QSL recibida"], ["QSL_VIA", "QSL v\xEDa"], ["LOTW_QSL_RCVD", "LoTW recibida"], ["EQSL_QSL_RCVD", "eQSL recibida"], ["IOTA", "IOTA"], ["SOTA_REF", "SOTA"], ["POTA_REF", "POTA"], ["CONTEST_ID", "Concurso"], ...stationFields];
var modes = ["SSB", "FM", "AM", "CW", "FT8", "MFSK", "RTTY", "DIGITALVOICE", "PSK", "PKT", "DSTAR"];
function ask(app, title, msg, action) {
  return new Promise((resolve) => {
    class Confirm extends import_obsidian2.Modal {
      constructor() {
        super(...arguments);
        this.done = false;
      }
      onOpen() {
        this.titleEl.setText(title);
        this.contentEl.createEl("p", { text: msg });
        const row = this.contentEl.createDiv("hamlog-actions");
        row.createEl("button", { text: "Cancelar" }).onclick = () => this.close();
        row.createEl("button", { text: action, cls: "mod-cta" }).onclick = () => {
          this.done = true;
          this.close();
        };
      }
      onClose() {
        resolve(this.done);
      }
    }
    new Confirm(app).open();
  });
}
var HamLog = class extends import_obsidian2.Plugin {
  constructor() {
    super(...arguments);
    this.data = { profiles: [], active: "", draft: null };
    this.writes = Promise.resolve();
  }
  async onload() {
    const loaded = await this.loadData();
    this.data = { ...this.data, ...loaded };
    this.store = new Store(this.app);
    this.registerView(VIEW, (l) => new HamView(l, this));
    this.addRibbonIcon("radio-tower", "Abrir HamLog", () => void this.open());
    this.addCommand({ id: "open", name: "Abrir libro de guardia", callback: () => void this.open() });
  }
  async persist() {
    const snapshot = clone(this.data);
    const write = this.writes.catch(() => {
    }).then(() => this.saveData(snapshot));
    this.writes = write;
    await write;
  }
  async open() {
    let leaf = this.app.workspace.getLeavesOfType(VIEW)[0];
    if (!leaf) {
      leaf = this.app.workspace.getLeaf(false);
      await leaf.setViewState({ type: VIEW, active: true });
    }
    await this.app.workspace.revealLeaf(leaf);
  }
};
var HamView = class extends import_obsidian2.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.tab = "inicio";
    this.rows = [];
    this.errors = [];
    this.fields = {};
    this.filter = { query: "", band: "", mode: "", country: "", from: "", to: "" };
    this.page = 0;
    this.busy = false;
    this.importing = false;
  }
  getViewType() {
    return VIEW;
  }
  getDisplayText() {
    return "HamLog";
  }
  getIcon() {
    return "radio-tower";
  }
  async onOpen() {
    this.fields = clone(this.plugin.data.draft || this.fresh());
    await this.reload();
    for (const event of ["create", "modify", "delete", "rename"]) this.registerEvent(this.app.vault.on(event, (f) => {
      if (f.path.startsWith(ROOT + "/QSO/") && !this.busy && !this.importing && this.tab !== "nuevo") void this.reload();
    }));
  }
  async onClose() {
    if (this.draftTimer) window.clearTimeout(this.draftTimer);
    if (!this.edit && this.plugin.data.draft) {
      await this.plugin.persist();
    }
  }
  fresh() {
    const p = this.plugin.data.profiles.find((x) => x.id === this.plugin.data.active);
    return { ...clone(p?.fields || {}), ...utcNow(), MODE: { value: "SSB" }, RST_SENT: { value: "59" }, RST_RCVD: { value: "59" } };
  }
  async reload() {
    try {
      const r = await this.plugin.store.list();
      this.rows = r.result;
      this.errors = r.errors;
      this.render();
    } catch (e) {
      new import_obsidian2.Notice(String(e));
    }
  }
  draft() {
    if (this.edit) return;
    this.plugin.data.draft = clone(this.fields);
    if (this.draftTimer) window.clearTimeout(this.draftTimer);
    this.draftTimer = window.setTimeout(() => void this.plugin.persist().catch((e) => new import_obsidian2.Notice("No se pudo guardar el borrador: " + e)), 250);
  }
  btn(el, label, fn, primary = false) {
    const b = el.createEl("button", { text: label, cls: primary ? "mod-cta" : "" });
    b.onclick = () => {
      if (this.busy) return;
      Promise.resolve(fn()).catch((e) => new import_obsidian2.Notice(String(e), 7e3));
    };
    return b;
  }
  go(tab) {
    this.tab = tab;
    this.render();
  }
  render() {
    const root = this.contentEl;
    root.empty();
    root.addClass("hamlog");
    const header = root.createDiv("hamlog-head");
    const h = header.createDiv();
    h.createEl("h2", { text: "HamLog" });
    h.createDiv({ text: "Libro de guardia \xB7 UTC", cls: "hamlog-muted" });
    this.btn(header, "+ Nuevo QSO", () => {
      if (this.edit) {
        this.edit = void 0;
        this.fields = clone(this.plugin.data.draft || this.fresh());
      }
      this.go("nuevo");
    }, true);
    const nav = root.createDiv("hamlog-nav");
    for (const [id, label] of [["inicio", "Inicio"], ["nuevo", "Nuevo QSO"], ["log", "Contactos"], ["archivos", "Importar / exportar"], ["estacion", "Estaci\xF3n"]]) {
      const b = this.btn(nav, label, () => this.go(id));
      b.toggleClass("is-active", this.tab === id);
    }
    this.body = root.createDiv("hamlog-body");
    if (this.errors.length) this.body.createDiv({ text: this.errors.length + " archivo(s) de QSO no legibles. Revisalos en " + ROOT + "/QSO.", cls: "hamlog-warning" });
    if (this.tab === "nuevo") this.form();
    else if (this.tab === "log") this.log();
    else if (this.tab === "archivos") this.files();
    else if (this.tab === "estacion") this.profiles();
    else this.dashboard();
  }
  dashboard() {
    const qs = this.rows.map((x) => x.q);
    const unique = (key) => new Set(qs.map((x) => val(x.fields, key)).filter(Boolean)).size;
    const g = this.body.createDiv("hamlog-bento");
    for (const [label, n] of [["QSO registrados", qs.length], ["Indicativos \xFAnicos", unique("CALL")], ["Entidades DXCC", unique("DXCC")], ["QSL recibidas", qs.filter((x) => ["QSL_RCVD", "LOTW_QSL_RCVD", "EQSL_QSL_RCVD"].some((k) => val(x.fields, k) === "Y")).length]]) {
      const card = g.createDiv("hamlog-card");
      card.createDiv({ text: String(n), cls: "hamlog-number" });
      card.createDiv({ text: String(label), cls: "hamlog-muted" });
    }
    for (const [key, label] of [["BAND", "Contactos por banda"], ["MODE", "Contactos por modo"]]) {
      const card = g.createDiv("hamlog-card hamlog-wide");
      card.createEl("h3", { text: label });
      const counts = /* @__PURE__ */ new Map();
      for (const q of qs) {
        const v = val(q.fields, key) || "Sin dato";
        counts.set(v, (counts.get(v) || 0) + 1);
      }
      if (!counts.size) card.createDiv({ text: "Sin contactos todav\xEDa.", cls: "hamlog-muted" });
      for (const [k, n] of [...counts].sort((a, b) => b[1] - a[1])) {
        const r = card.createDiv("hamlog-bar-row");
        r.createSpan({ text: k });
        const track = r.createDiv("hamlog-track");
        track.createDiv("hamlog-bar").style.width = n / qs.length * 100 + "%";
        r.createSpan({ text: String(n) });
      }
    }
    this.body.createEl("h3", { text: "\xDAltimos contactos" });
    for (const q of filterRecords(qs, {}).slice(0, 5)) this.recordCard(this.body, this.rows.find((r) => r.q.id === q.id));
    if (!qs.length) this.body.createEl("p", { text: "Registr\xE1 tu primer QSO o import\xE1 un archivo ADIF." });
  }
  field(parent, fields, k, label, opts, onChange) {
    const wrap = parent.createEl("label", { cls: "hamlog-field" });
    wrap.createSpan({ text: label });
    let input;
    const old = val(fields, k);
    if (opts) {
      input = wrap.createEl("select");
      for (const v of [.../* @__PURE__ */ new Set(["", ...opts, old])]) input.createEl("option", { value: v, text: v || "\u2014" });
    } else if (k === "COMMENT" || k === "NOTES") {
      input = wrap.createEl("textarea");
    } else {
      input = wrap.createEl("input", { type: "text" });
      if (["FREQ", "FREQ_RX", "TX_PWR"].includes(k)) input.inputMode = "decimal";
      if (["TIME_ON", "TIME_OFF", "QSO_DATE", "QSO_DATE_OFF"].includes(k)) input.inputMode = "numeric";
    }
    input.value = old;
    input.oninput = () => {
      let v = input.value;
      if (["CALL", "STATION_CALLSIGN", "GRIDSQUARE", "MY_GRIDSQUARE", "OPERATOR"].includes(k)) v = v.toUpperCase();
      if (["FREQ", "FREQ_RX", "TX_PWR"].includes(k)) v = v.replace(",", ".");
      put(fields, k, v);
      onChange?.(v);
    };
    return input;
  }
  form() {
    const f = this.fields;
    this.body.createEl("h3", { text: this.edit ? "Editar QSO" : "Registrar comunicaci\xF3n" });
    const profile = this.body.createDiv("hamlog-actions");
    if (!this.edit && this.plugin.data.profiles.length) {
      const s = profile.createEl("select");
      s.createEl("option", { value: "", text: "Aplicar perfil de estaci\xF3n\u2026" });
      for (const p of this.plugin.data.profiles) s.createEl("option", { value: p.id, text: p.label });
      s.onchange = () => {
        const p = this.plugin.data.profiles.find((x) => x.id === s.value);
        if (p) {
          for (const [k] of stationFields) delete f[k];
          Object.assign(f, clone(p.fields));
          this.draft();
          this.render();
        }
      };
    }
    const grid = this.body.createDiv("hamlog-form");
    const change = () => this.draft();
    this.field(grid, f, "CALL", "Indicativo *", void 0, change);
    this.field(grid, f, "QSO_DATE", "Fecha UTC * (AAAAMMDD)", void 0, change);
    this.field(grid, f, "TIME_ON", "Hora UTC * (HHMMSS)", void 0, change);
    const band = this.field(grid, f, "BAND", "Banda *", bands.map((x) => x[0]), change);
    this.field(grid, f, "FREQ", "Frecuencia TX (MHz)", void 0, (v) => {
      const b = bandFor(v);
      if (b) {
        put(f, "BAND", b);
        band.value = b;
      }
      change();
    });
    this.field(grid, f, "MODE", "Modo *", modes, (v) => {
      if (!this.edit) {
        delete f.SUBMODE;
        put(f, "RST_SENT", ["CW", "RTTY"].includes(v) ? "599" : ["FT8", "MFSK"].includes(v) ? "" : "59");
        put(f, "RST_RCVD", val(f, "RST_SENT"));
        change();
        this.render();
      } else change();
    });
    this.field(grid, f, "SUBMODE", "Submodo (USB, LSB, FT4\u2026)", void 0, change);
    for (const [k, l] of [["RST_SENT", "RST enviado"], ["RST_RCVD", "RST recibido"], ["NAME", "Nombre"], ["QTH", "Localidad"], ["COUNTRY", "Pa\xEDs"], ["GRIDSQUARE", "Grid locator"]]) this.field(grid, f, k, l, void 0, change);
    this.field(this.body, f, "COMMENT", "Comentario", void 0, change);
    const details = this.body.createEl("details");
    details.createEl("summary", { text: "Datos avanzados y estaci\xF3n" });
    const adv = details.createDiv("hamlog-form");
    for (const [k, l] of extras) this.field(adv, f, k, l, ["QSL_SENT", "QSL_RCVD", "LOTW_QSL_RCVD", "EQSL_QSL_RCVD"].includes(k) ? ["Y", "N", "R", "Q", "I", "V"] : void 0, change);
    this.field(details, f, "NOTES", "Notas personales", void 0, change);
    const known = /* @__PURE__ */ new Set(["CALL", "QSO_DATE", "TIME_ON", "BAND", "FREQ", "MODE", "SUBMODE", "RST_SENT", "RST_RCVD", "NAME", "QTH", "COUNTRY", "GRIDSQUARE", "COMMENT", "NOTES", ...extras.map((x) => x[0])]);
    const unknown = Object.keys(f).filter((k) => !known.has(k));
    if (unknown.length) {
      const d = this.body.createEl("details");
      d.createEl("summary", { text: "Campos ADIF adicionales (" + unknown.length + ")" });
      for (const k of unknown) this.field(d, f, k, k, void 0, change);
    }
    const actions = this.body.createDiv("hamlog-actions");
    this.btn(actions, this.edit ? "Guardar cambios" : "Guardar QSO", () => this.saveQso(), true);
    this.btn(actions, this.edit ? "Cancelar edici\xF3n" : "Limpiar borrador", async () => {
      if (!this.edit && !await ask(this.app, "Limpiar borrador", "Se perder\xE1n los datos sin guardar.", "Limpiar")) return;
      const wasEdit = !!this.edit;
      this.edit = void 0;
      if (!wasEdit) {
        this.plugin.data.draft = null;
        await this.plugin.persist();
      }
      this.fields = clone(this.plugin.data.draft || this.fresh());
      this.go("log");
    });
    if (!this.edit) this.btn(actions, "Actualizar hora UTC", () => {
      Object.assign(f, utcNow());
      change();
      this.render();
    });
  }
  async saveQso() {
    const f = this.fields;
    const e = validate(f);
    if (e.length) {
      new import_obsidian2.Notice(e.join("\n"), 8e3);
      return;
    }
    this.busy = true;
    try {
      const latest = await this.plugin.store.list();
      const dup = latest.result.some((r) => r.q.id !== this.edit?.q.id && possibleDuplicate(r.q.fields, f));
      if (dup && !await ask(this.app, "Posible duplicado", "Ya existe un contacto con los mismos datos b\xE1sicos y minuto UTC.", "Guardar igualmente")) return;
      await this.plugin.store.save({ id: this.edit?.q.id || uid(), fields: clone(f) }, this.edit);
      const wasEdit = !!this.edit;
      this.edit = void 0;
      this.fields = wasEdit ? clone(this.plugin.data.draft || this.fresh()) : this.fresh();
      if (!wasEdit) {
        this.plugin.data.draft = null;
        await this.plugin.persist();
      }
      this.tab = "log";
      await this.reload();
      new import_obsidian2.Notice("QSO guardado.");
    } finally {
      this.busy = false;
    }
  }
  recordCard(parent, row) {
    const f = row.q.fields;
    const card = parent.createDiv("hamlog-record");
    const text = card.createDiv();
    text.createDiv({ text: val(f, "CALL") || "Sin indicativo", cls: "hamlog-call" });
    text.createDiv({ text: [val(f, "QSO_DATE"), val(f, "TIME_ON") + " UTC", val(f, "BAND"), val(f, "MODE"), val(f, "FREQ") ? val(f, "FREQ") + " MHz" : ""].filter(Boolean).join(" \xB7 "), cls: "hamlog-muted" });
    text.createDiv({ text: [val(f, "NAME"), val(f, "QTH"), val(f, "COUNTRY")].filter(Boolean).join(" \xB7 ") });
    const actions = card.createDiv("hamlog-actions");
    this.btn(actions, "Editar", () => {
      this.edit = row;
      this.fields = clone(row.q.fields);
      this.go("nuevo");
    });
    this.btn(actions, "Eliminar", async () => {
      if (await ask(this.app, "Eliminar QSO", "Se enviar\xE1 el registro a la papelera de Obsidian.", "Eliminar")) {
        await this.plugin.store.delete(row.file);
        await this.reload();
      }
    });
  }
  log() {
    this.body.createEl("h3", { text: "Contactos" });
    const controls = this.body.createDiv("hamlog-form");
    const results = this.body.createDiv();
    const draw = () => {
      results.empty();
      const qs = filterRecords(this.rows.map((r) => r.q), this.filter);
      const index = new Map(this.rows.map((r) => [r.q.id, r]));
      const max = Math.max(0, Math.ceil(qs.length / 50) - 1);
      this.page = Math.min(this.page, max);
      results.createDiv({ text: qs.length + " contactos", cls: "hamlog-muted" });
      for (const q of qs.slice(this.page * 50, this.page * 50 + 50)) this.recordCard(results, index.get(q.id));
      if (max) {
        const a = results.createDiv("hamlog-actions");
        this.btn(a, "Anterior", () => {
          this.page = Math.max(0, this.page - 1);
          draw();
        });
        a.createSpan({ text: this.page + 1 + " / " + (max + 1) });
        this.btn(a, "Siguiente", () => {
          this.page = Math.min(max, this.page + 1);
          draw();
        });
      }
    };
    for (const [key, label] of [["query", "Buscar"], ["band", "Banda"], ["mode", "Modo"], ["country", "Pa\xEDs"], ["from", "Desde (AAAAMMDD)"], ["to", "Hasta (AAAAMMDD)"]]) {
      const l = controls.createEl("label", { cls: "hamlog-field" });
      l.createSpan({ text: label });
      const k = key === "band" ? "BAND" : key === "mode" ? "MODE" : key === "country" ? "COUNTRY" : "";
      let input;
      if (k) {
        input = l.createEl("select");
        for (const v of ["", ...new Set(this.rows.map((r) => val(r.q.fields, k)).filter(Boolean))]) input.createEl("option", { value: v, text: v || "Todos" });
      } else input = l.createEl("input", { type: "text" });
      input.value = this.filter[key];
      input.oninput = () => {
        this.filter[key] = input.value;
        this.page = 0;
        draw();
      };
    }
    this.btn(controls, "Limpiar filtros", () => {
      this.filter = { query: "", band: "", mode: "", country: "", from: "", to: "" };
      this.page = 0;
      this.render();
    });
    draw();
  }
  files() {
    this.body.createEl("h3", { text: "Importar ADIF o CSV" });
    this.body.createEl("p", { text: "Se conservan los campos desconocidos y se omiten posibles duplicados solo si eleg\xEDs hacerlo. No se modifica el archivo original." });
    const file = this.body.createEl("input", { type: "file", attr: { accept: ".adi,.adif,.csv,text/plain,text/csv" } });
    const skip = this.body.createEl("label");
    const checkbox = skip.createEl("input", { type: "checkbox" });
    checkbox.checked = false;
    skip.appendText(" Omitir posibles duplicados");
    this.btn(this.body, "Importar", async () => {
      const selected = file.files?.[0];
      if (!selected) throw Error("Seleccion\xE1 un archivo ADIF o CSV.");
      const content = await selected.text();
      const parsed = { records: selected.name.toLowerCase().endsWith(".csv") ? parseCsv(content) : parseAdi(content).records };
      if (!parsed.records.length) throw Error("No hay registros para importar.");
      if (!await ask(this.app, "Importar contactos", "Se encontraron " + parsed.records.length + " registros. Se conservar\xE1n los valores y campos del archivo; CSV no conserva indicadores de tipo ADIF.", "Importar")) return;
      this.busy = true;
      this.importing = true;
      let added = 0, omitted = 0;
      try {
        const previous = new Set((await this.plugin.store.list()).result.map((r) => duplicateKey(r.q.fields)));
        for (const f of parsed.records) {
          if (checkbox.checked && previous.has(duplicateKey(f))) {
            omitted++;
            continue;
          }
          await this.plugin.store.save({ id: uid(), fields: f });
          previous.add(duplicateKey(f));
          added++;
        }
      } finally {
        this.importing = false;
        this.busy = false;
        await this.reload();
        new import_obsidian2.Notice("Importados: " + added + " \xB7 Omitidos: " + omitted, 8e3);
      }
    }, true);
    this.body.createEl("h3", { text: "Exportar libro completo" });
    this.body.createEl("p", { text: "Los archivos se crean dentro de HamLog/Exportaciones, en tu b\xF3veda." });
    for (const [ext, fn] of [["adi", writeAdi], ["csv", writeCsv]]) this.btn(this.body, "Exportar " + ext.toUpperCase(), async () => {
      const latest = await this.plugin.store.list();
      if (latest.errors.length && !await ask(this.app, "Exportaci\xF3n parcial", "Hay archivos ilegibles que no se incluir\xE1n. \xBFContinuar?", "Exportar")) return;
      const records = filterRecords(latest.result.map((r) => r.q), {}).map((q) => q.fields);
      await this.plugin.store.folder(ROOT + "/Exportaciones");
      const path = ROOT + "/Exportaciones/hamlog-" + (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-") + "-" + uid().slice(0, 8) + "." + ext;
      await this.app.vault.create(path, fn(records));
      new import_obsidian2.Notice("Exportado: " + path, 8e3);
    });
  }
  profiles() {
    this.body.createEl("h3", { text: "Perfiles de estaci\xF3n" });
    this.body.createEl("p", { text: "Guard\xE1 distintas combinaciones de ubicaci\xF3n, equipo, antena y potencia para reutilizarlas en nuevos contactos." });
    const profiles = this.plugin.data.profiles;
    for (const p of profiles) {
      const card = this.body.createDiv("hamlog-card");
      const name = card.createEl("input", { type: "text", value: p.label });
      const f = clone(p.fields);
      const grid = card.createDiv("hamlog-form");
      for (const [k, l] of stationFields) this.field(grid, f, k, l);
      const a = card.createDiv("hamlog-actions");
      this.btn(a, "Guardar perfil", async () => {
        p.label = name.value.trim() || "Estaci\xF3n";
        p.fields = f;
        await this.plugin.persist();
        this.render();
      });
      this.btn(a, this.plugin.data.active === p.id ? "Perfil predeterminado \u2713" : "Usar por defecto", async () => {
        this.plugin.data.active = p.id;
        await this.plugin.persist();
        this.render();
      });
      this.btn(a, "Eliminar", async () => {
        if (!await ask(this.app, "Eliminar perfil", "Los QSO ya registrados no se modifican.", "Eliminar")) return;
        this.plugin.data.profiles = profiles.filter((x) => x.id !== p.id);
        if (this.plugin.data.active === p.id) this.plugin.data.active = "";
        await this.plugin.persist();
        this.render();
      });
    }
    this.btn(this.body, "+ Agregar perfil", async () => {
      const p = { id: uid(), label: "Nueva estaci\xF3n", fields: {} };
      profiles.push(p);
      if (!this.plugin.data.active) this.plugin.data.active = p.id;
      await this.plugin.persist();
      this.render();
    }, true);
  }
};
