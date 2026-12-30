/*
DXCC data adapted from k0swe/dxcc-json (d9b36ad02e212ae2d2207422ffc5a373bfb67a26), Apache-2.0. Modified: compact subset of current entities and ambiguous-prefix handling.
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright 2021 Chris Keller

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

*/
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
var import_obsidian4 = require("obsidian");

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
  if (!validDate(val(f, "QSO_DATE"))) e.push("Fecha UTC inv\xE1lida (AAAA/MM/DD).");
  if (!validTime(val(f, "TIME_ON"))) e.push("Hora UTC inv\xE1lida (HH:MM o HH:MM:SS).");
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
    const tag2 = s.slice(start + 1, end).trim(), upper = tag2.toUpperCase();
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
    const m = /^([A-Z0-9_]+):(\d+)(?::([A-Z]))?$/i.exec(tag2);
    if (!m) throw Error("Etiqueta ADIF inv\xE1lida: " + tag2);
    const n = Number(m[2]);
    if (!Number.isSafeInteger(n) || n > s.length - pos) throw Error("Longitud ADIF inv\xE1lida: " + tag2);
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

// src/operating.ts
var submodes = {
  AM: [],
  ARDOP: [],
  ATV: [],
  CHIP: ["CHIP64", "CHIP128"],
  CLO: [],
  CONTESTI: [],
  CW: ["PCW"],
  DIGITALVOICE: ["C4FM", "DMR", "DSTAR", "FREEDV", "M17"],
  DOMINO: ["DOM-M", "DOM4", "DOM5", "DOM8", "DOM11", "DOM16", "DOM22", "DOM44", "DOM88", "DOMINOEX", "DOMINOF"],
  DYNAMIC: ["FREEDATA", "VARA HF", "VARA SATELLITE", "VARA FM 1200", "VARA FM 9600"],
  FAX: [],
  FM: [],
  FSK441: [],
  FSK: ["SCAMP_FAST", "SCAMP_SLOW", "SCAMP_VSLOW"],
  FT8: [],
  HELL: ["FMHELL", "FSKH105", "FSKH245", "FSKHELL", "HELL80", "HELLX5", "HELLX9", "HFSK", "PSKHELL", "SLOWHELL"],
  ISCAT: ["ISCAT-A", "ISCAT-B"],
  JT4: ["JT4A", "JT4B", "JT4C", "JT4D", "JT4E", "JT4F", "JT4G"],
  JT6M: [],
  JT9: ["JT9-1", "JT9-2", "JT9-5", "JT9-10", "JT9-30", "JT9A", "JT9B", "JT9C", "JT9D", "JT9E", "JT9E FAST", "JT9F", "JT9F FAST", "JT9G", "JT9G FAST", "JT9H", "JT9H FAST"],
  JT44: [],
  JT65: ["JT65A", "JT65B", "JT65B2", "JT65C", "JT65C2"],
  MFSK: ["FSQCALL", "FST4", "FST4W", "FT2", "FT4", "JS8", "JTMS", "JTTY", "MFSK4", "MFSK8", "MFSK11", "MFSK16", "MFSK22", "MFSK31", "MFSK32", "MFSK64", "MFSK64L", "MFSK128", "MFSK128L", "Q65"],
  MSK144: [],
  MTONE: ["SCAMP_OO", "SCAMP_OO_SLW"],
  MT63: [],
  OFDM: ["RIBBIT_PIX", "RIBBIT_SMS"],
  OLIVIA: ["OLIVIA 4/125", "OLIVIA 4/250", "OLIVIA 8/250", "OLIVIA 8/500", "OLIVIA 16/500", "OLIVIA 16/1000", "OLIVIA 32/1000"],
  OPERA: ["OPERA-BEACON", "OPERA-QSO"],
  PAC: ["PAC2", "PAC3", "PAC4"],
  PAX: ["PAX2"],
  PKT: [],
  PSK: "8PSK125,8PSK125F,8PSK125FL,8PSK250,8PSK250F,8PSK250FL,8PSK500,8PSK500F,8PSK1000,8PSK1000F,8PSK1200F,FSK31,PSK10,PSK31,PSK63,PSK63F,PSK63RC4,PSK63RC5,PSK63RC10,PSK63RC20,PSK63RC32,PSK125,PSK125C12,PSK125R,PSK125RC10,PSK125RC12,PSK125RC16,PSK125RC4,PSK125RC5,PSK250,PSK250C6,PSK250R,PSK250RC2,PSK250RC3,PSK250RC5,PSK250RC6,PSK250RC7,PSK500,PSK500C2,PSK500C4,PSK500R,PSK500RC2,PSK500RC3,PSK500RC4,PSK800C2,PSK800RC2,PSK1000,PSK1000C2,PSK1000R,PSK1000RC2,PSKAM10,PSKAM31,PSKAM50,PSKFEC31,QPSK31,QPSK63,QPSK125,QPSK250,QPSK500,SIM31".split(","),
  PSK2K: [],
  Q15: [],
  QRA64: ["QRA64A", "QRA64B", "QRA64C", "QRA64D", "QRA64E"],
  ROS: ["ROS-EME", "ROS-HF", "ROS-MF"],
  RTTY: ["ASCI"],
  RTTYM: [],
  SSB: ["LSB", "USB"],
  SSTV: [],
  T10: [],
  THOR: ["THOR-M", "THOR4", "THOR5", "THOR8", "THOR11", "THOR16", "THOR22", "THOR25X4", "THOR50X1", "THOR50X2", "THOR100"],
  THRB: ["THRBX", "THRBX1", "THRBX2", "THRBX4", "THROB1", "THROB2", "THROB4"],
  TOR: ["AMTORFEC", "GTOR", "NAVTEX", "SITORB"],
  V4: [],
  VOI: [],
  WINMOR: [],
  WSPR: []
};
var modes = Object.keys(submodes).sort((a, b) => {
  const common = ["SSB", "FM", "CW", "AM", "FT8", "MFSK", "RTTY", "DIGITALVOICE"];
  const rank = (x) => common.includes(x) ? common.indexOf(x) : 99;
  return rank(a) - rank(b) || a.localeCompare(b);
});
var dateKeys = ["QSO_DATE", "QSO_DATE_OFF", "QSLSDATE", "QSLRDATE"];
var timeKeys = ["TIME_ON", "TIME_OFF"];
function displayDate(s) {
  return /^\d{8}$/.test(s) ? s.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1/$2/$3") : s;
}
function displayTime(s) {
  return /^\d{4}(\d{2})?$/.test(s) ? s.match(/.{2}/g).join(":") : s;
}
function displayValue(k, s) {
  return dateKeys.includes(k) ? displayDate(s) : timeKeys.includes(k) ? displayTime(s) : s;
}
function inputValue(k, s) {
  return dateKeys.includes(k) ? s.replace(/[/\-]/g, "") : timeKeys.includes(k) ? s.replace(/:/g, "") : s;
}
var defaultReport = (mode) => ["SSB", "FM", "AM", "DIGITALVOICE", "ATV", "SSTV", "VOI"].includes(mode) ? "59" : ["CW", "RTTY", "PSK", "HELL", "OLIVIA", "TOR"].includes(mode) ? "599" : "";
function radioMemory(f) {
  const out = {};
  for (const k of ["BAND", "FREQ", "MODE", "SUBMODE"]) if (val(f, k)) put(out, k, val(f, k));
  const mode = val(out, "MODE");
  if (mode === "DSTAR" || mode === "C4FM" || mode === "DMR") {
    put(out, "MODE", "DIGITALVOICE");
    put(out, "SUBMODE", mode);
  } else if (mode === "FT4") {
    put(out, "MODE", "MFSK");
    put(out, "SUBMODE", "FT4");
  } else if (mode && !modes.includes(mode)) {
    delete out.MODE;
    delete out.SUBMODE;
  }
  if (!submodes[val(out, "MODE")]?.includes(val(out, "SUBMODE"))) delete out.SUBMODE;
  return out;
}
function newQso(profile, last, d = /* @__PURE__ */ new Date()) {
  const f = { ...profile, ...radioMemory(last), ...utcNow(d) };
  if (!val(f, "MODE")) put(f, "MODE", "SSB");
  const rst = defaultReport(val(f, "MODE"));
  put(f, "RST_SENT", rst);
  put(f, "RST_RCVD", rst);
  return f;
}

// src/directory.ts
var import_obsidian = require("obsidian");

// src/data/dxcc.json
var dxcc_default = [[1, "Canada", "^V[A-GOY][A-Z0-9/]*$", [1, 2, 3, 4, 5], [2, 3, 4, 9, 75], ["NA"]], [3, "Afghanistan", "^(YA|T6)[A-Z0-9/]*$", [21], [40], ["AS"]], [4, "Agal\xE9ga and Saint Brandon", "^3B[67][A-Z0-9/]*$", [39], [53], ["AF"]], [5, "\xC5land Islands", "^OH0[A-Z0-9/]*$", [15], [18], ["EU"]], [6, "Alaska", "^[KANW]L[A-Z0-9/]*$", [1], [1, 2], ["NA"]], [7, "Albania", "^ZA[A-Z0-9/]*$", [15], [28], ["EU"]], [9, "American Samoa", "^KH8[A-Z0-9/]*$", [32], [62], ["OC"]], [10, "Amsterdam and Saint-Paul Islands", "^FT\\/Z[A-Z0-9/]*$", [39], [68], ["AF"]], [11, "Andaman and Nicobar Islands", "^VU4[A-Z0-9/]*$", [26], [49], ["AS"]], [12, "Anguilla", "^VP2E[A-Z0-9/]*$", [8], [11], ["NA"]], [13, "Antarctica", "^(CE9|KC4)[A-Z0-9/]*$", [12, 13, 29, 30, 32, 38, 39], [67, 69, 70, 71, 72, 73, 74], ["AN"]], [14, "Armenia", "^EK[A-Z0-9/]*$", [21], [29], ["AS"]], [15, "Asiatic Russia", "^(U[A-I][089]|R[A-Z])[A-Z0-9/]*$", [16, 17, 18, 19, 23], [20, 21, 22, 23, 24, 25, 26, 30, 31, 32, 33, 34, 35, 75], ["AS"]], [16, "New Zealand Subantarctic Islands", "^ZL9[A-Z0-9/]*$", [32], [60], ["OC"]], [17, "Isla de Aves", "^YV0[A-Z0-9/]*$", [8], [11], ["NA"]], [18, "Azerbaijan", "^4[JK][A-Z0-9/]*$", [21], [29], ["AS"]], [20, "Baker and Howland Islands", "^KH1[A-Z0-9/]*$", [31], [61], ["OC"]], [21, "Balearic Islands", "^E[A-H]6[A-Z0-9/]*$", [14], [37], ["EU"]], [22, "Palau", "^T8[A-Z0-9/]*$", [27], [64], ["OC"]], [24, "Bouvet Island", "^3Y[A-Z0-9/]*$", [38], [67], ["AF"]], [27, "Belarus", "^E[U-W][A-Z0-9/]*$", [16], [29], ["EU"]], [29, "Canary Islands", "^E[A-H]8[A-Z0-9/]*$", [33], [36], ["AF"]], [31, "Phoenix Islands", "^T31[A-Z0-9/]*$", [31], [62], ["OC"]], [32, "Ceuta and Melilla", "^E[A-H]9[A-Z0-9/]*$", [33], [37], ["AF"]], [33, "Chagos Islands", "^VQ9[A-Z0-9/]*$", [39], [41], ["AF"]], [34, "Chatham Islands", "^ZL7[A-Z0-9/]*$", [32], [60], ["OC"]], [35, "Christmas Island", "^VK9X[A-Z0-9/]*$", [29], [54], ["OC"]], [36, "Clipperton Island", "^(FO|TX)[A-Z0-9/]*$", [7], [10], ["NA"]], [37, "Cocos Island", "^TI9[A-Z0-9/]*$", [7], [12], ["NA"]], [38, "Cocos (Keeling) Islands", "^VK9C[A-Z0-9/]*$", [29], [54], ["OC"]], [40, "Crete", "^(SV|J4)9[A-Z0-9/]*$", [20], [28], ["EU"]], [41, "Crozet Islands", "^FT\\/W[A-Z0-9/]*$", [39], [68], ["AF"]], [43, "Desecheo Island", "^KP5[A-Z0-9/]*$", [8], [11], ["NA"]], [45, "Dodecanese", "^(SV|J4)5[A-Z0-9/]*$", [20], [28], ["EU"]], [46, "East Malaysia", "^9M[68][A-Z0-9/]*$", [28], [54], ["OC"]], [47, "Easter Island", "^CE0[A-Z0-9/]*$", [12], [63], ["SA"]], [48, "Line Islands", "^T32[A-Z0-9/]*$", [31], [61, 63], ["OC"]], [49, "Equatorial Guinea", "^3C[A-Z0-9/]*$", [36], [47], ["AF"]], [50, "Mexico", "^X[A-I][A-Z0-9/]*$", [6], [10], ["NA"]], [51, "Eritrea", "^E3[A-Z0-9/]*$", [37], [48], ["AF"]], [52, "Estonia", "^ES[A-Z0-9/]*$", [15], [29], ["EU"]], [53, "Ethiopia", "^ET[A-Z0-9/]*$", [37], [48], ["AF"]], [54, "European Russia", "^(U[A-I][1-7]|R[A-Z])[A-Z0-9/]*$", [16], [19, 20, 29, 30], ["EU"]], [56, "Fernando de Noronha", "^P[P-Y]0F[A-Z0-9/]*$", [11], [13], ["SA"]], [60, "Bahamas", "^C6[A-Z0-9/]*$", [8], [11], ["NA"]], [61, "Franz Josef Land", "^R1/F[A-Z0-9/]*$", [40], [75], ["EU"]], [62, "Barbados", "^8P[A-Z0-9/]*$", [8], [11], ["NA"]], [63, "French Guiana", "^FY[A-Z0-9/]*$", [9], [12], ["SA"]], [64, "Bermuda", "^VP9[A-Z0-9/]*$", [5], [11], ["NA"]], [65, "British Virgin Is.", "^VP2V[A-Z0-9/]*$", [8], [11], ["NA"]], [66, "Belize", "^V3[A-Z0-9/]*$", [7], [11], ["NA"]], [69, "Cayman Islands", "^ZF[A-Z0-9/]*$", [8], [11], ["NA"]], [70, "Cuba", "^C[LMO][A-Z0-9/]*$", [8], [11], ["NA"]], [71, "Gal\xE1pagos Islands", "^H[CD]8[A-Z0-9/]*$", [10], [12], ["SA"]], [72, "Dominican Republic", "^HI[A-Z0-9/]*$", [8], [11], ["NA"]], [74, "El Salvador", "^(YS|HU)[A-Z0-9/]*$", [7], [11], ["NA"]], [75, "Georgia", "^4L[A-Z0-9/]*$", [21], [29], ["AS"]], [76, "Guatemala", "^T[GD][A-Z0-9/]*$", [7], [12], ["NA"]], [77, "Grenada", "^J3[A-Z0-9/]*$", [8], [11], ["NA"]], [78, "Haiti", "^HH[A-Z0-9/]*$", [8], [11], ["NA"]], [79, "Guadeloupe", "^(FG|TO)[A-Z0-9/]*$", [8], [11], ["NA"]], [80, "Honduras", "^H[QR][A-Z0-9/]*$", [7], [11], ["NA"]], [82, "Jamaica", "^6Y[A-Z0-9/]*$", [8], [11], ["NA"]], [84, "Martinique", "^(FM|TO)[A-Z0-9/]*$", [8], [11], ["NA"]], [86, "Nicaragua", "^(YN|H[67T])[A-Z0-9/]*$", [7], [11], ["NA"]], [88, "Panama", "^H[OP][A-Z0-9/]*$", [7], [11], ["NA"]], [89, "Turks and Caicos Islands", "^VP5[A-Z0-9/]*$", [8], [11], ["NA"]], [90, "Trinidad and Tobago", "^9[YZ][A-Z0-9/]*$", [9], [11], ["SA"]], [91, "Aruba", "^P4[A-Z0-9/]*$", [9], [11], ["SA"]], [94, "Antigua and Barbuda", "^V2[A-Z0-9/]*$", [8], [11], ["NA"]], [95, "Dominica", "^J7[A-Z0-9/]*$", [8], [11], ["NA"]], [96, "Montserrat", "^VP2M[A-Z0-9/]*$", [8], [11], ["NA"]], [97, "Saint Lucia", "^J6[A-Z0-9/]*$", [8], [11], ["NA"]], [98, "Saint Vincent and the Grenadines", "^J8[A-Z0-9/]*$", [8], [11], ["NA"]], [99, "Glorioso Islands", "^(FT\\/G|TO)[A-Z0-9/]*$", [39], [53], ["AF"]], [100, "Argentina", "^L[O-W][A-Z0-9/]*$", [13], [14, 16], ["SA"]], [103, "Guam", "^KH2[A-Z0-9/]*$", [27], [64], ["OC"]], [104, "Bolivia", "^CP[A-Z0-9/]*$", [10], [12, 14], ["SA"]], [105, "Guantanamo Bay", "^KG4[A-Z0-9/]*$", [8], [11], ["NA"]], [106, "Guernsey", "^G[UP][A-Z0-9/]*$", [14], [27], ["EU"]], [107, "Guinea", "^3X[A-Z0-9/]*$", [35], [46], ["AF"]], [108, "Brazil", "^(P[P-Y]|Z[V-Z])[A-Z0-9/]*$", [11], [12, 13, 15], ["SA"]], [109, "Guinea-Bissau", "^J5[A-Z0-9/]*$", [35], [46], ["AF"]], [110, "Hawaii", "^KH[67][A-Z0-9/]*$", [31], [61], ["OC"]], [111, "Heard Island and McDonald Islands", "^VK0[A-Z0-9/]*$", [39], [68], ["AF"]], [112, "Chile", "^C[A-E][A-Z0-9/]*$", [12], [14, 16], ["SA"]], [114, "Isle of Man", "^G[DT][A-Z0-9/]*$", [14], [27], ["EU"]], [116, "Colombia", "^(H[JK]|5[JK])[A-Z0-9/]*$", [9], [12], ["SA"]], [117, "International Telecommunication Union Headquarters", "^4U[A-Z0-9/]*$", [14], [28], ["EU"]], [118, "Jan Mayen", "^JX[A-Z0-9/]*$", [40], [18], ["EU"]], [120, "Ecuador", "^H[CD][A-Z0-9/]*$", [10], [12], ["SA"]], [122, "Jersey", "^G[JH][A-Z0-9/]*$", [14], [27], ["EU"]], [123, "Johnston Atoll", "^KH3[A-Z0-9/]*$", [31], [61], ["OC"]], [124, "Juan de Nova and Europa Islands", "^(FT\\/(?:J|E)|TO)[A-Z0-9/]*$", [39], [53], ["AF"]], [125, "Juan Fern\xE1ndez Islands", "^CE0[A-Z0-9/]*$", [12], [14], ["SA"]], [126, "Kaliningrad", "^[UR]A2[A-Z0-9/]*$", [15], [29], ["EU"]], [129, "Guyana", "^8R[A-Z0-9/]*$", [9], [12], ["SA"]], [130, "Kazakhstan", "^U[N-Q][A-Z0-9/]*$", [17], [29, 30, 31], ["AS"]], [131, "Kerguelen Islands", "^FT\\/X[A-Z0-9/]*$", [39], [68], ["AF"]], [132, "Paraguay", "^ZP[A-Z0-9/]*$", [11], [14], ["SA"]], [133, "Kermadec Islands", "^ZL8[A-Z0-9/]*$", [32], [60], ["OC"]], [135, "Kyrgyzstan", "^EX[A-Z0-9/]*$", [17], [30, 31], ["AS"]], [136, "Peru", "^O[A-C][A-Z0-9/]*$", [10], [12], ["SA"]], [137, "South Korea", "^(HL|6[K-N])[A-Z0-9/]*$", [25], [44], ["AS"]], [138, "Kure Atoll", "^KH7K[A-Z0-9/]*$", [31], [61], ["OC"]], [140, "Suriname", "^PZ[A-Z0-9/]*$", [9], [12], ["SA"]], [141, "Falkland Islands", "^VP8[A-Z0-9/]*$", [13], [16], ["SA"]], [142, "Lakshadweep", "^VU7[A-Z0-9/]*$", [22], [41], ["AS"]], [143, "Laos", "^XW[A-Z0-9/]*$", [26], [49], ["AS"]], [144, "Uruguay", "^C[V-X][A-Z0-9/]*$", [13], [14], ["SA"]], [145, "Latvia", "^YL[A-Z0-9/]*$", [15], [29], ["EU"]], [146, "Lithuania", "^LY[A-Z0-9/]*$", [15], [29], ["EU"]], [147, "Lord Howe Island", "^VK9L[A-Z0-9/]*$", [30], [60], ["OC"]], [148, "Venezuela", "^(Y[V-Y]|4M)[A-Z0-9/]*$", [9], [12], ["SA"]], [149, "Azores", "^CU[A-Z0-9/]*$", [14], [36], ["EU"]], [150, "Australia", "^(VK|AX)[A-Z0-9/]*$", [29, 30], [55, 58, 59], ["OC"]], [152, "Macao", "^XX9[A-Z0-9/]*$", [24], [44], ["AS"]], [153, "Macquarie Island", "^VK[07][A-Z0-9/]*$", [30], [60], ["OC"]], [157, "Nauru", "^C2[A-Z0-9/]*$", [31], [65], ["OC"]], [158, "Vanuatu", "^YJ[A-Z0-9/]*$", [32], [56], ["OC"]], [159, "Maldives", "^8Q[A-Z0-9/]*$", [22], [41], ["AS", "AF"]], [160, "Tonga", "^A3[A-Z0-9/]*$", [32], [62], ["OC"]], [161, "Malpelo Island", "^HK0[A-Z0-9/]*$", [9], [12], ["SA"]], [162, "New Caledonia", "^(FK|TX)[A-Z0-9/]*$", [32], [56], ["OC"]], [163, "Papua New Guinea", "^P2[A-Z0-9/]*$", [28], [51], ["OC"]], [165, "Mauritius", "^3B8[A-Z0-9/]*$", [39], [53], ["AF"]], [166, "Mariana Islands", "^KH0[A-Z0-9/]*$", [27], [64], ["OC"]], [167, "M\xE4rket Island", "^OJ0[A-Z0-9/]*$", [15], [18], ["EU"]], [168, "Marshall Islands", "^V7[A-Z0-9/]*$", [31], [65], ["OC"]], [169, "Mayotte", "^(FH|TO)[A-Z0-9/]*$", [39], [53], ["AF"]], [170, "New Zealand", "^Z[KL-M][A-Z0-9/]*$", [32], [60], ["OC"]], [171, "Mellish Reef", "^VK9M[A-Z0-9/]*$", [30], [56], ["OC"]], [172, "Pitcairn Islands", "^VP6[A-Z0-9/]*$", [32], [63], ["OC"]], [173, "Micronesia", "^V6[A-Z0-9/]*$", [27], [65], ["OC"]], [174, "Midway Atoll", "^KH4[A-Z0-9/]*$", [31], [61], ["OC"]], [175, "French Polynesia", "^(FO|TX)[A-Z0-9/]*$", [32], [63], ["OC"]], [176, "Fiji", "^3D2[A-Z0-9/]*$", [32], [56], ["OC"]], [177, "Minami-Tori-shima", "^JD1[A-Z0-9/]*$", [27], [90], ["OC"]], [179, "Moldova", "^ER[A-Z0-9/]*$", [16], [29], ["EU"]], [180, "Mount Athos", "^SV/A[A-Z0-9/]*$", [20], [28], ["EU"]], [181, "Mozambique", "^C[89][A-Z0-9/]*$", [37], [53], ["AF"]], [182, "Navassa Island", "^KP1[A-Z0-9/]*$", [8], [11], ["NA"]], [185, "Solomon Islands", "^H4[A-Z0-9/]*$", [28], [51], ["OC"]], [187, "Niger", "^5U[A-Z0-9/]*$", [35], [46], ["AF"]], [188, "Niue", "^E6[A-Z0-9/]*$", [32], [62], ["OC"]], [189, "Norfolk Island", "^VK9N[A-Z0-9/]*$", [32], [60], ["OC"]], [190, "Samoa", "^5W[A-Z0-9/]*$", [32], [62], ["OC"]], [191, "North Cook Islands", "^E5[A-Z0-9/]*$", [32], [62], ["OC"]], [192, "Ogasawara Islands", "^JD1[A-Z0-9/]*$", [27], [45], ["AS"]], [195, "Annob\xF3n", "^3C0[A-Z0-9/]*$", [36], [52], ["AF"]], [197, "Palmyra and Jarvis Islands", "^KH5[A-Z0-9/]*$", [31], [61, 62], ["OC"]], [199, "Peter I Island", "^3Y[A-Z0-9/]*$", [12], [72], ["AN"]], [201, "Prince Edward and Marion Islands", "^ZS8[A-Z0-9/]*$", [38], [57], ["AF"]], [202, "Puerto Rico", "^KP[34][A-Z0-9/]*$", [8], [11], ["NA"]], [203, "Andorra", "^C3[A-Z0-9/]*$", [14], [27], ["EU"]], [204, "Revillagigedo Islands", "^X[A-I]4[A-Z0-9/]*$", [6], [10], ["NA"]], [205, "Ascension Island", "^ZD8[A-Z0-9/]*$", [36], [66], ["AF"]], [206, "Austria", "^OE[A-Z0-9/]*$", [15], [28], ["EU"]], [207, "Rodrigues Island", "^3B9[A-Z0-9/]*$", [39], [53], ["AF"]], [209, "Belgium", "^O[N-T][A-Z0-9/]*$", [14], [27], ["EU"]], [211, "Sable Island", "^CY0[A-Z0-9/]*$", [5], [9], ["NA"]], [212, "Bulgaria", "^LZ[A-Z0-9/]*$", [20], [28], ["EU"]], [213, "Saint Martin", "^(FS|TO)[A-Z0-9/]*$", [8], [11], ["NA"]], [214, "Corsica", "^TK[A-Z0-9/]*$", [15], [28], ["EU"]], [215, "Cyprus", "^(5B|C4|P3)[A-Z0-9/]*$", [20], [39], ["AS"]], [216, "San Andr\xE9s and Providencia", "^HK0[A-Z0-9/]*$", [7], [11], ["NA"]], [217, "Desventuradas Islands", "^CE0[A-Z0-9/]*$", [12], [14], ["SA"]], [219, "Sao Tome and Principe", "^S9[A-Z0-9/]*$", [36], [47], ["AF"]], [221, "Denmark", "^O[U-WZ][A-Z0-9/]*$", [14], [18], ["EU"]], [222, "Faroe Islands", "^OY[A-Z0-9/]*$", [14], [18], ["EU"]], [223, "England", "^(G|GX|M)[A-Z0-9/]*$", [14], [27], ["EU"]], [224, "Finland", "^O[F-I][A-Z0-9/]*$", [15], [18], ["EU"]], [225, "Sardinia", "^I[SM]0[A-Z0-9/]*$", [15], [28], ["EU"]], [227, "France", "^F[A-Z0-9/]*$", [14], [27], ["EU"]], [230, "Germany", "^D[A-R][A-Z0-9/]*$", [14], [28], ["EU"]], [232, "Somalia", "^(T5|6O)[A-Z0-9/]*$", [37], [48], ["AF"]], [233, "Gibraltar", "^ZB2[A-Z0-9/]*$", [14], [37], ["EU"]], [234, "South Cook Islands", "^E5[A-Z0-9/]*$", [32], [62], ["OC"]], [235, "South Georgia Island", "^(?:VP0|VP8|LU)[A-Z0-9/]*$", [13], [73], ["SA"]], [236, "Greece", "^(S[V-Z]|J4)[A-Z0-9/]*$", [20], [28], ["EU"]], [237, "Greenland", "^OX[A-Z0-9/]*$", [40], [5, 75], ["NA"]], [238, "South Orkney Islands", "^(?:VP0|VP8|LU)[A-Z0-9/]*$", [13], [73], ["SA"]], [239, "Hungary", "^H[AG][A-Z0-9/]*$", [15], [28], ["EU"]], [240, "South Sandwich Islands", "^(?:VP0|VP8|LU)[A-Z0-9/]*$", [13], [73], ["SA"]], [241, "South Shetland Islands", "^(?:VP0|VP8|LU|CE9|HF0|4K1)[A-Z0-9/]*$", [13], [73], ["SA"]], [242, "Iceland", "^TF[A-Z0-9/]*$", [40], [17], ["EU"]], [245, "Ireland", "^E[IJ][A-Z0-9/]*$", [14], [27], ["EU"]], [246, "Sovereign Military Order of Malta", "^1A[A-Z0-9/]*$", [15], [28], ["EU"]], [248, "Italy", "^I[A-Z0-9/]*$", [15, 33], [28], ["EU"]], [249, "Saint Kitts and Nevis", "^V4[A-Z0-9/]*$", [8], [11], ["NA"]], [250, "St. Helena", "^ZD7[A-Z0-9/]*$", [36], [66], ["AF"]], [251, "Liechtenstein", "^HB0[A-Z0-9/]*$", [14], [28], ["EU"]], [252, "St. Paul Island", "^CY9[A-Z0-9/]*$", [5], [9], ["NA"]], [253, "Saint Peter and Saint Paul Archipelago", "^P[P-Y]0S[A-Z0-9/]*$", [11], [13], ["SA"]], [254, "Luxembourg", "^LX[A-Z0-9/]*$", [14], [27], ["EU"]], [256, "Madeira", "^CT3[A-Z0-9/]*$", [33], [36], ["AF"]], [257, "Malta", "^9H[A-Z0-9/]*$", [15], [28], ["EU"]], [259, "Svalbard", "^JW[A-Z0-9/]*$", [40], [18], ["EU"]], [260, "Monaco", "^3A[A-Z0-9/]*$", [14], [27], ["EU"]], [262, "Tajikistan", "^EY[A-Z0-9/]*$", [17], [30], ["AS"]], [263, "Netherlands", "^P[A-I][A-Z0-9/]*$", [14], [27], ["EU"]], [265, "Northern Ireland", "^G[IN][A-Z0-9/]*$", [14], [27], ["EU"]], [266, "Norway", "^L[A-N][A-Z0-9/]*$", [14], [18], ["EU"]], [269, "Poland", "^S[N-R][A-Z0-9/]*$", [15], [28], ["EU"]], [270, "Tokelau", "^ZK3[A-Z0-9/]*$", [31], [62], ["OC"]], [272, "Portugal", "^C[QRST][A-Z0-9/]*$", [14], [37], ["EU"]], [273, "Trindade and Martin Vaz", "^P[P-Y]0T[A-Z0-9/]*$", [11], [15], ["SA"]], [274, "Tristan da Cunha and Gough Islands", "^ZD9[A-Z0-9/]*$", [38], [66], ["AF"]], [275, "Romania", "^Y[O-R][A-Z0-9/]*$", [20], [28], ["EU"]], [276, "Tromelin Island", "^(FT\\/T|TO)[A-Z0-9/]*$", [39], [53], ["AF"]], [277, "Saint Pierre and Miquelon", "^FP[A-Z0-9/]*$", [5], [9], ["NA"]], [278, "San Marino", "^T7[A-Z0-9/]*$", [15], [28], ["EU"]], [279, "Scotland", "^G[MS][A-Z0-9/]*$", [14], [27], ["EU"]], [280, "Turkmenistan", "^EZ[A-Z0-9/]*$", [17], [30], ["AS"]], [281, "Spain", "^E[A-H][A-Z0-9/]*$", [14], [37], ["EU"]], [282, "Tuvalu", "^T2[A-Z0-9/]*$", [31], [65], ["OC"]], [283, "Sovereign Base Areas of Akrotiri and Dhekelia", "^ZC4[A-Z0-9/]*$", [20], [39], ["AS"]], [284, "Sweden", "^(S[A-M]|[78]S)[A-Z0-9/]*$", [14], [18], ["EU"]], [285, "US Virgin Islands", "^KP2[A-Z0-9/]*$", [8], [11], ["NA"]], [286, "Uganda", "^5X[A-Z0-9/]*$", [37], [48], ["AF"]], [287, "Switzerland", "^HB[A-Z0-9/]*$", [14], [28], ["EU"]], [288, "Ukraine", "^(U[R-Z]|E[M-O])[A-Z0-9/]*$", [16], [29], ["EU"]], [289, "United Nations Headquarters", "^4U[A-Z0-9/]*$", [5], [8], ["NA"]], [291, "United States of America", "^(K|W|N|A[A-K])[A-Z0-9/]*$", [3, 4, 5], [6, 7, 8], ["NA"]], [292, "Uzbekistan", "^U[J-M][A-Z0-9/]*$", [17], [30], ["AS"]], [293, "Viet Nam", "^(3W|XV)[A-Z0-9/]*$", [26], [49], ["AS"]], [294, "Wales", "^G[WC][A-Z0-9/]*$", [14], [27], ["EU"]], [295, "Vatican", "^HV[A-Z0-9/]*$", [15], [28], ["EU"]], [296, "Serbia", "^Y[TU][A-Z0-9/]*$", [15], [28], ["EU"]], [297, "Wake Island", "^KH9[A-Z0-9/]*$", [31], [65], ["OC"]], [298, "Wallis and Futuna Islands", "^FW[A-Z0-9/]*$", [32], [62], ["OC"]], [299, "West Malaysia", "^9M[24][A-Z0-9/]*$", [28], [54], ["AS"]], [301, "Gilbert Islands", "^T30[A-Z0-9/]*$", [31], [65], ["OC"]], [302, "Western Sahara", "^S0[A-Z0-9/]*$", [33], [46], ["AF"]], [303, "Willis Island", "^VK9W[A-Z0-9/]*$", [30], [55], ["OC"]], [304, "Bahrain", "^A9[A-Z0-9/]*$", [21], [39], ["AS"]], [305, "Bangladesh", "^S2[A-Z0-9/]*$", [22], [41], ["AS"]], [306, "Bhutan", "^A5[A-Z0-9/]*$", [22], [41], ["AS"]], [308, "Costa Rica", "^T[IE][A-Z0-9/]*$", [7], [11], ["NA"]], [309, "Myanmar", "^X[YZ][A-Z0-9/]*$", [26], [49], ["AS"]], [312, "Cambodia", "^XU[A-Z0-9/]*$", [26], [49], ["AS"]], [315, "Sri Lanka", "^4[P-S][A-Z0-9/]*$", [22], [41], ["AS"]], [318, "China", "^B[A-Z0-9/]*$", [23, 24], [33, 42, 43, 44], ["AS"]], [321, "Hong Kong", "^VR[A-Z0-9/]*$", [24], [44], ["AS"]], [324, "India", "^VU[A-Z0-9/]*$", [22], [41], ["AS"]], [327, "Indonesia", "^Y[B-H][A-Z0-9/]*$", [28], [51, 54], ["OC"]], [330, "Iran", "^E[PQ][A-Z0-9/]*$", [21], [40], ["AS"]], [333, "Iraq", "^YI[A-Z0-9/]*$", [21], [39], ["AS"]], [336, "Israel", "^4[XZ][A-Z0-9/]*$", [20], [39], ["AS"]], [339, "Japan", "^(J[A-S]|7[J-N])[A-Z0-9/]*$", [25], [45], ["AS"]], [342, "Jordan", "^JY[A-Z0-9/]*$", [20], [39], ["AS"]], [344, "Democratic People's Republic of Korea", "^P5[A-Z0-9/]*$", [25], [44], ["AS"]], [345, "Brunei Darussalam", "^V8[A-Z0-9/]*$", [28], [54], ["OC"]], [348, "Kuwait", "^9K[A-Z0-9/]*$", [21], [39], ["AS"]], [354, "Lebanon", "^OD[A-Z0-9/]*$", [20], [39], ["AS"]], [363, "Mongolia", "^J[T-V][A-Z0-9/]*$", [23], [32, 33], ["AS"]], [369, "Nepal", "^9N[A-Z0-9/]*$", [22], [42], ["AS"]], [370, "Oman", "^A4[A-Z0-9/]*$", [21], [39], ["AS"]], [372, "Pakistan", "^A[P-S][A-Z0-9/]*$", [21], [41], ["AS"]], [375, "Philippines", "^(D[U-Z]|4[D-I])[A-Z0-9/]*$", [27], [50], ["OC"]], [376, "Qatar", "^A7[A-Z0-9/]*$", [21], [39], ["AS"]], [378, "Saudi Arabia", "^HZ[A-Z0-9/]*$", [21], [39], ["AS"]], [379, "Seychelles", "^S7[A-Z0-9/]*$", [39], [53], ["AF"]], [381, "Singapore", "^9V[A-Z0-9/]*$", [28], [54], ["AS"]], [382, "Djibouti", "^J2[A-Z0-9/]*$", [37], [48], ["AF"]], [384, "Syria", "^YK[A-Z0-9/]*$", [20], [39], ["AS"]], [386, "Taiwan", "^B[U-X][A-Z0-9/]*$", [24], [44], ["AS"]], [387, "Thailand", "^(HS|E2)[A-Z0-9/]*$", [26], [49], ["AS"]], [390, "Turkey", "^T[A-C][A-Z0-9/]*$", [20], [39], ["EU", "AS"]], [391, "United Arab Emirates", "^A6[A-Z0-9/]*$", [21], [39], ["AS"]], [400, "Algeria", "^7(?:R|[T-Y])[A-Z0-9/]*$", [33], [37], ["AF"]], [401, "Angola", "^D[23][A-Z0-9/]*$", [36], [52], ["AF"]], [402, "Botswana", "^(?:A2|8O)[A-Z0-9/]*$", [38], [57], ["AF"]], [404, "Burundi", "^9U[A-Z0-9/]*$", [36], [52], ["AF"]], [406, "Cameroon", "^TJ[A-Z0-9/]*$", [36], [47], ["AF"]], [408, "Central African Republic", "^TL[A-Z0-9/]*$", [36], [47], ["AF"]], [409, "Cape Verde", "^D4[A-Z0-9/]*$", [35], [46], ["AF"]], [410, "Chad", "^TT[A-Z0-9/]*$", [36], [47], ["AF"]], [411, "Comoros", "^D6[A-Z0-9/]*$", [39], [53], ["AF"]], [412, "Republic of the Congo", "^TN[A-Z0-9/]*$", [36], [52], ["AF"]], [414, "Democratic Republic of the Congo", "^9[O-T][A-Z0-9/]*$", [36], [52], ["AF"]], [416, "Benin", "^TY[A-Z0-9/]*$", [35], [46], ["AF"]], [420, "Gabon", "^TR[A-Z0-9/]*$", [36], [52], ["AF"]], [422, "The Gambia", "^C5[A-Z0-9/]*$", [35], [46], ["AF"]], [424, "Ghana", "^9G[A-Z0-9/]*$", [35], [46], ["AF"]], [428, "C\xF4te d'Ivoire", "^TU[A-Z0-9/]*$", [35], [46], ["AF"]], [430, "Kenya", "^5[YZ][A-Z0-9/]*$", [37], [48], ["AF"]], [432, "Lesotho", "^7P[A-Z0-9/]*$", [38], [57], ["AF"]], [434, "Liberia", "^EL[A-Z0-9/]*$", [35], [46], ["AF"]], [436, "Libya", "^5A[A-Z0-9/]*$", [34], [38], ["AF"]], [438, "Madagascar", "^5R[A-Z0-9/]*$", [39], [53], ["AF"]], [440, "Malawi", "^7Q[A-Z0-9/]*$", [37], [53], ["AF"]], [442, "Mali", "^TZ[A-Z0-9/]*$", [35], [46], ["AF"]], [444, "Mauritania", "^5T[A-Z0-9/]*$", [35], [46], ["AF"]], [446, "Morocco", "^(?:CN|5[C-G])[A-Z0-9/]*$", [33], [37], ["AF"]], [450, "Nigeria", "^5N[A-Z0-9/]*$", [35], [46], ["AF"]], [452, "Zimbabwe", "^Z2[A-Z0-9/]*$", [38], [53], ["AF"]], [453, "R\xE9union", "^(FR|TO)[A-Z0-9/]*$", [39], [53], ["AF"]], [454, "Rwanda", "^9X[A-Z0-9/]*$", [36], [52], ["AF"]], [456, "Senegal", "^6[VW][A-Z0-9/]*$", [35], [46], ["AF"]], [458, "Sierra Leone", "^9L[A-Z0-9/]*$", [35], [46], ["AF"]], [460, "Rotuma Island", "^3D2[A-Z0-9/]*$", [32], [56], ["OC"]], [462, "South Africa", "^Z[R-U][A-Z0-9/]*$", [38], [57], ["AF"]], [464, "Namibia", "^V5[A-Z0-9/]*$", [38], [57], ["AF"]], [466, "Sudan", "^ST[A-Z0-9/]*$", [34], [47, 48], ["AF"]], [468, "Eswatini", "^3DA[A-Z0-9/]*$", [38], [57], ["AF"]], [470, "Tanzania", "^5[HI][A-Z0-9/]*$", [37], [53], ["AF"]], [474, "Tunisia", "^3V[A-Z0-9/]*$", [33], [37], ["AF"]], [478, "Egypt", "^SU[A-Z0-9/]*$", [34], [38], ["AF"]], [480, "Burkina Faso", "^XT[A-Z0-9/]*$", [35], [46], ["AF"]], [482, "Zambia", "^9[IJ][A-Z0-9/]*$", [36], [53], ["AF"]], [483, "Togo", "^5V[A-Z0-9/]*$", [35], [46], ["AF"]], [489, "Conway Reef", "^3D2[A-Z0-9/]*$", [32], [56], ["OC"]], [490, "Banaba", "^T33[A-Z0-9/]*$", [31], [65], ["OC"]], [492, "Yemen", "^7O[A-Z0-9/]*$", [21], [39], ["AS"]], [497, "Croatia", "^9A[A-Z0-9/]*$", [15], [28], ["EU"]], [499, "Slovenia", "^S5[A-Z0-9/]*$", [15], [28], ["EU"]], [501, "Bosnia-Herzegovina", "^E7[A-Z0-9/]*$", [15], [28], ["EU"]], [502, "North Macedonia", "^Z3[A-Z0-9/]*$", [15], [28], ["EU"]], [503, "Czech Republic", "^O[KL][A-Z0-9/]*$", [15], [28], ["EU"]], [504, "Slovakia", "^OM[A-Z0-9/]*$", [15], [28], ["EU"]], [505, "Pratas Island", "^BV9P[A-Z0-9/]*$", [24], [44], ["AS"]], [506, "Scarborough Shoal", "^BS7[A-Z0-9/]*$", [27], [50], ["AS"]], [507, "Temotu Province", "^H40[A-Z0-9/]*$", [32], [51], ["OC"]], [508, "Austral Islands", "^(FO|TO)[A-Z0-9/]*$", [32], [63], ["OC"]], [509, "Marquesas Islands", "^(FO|TX)[A-Z0-9/]*$", [31], [63], ["OC"]], [510, "Palestine", "^E4[A-Z0-9/]*$", [20], [39], ["AS"]], [511, "Timor-Leste", "^4W[A-Z0-9/]*$", [28], [54], ["OC"]], [512, "Chesterfield Islands", "^(FK|TX)[A-Z0-9/]*$", [30], [56], ["OC"]], [513, "Ducie Island", "^VP6[A-Z0-9/]*$", [32], [63], ["OC"]], [514, "Montenegro", "^4O[A-Z0-9/]*$", [15], [28], ["EU"]], [515, "Swains Island", "^KH8[A-Z0-9/]*$", [32], [62], ["OC"]], [516, "Saint Barth\xE9lemy", "^(FJ|TO)[A-Z0-9/]*$", [8], [11], ["NA"]], [517, "Cura\xE7ao", "^PJ2[A-Z0-9/]*$", [9], [11], ["SA"]], [518, "Sint Maarten", "^PJ7[A-Z0-9/]*$", [8], [11], ["NA"]], [519, "Saba and Sint Eustatius", "^PJ[56][A-Z0-9/]*$", [8], [11], ["NA"]], [520, "Bonaire", "^PJ4[A-Z0-9/]*$", [9], [11], ["SA"]], [521, "South Sudan", "^Z8[A-Z0-9/]*$", [34], [48], ["AF"]], [522, "Kosovo", "^Z6[A-Z0-9/]*$", [15], [28], ["EU"]]];

// src/lookup-core.ts
var identityKeys = ["NAME", "QTH", "COUNTRY", "GRIDSQUARE", "DXCC", "CQZ", "ITUZ", "CONT", "STATE", "QSL_VIA"];
var entries = dxcc_default.flatMap((row) => {
  try {
    return [{ row, re: new RegExp(row[2], "i") }];
  } catch {
    return [];
  }
});
var validCall = (c) => /^(?=.*[A-Z])(?=.*\d)[A-Z0-9]+(?:\/[A-Z0-9]+)*$/.test(c) && c.length >= 3 && c.length <= 30;
var asText = (x) => typeof x === "string" ? x.trim() : typeof x === "number" && Number.isFinite(x) ? String(x) : "";
function fieldsFrom(map) {
  const f = {};
  for (const k of identityKeys) {
    const v = asText(map[k]);
    if (!v) continue;
    if (k === "GRIDSQUARE" && !/^[A-R]{2}\d{2}([A-X]{2}(\d{2}([A-X]{2})?)?)?$/i.test(v)) continue;
    if (k === "DXCC" && (!/^\d{1,3}$/.test(v) || Number(v) < 1)) continue;
    if (k === "CQZ" && (!/^\d{1,2}$/.test(v) || +v < 1 || +v > 40)) continue;
    if (k === "ITUZ" && (!/^\d{1,2}$/.test(v) || +v < 1 || +v > 90)) continue;
    put(f, k, k === "GRIDSQUARE" ? v.toUpperCase() : v);
  }
  return f;
}
function prefixLookup(call) {
  if (!validCall(call) || call.includes("/")) return null;
  const matches = entries.filter((x) => x.re.test(call));
  let best = matches.length === 1 ? matches[0] : void 0;
  if (!best && /^L[O-W]\d[A-Z]+$/.test(call)) best = matches.find((x) => x.row[0] === 100);
  if (!best && /^E[A-H][689][A-Z]+$/.test(call)) {
    const exact = matches.filter((x) => x.row[0] !== 281);
    if (exact.length === 1) best = exact[0];
  }
  if (!best) return null;
  const [code, name, , cq, itu, cont] = best.row;
  return { source: "DXCC local", fields: fieldsFrom({ DXCC: code, COUNTRY: name, CQZ: cq.length === 1 ? cq[0] : null, ITUZ: itu.length === 1 ? itu[0] : null, CONT: cont.length === 1 ? cont[0] : null }), note: "Estimaci\xF3n por prefijo; verific\xE1 la ubicaci\xF3n real." };
}
function historyLookup(call, records) {
  const rows = records.filter((r) => val(r.fields, "CALL").toUpperCase() === call).sort((a, b) => (val(b.fields, "QSO_DATE") + val(b.fields, "TIME_ON")).localeCompare(val(a.fields, "QSO_DATE") + val(a.fields, "TIME_ON")));
  const f = {};
  if (rows.length) {
    for (const k of identityKeys) if (val(rows[0].fields, k)) put(f, k, val(rows[0].fields, k));
  }
  return Object.keys(f).length ? { source: "Historial", fields: f } : null;
}
function hamqthFields(x) {
  return { source: "HamQTH", officialCall: asText(x?.callsign).toUpperCase(), fields: fieldsFrom({ NAME: x?.name || x?.nick, QTH: x?.qth, COUNTRY: x?.country, DXCC: x?.dxcc, CQZ: x?.cq, ITUZ: x?.itu, CONT: x?.continent, GRIDSQUARE: x?.location?.grid }) };
}
function publicDxccFields(x) {
  return { source: "DXCC HamQTH", officialCall: asText(x?.callsign).toUpperCase(), fields: fieldsFrom({ COUNTRY: x?.entity?.name, DXCC: x?.entity?.adif, CQZ: x?.waz, ITUZ: x?.itu, CONT: x?.continent }), note: "Estimaci\xF3n DXCC; verific\xE1 la ubicaci\xF3n real." };
}
function qrzFields(get) {
  return { source: "QRZ", officialCall: get("call").toUpperCase(), fields: fieldsFrom({ NAME: get("name_fmt") || [get("fname"), get("name")].filter(Boolean).join(" "), QTH: get("addr2"), COUNTRY: get("land"), GRIDSQUARE: get("grid"), DXCC: get("dxcc"), CQZ: get("cqzone"), ITUZ: get("ituzone"), STATE: get("state"), QSL_VIA: get("qslmgr") }) };
}
function applySuggestions(f, owned, suggestions) {
  for (const s of suggestions) {
    const code = val(f, "DXCC"), incoming = val(s.fields, "DXCC");
    for (const k of identityKeys) {
      if (code && incoming && +code !== +incoming && ["COUNTRY", "DXCC", "CQZ", "ITUZ", "CONT", "GRIDSQUARE", "QTH", "STATE"].includes(k)) continue;
      const v = val(s.fields, k);
      if (!v || val(f, k)) continue;
      put(f, k, v);
      owned[k] = { value: v, source: s.source };
    }
  }
}
function clearOwned(f, owned) {
  for (const [k, x] of Object.entries(owned)) {
    if (val(f, k) === x.value) delete f[k];
    delete owned[k];
  }
}

// src/directory.ts
var QRZ = "https://xmldata.qrz.com/xml/current/";
var HAM = "https://www.hamqth.com/api/v2";
async function bounded(p) {
  let timer;
  try {
    return await Promise.race([p, new Promise((_, reject) => {
      timer = setTimeout(() => reject(Error("timeout")), 8500);
    })]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
function xml(s) {
  const d = new DOMParser().parseFromString(s, "application/xml");
  if (d.getElementsByTagName("parsererror").length) throw Error("XML inv\xE1lido");
  return d;
}
var tag = (d, k) => d.getElementsByTagNameNS("*", k)[0]?.textContent?.trim() || "";
var Directory = class {
  constructor() {
    // Only in live memory. Never written to plugin settings, vault, or logs.
    this.qrzUser = "";
    this.qrzPassword = "";
    this.qrzToken = "";
    this.hamKey = "";
    this.generation = 0;
    this.qrzLimited = false;
    this.qrzStatus = "Sin configurar";
    this.retryAfter = 0;
  }
  get qrzUsername() {
    return this.qrzUser;
  }
  get qrzConnectionStatus() {
    return this.qrzStatus;
  }
  get qrzConfigured() {
    return !!(this.qrzUser && this.qrzPassword);
  }
  get hamConfigured() {
    return !!this.hamKey;
  }
  configure(user, password, key) {
    this.qrzUser = user.trim();
    this.qrzPassword = password;
    this.hamKey = key.trim();
    this.qrzToken = "";
    this.qrzLimited = false;
    this.retryAfter = 0;
    this.loginPending = void 0;
    this.qrzStatus = this.qrzConfigured ? "QRZ configurado \xB7 sin comprobar" : "Sin configurar";
    this.generation++;
  }
  clear() {
    this.configure("", "", "");
  }
  clearQrz() {
    this.configure("", "", this.hamKey);
  }
  clearHam() {
    this.hamKey = "";
    this.generation++;
  }
  update(user, password, key) {
    if (user || password) this.configure(user || this.qrzUser, password || this.qrzPassword, key || this.hamKey);
    else if (key) this.hamKey = key.trim();
  }
  exportLocal() {
    return JSON.stringify({ user: this.qrzUser, password: this.qrzPassword, key: this.hamKey });
  }
  importLocal(raw) {
    try {
      const x = JSON.parse(raw);
      this.configure(typeof x.user === "string" ? x.user : "", typeof x.password === "string" ? x.password : "", typeof x.key === "string" ? x.key : "");
    } catch {
      this.clear();
    }
  }
  async qrzPost(params) {
    const r = await bounded((0, import_obsidian.requestUrl)({ url: QRZ, method: "POST", contentType: "application/x-www-form-urlencoded", body: new URLSearchParams(params).toString(), throw: false }));
    if (r.status !== 200) throw Error("QRZ HTTP");
    return xml(r.text);
  }
  loginResult(ok, limited, status) {
    this.qrzStatus = status;
    return { ok, limited, status };
  }
  async testQrzLogin(force = false) {
    if (!this.qrzConfigured) return this.loginResult(false, false, "Ingres\xE1 usuario y contrase\xF1a QRZ.");
    if (this.qrzToken && !force) return this.loginResult(true, this.qrzLimited, this.qrzLimited ? "Sesi\xF3n QRZ iniciada \xB7 acceso gratuito limitado" : "Sesi\xF3n QRZ iniciada");
    if (this.loginPending) return this.loginPending;
    if (Date.now() < this.retryAfter && !force) return { ok: false, limited: false, status: this.qrzStatus };
    const gen = this.generation;
    const run = async () => {
      try {
        const login = await this.qrzPost({ username: this.qrzUser, password: this.qrzPassword, agent: "HamLog" });
        if (gen !== this.generation) return { ok: false, limited: false, status: "Configuraci\xF3n modificada" };
        const key = tag(login, "Key"), err = tag(login, "Error"), msg = tag(login, "Message"), sub = tag(login, "SubExp");
        if (!key) {
          this.qrzToken = "";
          this.retryAfter = Date.now() + 6e4;
          const status = /password|username|login|auth/i.test(err) ? "QRZ rechaz\xF3 el usuario o la contrase\xF1a." : /subscriber|subscription/i.test(err + " " + msg) ? "QRZ no habilit\xF3 una sesi\xF3n XML con esta cuenta." : "QRZ no autoriz\xF3 la sesi\xF3n XML.";
          return this.loginResult(false, false, status);
        }
        this.qrzToken = key;
        this.qrzLimited = sub.toLowerCase() === "non-subscriber" || /subscription.*required|non.subscriber/i.test(err + " " + msg);
        this.retryAfter = 0;
        return this.loginResult(true, this.qrzLimited, this.qrzLimited ? "Sesi\xF3n QRZ iniciada \xB7 acceso gratuito limitado" : "Sesi\xF3n QRZ iniciada \xB7 acceso XML disponible");
      } catch {
        if (gen !== this.generation) return { ok: false, limited: false, status: "Configuraci\xF3n modificada" };
        this.retryAfter = Date.now() + 3e4;
        this.qrzToken = "";
        return this.loginResult(false, false, "No se pudo conectar a QRZ. Revis\xE1 Internet y volv\xE9 a probar.");
      }
    };
    const task = run();
    this.loginPending = task;
    try {
      return await task;
    } finally {
      if (this.loginPending === task) this.loginPending = void 0;
    }
  }
  async qrz(call) {
    if (!this.qrzConfigured) return { status: "QRZ sin configurar" };
    const gen = this.generation;
    try {
      for (let i = 0; i < 2; i++) {
        if (gen !== this.generation) return { status: "Configuraci\xF3n modificada" };
        const login = await this.testQrzLogin();
        if (!login.ok) return { status: login.status };
        const doc = await this.qrzPost({ s: this.qrzToken, callsign: call });
        if (gen !== this.generation) return { status: "Configuraci\xF3n modificada" };
        const err = tag(doc, "Error"), msg = tag(doc, "Message");
        if (/session.*(expir|timeout|invalid)|invalid.*session/i.test(err) && i === 0) {
          this.qrzToken = "";
          continue;
        }
        const node = doc.getElementsByTagNameNS("*", "Callsign")[0];
        const key = tag(doc, "Key");
        if (key) this.qrzToken = key;
        else this.qrzToken = "";
        const limited = this.qrzLimited || /subscription|subscriber/i.test(err + " " + msg) || tag(doc, "SubExp").toLowerCase() === "non-subscriber";
        if (!node) return { status: limited ? "QRZ limita la consulta sin suscripci\xF3n" : err ? "QRZ no devolvi\xF3 el indicativo" : "QRZ sin datos" };
        const suggestion = qrzFields((k) => tag(node, k));
        return { suggestion, status: limited ? "QRZ: acceso gratuito limitado" : "QRZ respondi\xF3" };
      }
      return { status: "QRZ sin sesi\xF3n" };
    } catch {
      return { status: "QRZ no disponible" };
    }
  }
  async ham(call) {
    if (!this.hamConfigured) return { status: "HamQTH sin clave" };
    try {
      const r = await bounded((0, import_obsidian.requestUrl)({ url: HAM + "/callbook/" + encodeURIComponent(call) + "?app=HamLog", headers: { Authorization: "Bearer " + this.hamKey }, throw: false }));
      if (r.status === 401) return { status: "Clave HamQTH inv\xE1lida o revocada" };
      if (r.status === 404) return { status: "HamQTH sin coincidencia" };
      if (r.status !== 200) return { status: "HamQTH no disponible" };
      return { suggestion: hamqthFields(r.json), status: "HamQTH respondi\xF3" };
    } catch {
      return { status: "HamQTH no disponible" };
    }
  }
  async dxcc(call, date) {
    try {
      const r = await bounded((0, import_obsidian.requestUrl)({ url: HAM + "/dxcc?" + new URLSearchParams({ callsign: call, .../^\d{8}$/.test(date) ? { date: date.slice(0, 4) + "-" + date.slice(4, 6) + "-" + date.slice(6) } : {} }).toString(), throw: false }));
      if (r.status !== 200) return { status: "DXCC en l\xEDnea sin coincidencia" };
      return { suggestion: publicDxccFields(r.json), status: "DXCC en l\xEDnea respondi\xF3" };
    } catch {
      return { status: "DXCC en l\xEDnea no disponible" };
    }
  }
};

// src/settings.ts
var import_obsidian2 = require("obsidian");
var SECRET = "hamlog-directory";
var labels = { NAME: "Nombre", QTH: "Localidad", COUNTRY: "Pa\xEDs", GRIDSQUARE: "Grid locator", DXCC: "DXCC", CQZ: "Zona CQ", ITUZ: "Zona ITU", STATE: "Provincia / estado", QSL_VIA: "QSL v\xEDa" };
function renderDirectorySettings(root, plugin) {
  root.empty();
  root.addClass("hamlog-settings");
  const service = plugin.directory;
  const app = plugin.app;
  root.createEl("h2", { text: "Directorios de radioaficionados" });
  const opt = root.createEl("label", { cls: "hamlog-settings-toggle" });
  const automatic = opt.createEl("input", { type: "checkbox" });
  automatic.checked = plugin.data.onlineLookup;
  opt.appendText(" Autocompletar indicativos por Internet");
  root.createEl("p", { text: "Al escribir un indicativo en HamLog, se consulta el directorio habilitado. Si no hay conexi\xF3n, se usa el historial y la base DXCC local.", cls: "hamlog-settings-help" });
  automatic.onchange = () => {
    plugin.data.onlineLookup = automatic.checked;
    plugin.notifyDirectoryChanged();
    void plugin.persist().catch(() => {
      feedback("No se pudo guardar la configuraci\xF3n.", false);
    });
  };
  const card = root.createDiv("hamlog-settings-card");
  const h = card.createDiv("hamlog-settings-head");
  h.createEl("h3", { text: "QRZ.com" });
  h.createSpan({ text: "API XML oficial", cls: "hamlog-settings-provider" });
  card.createEl("p", { text: "Us\xE1 tu cuenta de QRZ. La cuenta gratuita permite probar la conexi\xF3n, pero QRZ puede limitar los datos que devuelve.", cls: "hamlog-settings-help" });
  const field = (parent, name, type, placeholder = "") => {
    const l = parent.createEl("label", { cls: "hamlog-settings-field" });
    l.createSpan({ text: name });
    return l.createEl("input", { type, attr: { placeholder, autocomplete: "off" } });
  };
  const user = field(card, "Usuario de QRZ", "text", "Indicativo o usuario");
  user.value = service.qrzUsername;
  const pass = field(card, "Contrase\xF1a", "password", service.qrzConfigured ? "Contrase\xF1a guardada \xB7 dej\xE1 vac\xEDo para conservar" : "Tu contrase\xF1a de QRZ");
  const remember = card.createEl("label", { cls: "hamlog-settings-toggle" });
  const check = remember.createEl("input", { type: "checkbox" });
  check.disabled = !app.secretStorage;
  check.checked = !!app.secretStorage && (!!app.secretStorage.getSecret(SECRET) || !service.qrzConfigured);
  remember.appendText(" Recordar en este dispositivo");
  card.createEl("div", { text: app.secretStorage ? "Se guarda en SecretStorage de Obsidian, fuera de la b\xF3veda." : "Esta versi\xF3n de Obsidian solo permite recordar las credenciales durante la sesi\xF3n.", cls: "hamlog-settings-help" });
  const status = card.createDiv({ text: service.qrzConnectionStatus, cls: "hamlog-settings-status" });
  let busy = false;
  function feedback(message, ok) {
    status.setText(message);
    status.toggleClass("hamlog-ok", ok);
    status.toggleClass("hamlog-error", !ok);
  }
  const actions = card.createDiv("hamlog-settings-actions");
  const connect = actions.createEl("button", { text: "Guardar y conectar", cls: "mod-cta" });
  const logout = actions.createEl("button", { text: "Desconectar QRZ" });
  const test = card.createDiv("hamlog-settings-test");
  const call = field(test, "Indicativo de prueba (opcional)", "text", "Ej.: tu indicativo");
  call.value = validCall(service.qrzUsername.toUpperCase()) ? service.qrzUsername.toUpperCase() : "";
  const tryCall = test.createEl("button", { text: "Probar b\xFAsqueda" });
  const output = test.createDiv("hamlog-test-result");
  const website = card.createEl("a", { text: "Abrir QRZ en el navegador \u2197", href: "https://www.qrz.com/" });
  website.target = "_blank";
  website.rel = "noopener noreferrer";
  function buttons(disabled) {
    busy = disabled;
    for (const b of [connect, logout, tryCall, saveHam, removeHam]) b.disabled = disabled;
  }
  function rememberCredentials() {
    if (app.secretStorage) app.secretStorage.setSecret(SECRET, check.checked ? service.exportLocal() : "");
  }
  async function connectQrz() {
    const username = user.value.trim();
    const password = pass.value;
    if (!username || !password && (!service.qrzConfigured || username !== service.qrzUsername)) {
      feedback("Ingres\xE1 el usuario y la contrase\xF1a de QRZ.", false);
      return false;
    }
    if (password) service.update(username, password, "");
    feedback("Conectando con QRZ\u2026", true);
    const result = await service.testQrzLogin(true);
    feedback(result.status, result.ok);
    if (result.ok) {
      rememberCredentials();
      plugin.data.onlineLookup = true;
      automatic.checked = true;
      await plugin.persist();
      pass.value = "";
      pass.placeholder = "Contrase\xF1a guardada \xB7 dej\xE1 vac\xEDo para conservar";
      if (!call.value && validCall(username.toUpperCase())) call.value = username.toUpperCase();
      plugin.notifyDirectoryChanged();
    }
    return result.ok;
  }
  connect.onclick = async () => {
    if (busy) return;
    buttons(true);
    output.empty();
    try {
      await connectQrz();
    } catch {
      feedback("No se pudo completar la conexi\xF3n o guardar la configuraci\xF3n.", false);
    } finally {
      buttons(false);
    }
  };
  logout.onclick = () => {
    if (busy) return;
    service.clearQrz();
    rememberCredentials();
    user.value = pass.value = "";
    pass.placeholder = "Tu contrase\xF1a de QRZ";
    output.empty();
    feedback("QRZ desconectado.", false);
    plugin.notifyDirectoryChanged();
  };
  tryCall.onclick = async () => {
    if (busy) return;
    const c = call.value.trim().toUpperCase();
    if (!validCall(c)) {
      output.setText("Ingres\xE1 un indicativo v\xE1lido.");
      return;
    }
    buttons(true);
    output.setText("Consultando QRZ\u2026");
    try {
      if (!service.qrzConfigured || pass.value || user.value.trim() !== service.qrzUsername) {
        if (!await connectQrz()) {
          output.setText("No se pudo iniciar la sesi\xF3n.");
          return;
        }
      }
      const r = await service.qrz(c);
      output.empty();
      output.createEl("p", { text: r.status });
      const f = r.suggestion?.fields;
      if (!f || !Object.keys(f).length) {
        output.createEl("p", { text: "QRZ no entreg\xF3 campos utilizables. La cuenta gratuita puede limitar esta consulta." });
        return;
      }
      const dl = output.createEl("dl");
      if (r.suggestion?.officialCall) {
        dl.createEl("dt", { text: "Indicativo devuelto" });
        dl.createEl("dd", { text: r.suggestion.officialCall });
      }
      for (const k of Object.keys(labels)) {
        const v = val(f, k);
        if (v) {
          dl.createEl("dt", { text: labels[k] });
          dl.createEl("dd", { text: v });
        }
      }
      output.createEl("p", { text: "Estos son los datos reales que entreg\xF3 QRZ. La prueba no crea un QSO.", cls: "hamlog-settings-help" });
    } catch {
      output.setText("No se pudo completar la consulta.");
    } finally {
      buttons(false);
    }
  };
  const ham = root.createDiv("hamlog-settings-card");
  ham.createEl("h3", { text: "HamQTH (alternativa gratuita)" });
  ham.createEl("p", { text: "Opcional. Necesita una cuenta gratuita y una clave API; no tiene costo de suscripci\xF3n.", cls: "hamlog-settings-help" });
  const key = field(ham, "Clave API HamQTH", "password", service.hamConfigured ? "Clave guardada" : "hqk_\u2026");
  const hamStatus = ham.createDiv({ text: service.hamConfigured ? "HamQTH configurado" : "HamQTH sin configurar", cls: "hamlog-settings-help" });
  const ha = ham.createDiv("hamlog-settings-actions");
  const saveHam = ha.createEl("button", { text: "Guardar clave" });
  const removeHam = ha.createEl("button", { text: "Desconectar HamQTH" });
  saveHam.onclick = () => {
    if (!/^hqk_[a-f0-9]{64}$/i.test(key.value.trim())) {
      hamStatus.setText("Ingres\xE1 una clave API v\xE1lida de HamQTH.");
      return;
    }
    service.update("", "", key.value);
    rememberCredentials();
    key.value = "";
    key.placeholder = "Clave guardada";
    hamStatus.setText("HamQTH configurado.");
    plugin.notifyDirectoryChanged();
  };
  removeHam.onclick = () => {
    service.clearHam();
    rememberCredentials();
    key.value = "";
    key.placeholder = "hqk_\u2026";
    hamStatus.setText("HamQTH desconectado.");
    plugin.notifyDirectoryChanged();
  };
  const hamLink = ham.createEl("a", { text: "Abrir HamQTH \u2197", href: "https://www.hamqth.com/" });
  hamLink.target = "_blank";
  hamLink.rel = "noopener noreferrer";
}
var HamLogSettings = class extends import_obsidian2.PluginSettingTab {
  constructor(app, hamlog) {
    super(app, hamlog);
    this.hamlog = hamlog;
  }
  display() {
    renderDirectorySettings(this.containerEl, this.hamlog);
  }
  hide() {
    this.containerEl.empty();
  }
};
var HamLogDirectoryModal = class extends import_obsidian2.Modal {
  constructor(app, hamlog) {
    super(app);
    this.hamlog = hamlog;
  }
  onOpen() {
    this.titleEl.setText("Ajustes de HamLog");
    renderDirectorySettings(this.contentEl, this.hamlog);
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/store.ts
var import_obsidian3 = require("obsidian");

// src/properties.ts
var own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
var fieldName = /^[A-Z0-9_]+$/;
var propName = /^[a-z0-9_]+$/;
var reserved = /* @__PURE__ */ new Set(["type", "id", "fields", "cssclasses", "tags", "aliases", "hamlog_schema", "hamlog_adif_keys", "__proto__", "constructor", "prototype"]);
var dates = /* @__PURE__ */ new Set(["QSO_DATE", "QSO_DATE_OFF", "QSLSDATE", "QSLRDATE", "LOTW_QSLSDATE", "LOTW_QSLRDATE", "EQSL_QSLSDATE", "EQSL_QSLRDATE"]);
var times = /* @__PURE__ */ new Set(["TIME_ON", "TIME_OFF"]);
var numeric = /* @__PURE__ */ new Set(["FREQ", "FREQ_RX", "TX_PWR", "RX_PWR", "DISTANCE", "DXCC", "MY_DXCC", "CQZ", "ITUZ", "MY_CQ_ZONE", "MY_ITU_ZONE"]);
function validateFields(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw Error("Campos ADIF inv\xE1lidos.");
  const fields = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!fieldName.test(k) || !v || typeof v.value !== "string" || v.type !== void 0 && (typeof v.type !== "string" || !/^[A-Z]$/.test(v.type))) throw Error("Campo ADIF inv\xE1lido: " + k);
    fields[k] = { value: v.value, ...v.type !== void 0 ? { type: v.type } : {} };
  }
  return fields;
}
function dateField(k, f) {
  return dates.has(k) || f.type === "D";
}
function timeField(k, f) {
  return times.has(k) || f.type === "T";
}
function projected(k, f) {
  const s = f.value;
  if (dateField(k, f) && validDate(s)) return s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6);
  if (timeField(k, f) && validTime(s)) return s.match(/.{2}/g).join(":");
  if (numeric.has(k) && /^[+-]?\d+(\.\d+)?$/.test(s) && Number.isFinite(Number(s)) && Math.abs(Number(s)) <= Number.MAX_SAFE_INTEGER && s.replace(/[^0-9]/g, "").length <= 15) return Number(s);
  return s;
}
function mapping(meta) {
  if (meta.hamlog_schema !== 2 || !meta.hamlog_adif_keys || typeof meta.hamlog_adif_keys !== "object" || Array.isArray(meta.hamlog_adif_keys)) throw Error("Esquema de propiedades HamLog inv\xE1lido.");
  const out = /* @__PURE__ */ Object.create(null), seen = /* @__PURE__ */ new Set();
  for (const [k, p] of Object.entries(meta.hamlog_adif_keys)) {
    if (!fieldName.test(k) || typeof p !== "string" || !propName.test(p) || reserved.has(p) || p.startsWith("hamlog_") || seen.has(p)) throw Error("Asignaci\xF3n de propiedad ADIF inv\xE1lida.");
    out[k] = p;
    seen.add(p);
  }
  return out;
}
function readFields(meta) {
  const original = validateFields(meta.fields);
  if (meta.hamlog_schema !== 2) return original;
  const keys = mapping(meta), out = {};
  for (const [k, f] of Object.entries(original)) {
    if (!own(keys, k)) throw Error("Falta asignaci\xF3n de propiedad ADIF: " + k);
    const p = keys[k], v = meta[p];
    if (!own(meta, p) || v === null || v === void 0) continue;
    if (typeof v !== "string" && typeof v !== "number") throw Error("Propiedad ADIF inv\xE1lida: " + p);
    const expected = projected(k, f);
    if (v === expected || String(v) === String(expected)) {
      out[k] = f;
      continue;
    }
    let s = String(v);
    if (dateField(k, f) && /^\d{4}[-/]\d{2}[-/]\d{2}$/.test(s)) s = s.replace(/[-/]/g, "");
    if (timeField(k, f) && /^\d{2}:\d{2}(:\d{2})?$/.test(s)) s = s.replace(/:/g, "");
    out[k] = { ...f, value: s };
  }
  for (const k of Object.keys(keys)) if (!own(original, k)) throw Error("Asignaci\xF3n ADIF sin campo original: " + k);
  return out;
}
function writeFields(meta, fields) {
  const checked = validateFields(fields);
  const old = meta.hamlog_schema === 2 ? mapping(meta) : /* @__PURE__ */ Object.create(null);
  if (meta.hamlog_schema !== 2 && (own(meta, "hamlog_schema") || own(meta, "hamlog_adif_keys"))) throw Error("Propiedades reservadas en conflicto; no se modific\xF3 la nota.");
  for (const [k, p] of Object.entries(old)) if (!own(checked, k)) delete meta[p];
  const keys = /* @__PURE__ */ Object.create(null);
  const used = new Set(Object.values(old));
  for (const [k, f] of Object.entries(checked)) {
    let p = old[k];
    if (!p) {
      const base = k.toLowerCase();
      p = base;
      if (reserved.has(p) || p.startsWith("hamlog_") || own(meta, p) || used.has(p)) p = "adif_" + base;
      let n = 2;
      const root = p;
      while (reserved.has(p) || p.startsWith("hamlog_") || own(meta, p) || used.has(p)) p = root + "_" + n++;
    }
    used.add(p);
    keys[k] = p;
    meta[p] = projected(k, f);
  }
  meta.fields = checked;
  meta.hamlog_schema = 2;
  meta.hamlog_adif_keys = keys;
  return meta;
}

// src/note.ts
var sections = [
  { title: "Datos b\xE1sicos", fields: [["CALL", "Indicativo del corresponsal"], ["QSO_DATE", "Fecha del contacto", "date"], ["TIME_ON", "Hora de inicio UTC", "time"], ["TIME_OFF", "Hora de finalizaci\xF3n UTC", "time"], ["QSO_DATE_OFF", "Fecha de finalizaci\xF3n", "date"], ["BAND", "Banda"], ["FREQ", "Frecuencia TX", "mhz"], ["FREQ_RX", "Frecuencia RX", "mhz"], ["BAND_RX", "Banda RX"], ["MODE", "Modo"], ["SUBMODE", "Submodo"], ["RST_SENT", "Reporte enviado"], ["RST_RCVD", "Reporte recibido"]] },
  { title: "Datos del corresponsal", fields: [["NAME", "Nombre"], ["QTH", "Localidad"], ["COUNTRY", "Pa\xEDs"], ["DXCC", "Entidad DXCC"], ["CONT", "Continente"], ["STATE", "Provincia o estado"], ["GRIDSQUARE", "Grid Locator"], ["CQZ", "Zona CQ"], ["ITUZ", "Zona ITU"]] },
  { title: "Estaci\xF3n propia", fields: [["STATION_CALLSIGN", "Indicativo propio"], ["OPERATOR", "Operador"], ["MY_CITY", "Ubicaci\xF3n propia"], ["MY_COUNTRY", "Pa\xEDs propio"], ["MY_GRIDSQUARE", "Grid Locator propio"], ["TX_PWR", "Potencia utilizada", "w"], ["MY_RIG", "Equipo utilizado"], ["MY_ANTENNA", "Antena utilizada"]] },
  { title: "Confirmaciones", fields: [["QSL_SENT", "QSL enviada"], ["QSL_RCVD", "QSL recibida"], ["QSLSDATE", "Fecha de env\xEDo", "date"], ["QSLRDATE", "Fecha de recepci\xF3n", "date"], ["QSL_VIA", "QSL Manager / v\xEDa"], ["LOTW_QSL_RCVD", "Confirmaci\xF3n LoTW"], ["LOTW_QSL_SENT", "Env\xEDo LoTW"], ["LOTW_QSLRDATE", "Fecha recepci\xF3n LoTW", "date"], ["LOTW_QSLSDATE", "Fecha env\xEDo LoTW", "date"], ["EQSL_QSL_RCVD", "Confirmaci\xF3n eQSL"], ["EQSL_QSL_SENT", "Env\xEDo eQSL"], ["EQSL_QSLRDATE", "Fecha recepci\xF3n eQSL", "date"], ["EQSL_QSLSDATE", "Fecha env\xEDo eQSL", "date"]] },
  { title: "Datos adicionales", fields: [["PROP_MODE", "Modo de propagaci\xF3n"], ["SAT_NAME", "Sat\xE9lite"], ["SAT_MODE", "Modo del sat\xE9lite"], ["IOTA", "Referencia IOTA"], ["SOTA_REF", "Referencia SOTA"], ["POTA_REF", "Referencia POTA"], ["CONTEST_ID", "Concurso"], ["COMMENT", "Comentarios"], ["NOTES", "Notas personales"]] }
];
var safe = (s) => s.replace(/[&<>"|\\`*_~\[\]#!]/g, (c) => "&#" + c.charCodeAt(0) + ";").replace(/\r\n|\r|\n/g, "<br>");
function format(f, [k, , type]) {
  const v = val(f, k);
  if (!v) return "\u2014";
  return safe(type === "date" ? displayDate(v) : type === "time" ? displayTime(v) : type === "mhz" ? v + " MHz" : type === "w" ? v + " W" : v);
}
var START = "<!-- hamlog: ficha inicio -->";
var END = "<!-- hamlog: ficha fin -->";
function renderNote(q) {
  const f = q.fields, title = safe(val(f, "CALL") || "QSO sin indicativo"), date = safe(displayDate(val(f, "QSO_DATE")));
  const lines = [START, "# " + title + (date ? " \xB7 " + date : ""), ""];
  const known = /* @__PURE__ */ new Set();
  for (const group of sections) {
    lines.push("## " + group.title, "", "| Campo | Valor |", "| --- | --- |");
    for (const field of group.fields) {
      known.add(field[0]);
      lines.push("| " + field[1] + " | " + format(f, field) + " |");
    }
    lines.push("");
  }
  const additional = Object.keys(f).filter((k) => !known.has(k)).sort();
  if (additional.length) {
    lines.push("## Otros campos ADIF", "", "| Campo ADIF | Valor |", "| --- | --- |");
    for (const k of additional) lines.push("| " + safe(k) + " | " + format(f, [k, k]) + " |");
    lines.push("");
  }
  lines.push(END);
  return lines.join("\n");
}
function updateNoteBody(body, q) {
  const starts = body.split(/\r?\n/).filter((l) => l === START).length, ends = body.split(/\r?\n/).filter((l) => l === END).length;
  const generated = renderNote(q);
  if (!starts && !ends) return "\n" + generated + "\n\n" + (body.trim() ? body : "## Notas de la b\xF3veda\n\n");
  if (starts !== 1 || ends !== 1) throw Error("Marcadores de ficha HamLog incompletos o repetidos; revis\xE1 la nota.");
  const a = /^<!-- hamlog: ficha inicio -->\r?$/m.exec(body)?.index ?? -1, b = /^<!-- hamlog: ficha fin -->\r?$/m.exec(body)?.index ?? -1;
  if (a < 0 || b < a) throw Error("Marcadores de ficha HamLog fuera de orden.");
  return body.slice(0, a) + generated + body.slice(b + END.length);
}

// src/paths.ts
var ROOT = "500_HamRadio";
var QSO_ROOT = ROOT + "/01_qso";
var EXPORT_ROOT = ROOT + "/06_exportaciones";
var LEGACY_QSO = "HamLog/QSO";
var LEGACY_EXPORT = "HamLog/Exportaciones";
var FOLDERS = ["01_qso", "02_estacion", "03_qsl", "04_diplomas", "05_adjuntos", "06_exportaciones"].map((x) => ROOT + "/" + x);
function dateFolder(fields) {
  const d = val(fields, "QSO_DATE");
  return validDate(d) ? QSO_ROOT + "/" + d.slice(0, 4) + "/" + d.slice(4, 6) : QSO_ROOT + "/sin_fecha";
}
function isQsoPath(path) {
  return path.startsWith(QSO_ROOT + "/") || path.startsWith(LEGACY_QSO + "/");
}
function qsoPath(fields, id) {
  if (!/^[A-Za-z0-9_-]+$/.test(id)) throw Error("ID de QSO inv\xE1lido");
  return dateFolder(fields) + "/" + id + ".md";
}

// src/store.ts
function decode(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
  if (!m) return null;
  const x = (0, import_obsidian3.parseYaml)(m[1]);
  if (x?.type !== "hamlog-qso" || typeof x.id !== "string") return null;
  return { id: x.id, fields: readFields(x) };
}
var FRONT = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;
var NOTE_CLASS = "hamlog-qso-note";
function withNoteClass(meta) {
  const old = meta.cssclasses;
  if (Array.isArray(old)) {
    if (!old.includes(NOTE_CLASS)) meta.cssclasses = [...old, NOTE_CLASS];
  } else if (typeof old === "string" && old.trim()) meta.cssclasses = [old, NOTE_CLASS];
  else if (old === void 0 || old === null || old === "") meta.cssclasses = [NOTE_CLASS];
  return meta;
}
function encode(q) {
  return "---\n" + (0, import_obsidian3.stringifyYaml)(withNoteClass(writeFields({ type: "hamlog-qso", id: q.id }, q.fields))).trimEnd() + "\n---\n";
}
function prepareNote(text, q, edit = false) {
  const match = FRONT.exec(text);
  if (!match) throw Error("Falta YAML de HamLog.");
  const meta = (0, import_obsidian3.parseYaml)(match[1]);
  const before = JSON.stringify(meta);
  withNoteClass(meta);
  if (edit) meta.id = q.id;
  writeFields(meta, q.fields);
  const header = edit || before !== JSON.stringify(meta) ? "---\n" + (0, import_obsidian3.stringifyYaml)(meta).trimEnd() + "\n---\n" : match[0];
  return header + updateNoteBody(text.slice(match[0].length), q);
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
  async migrateLegacy() {
    if (this.migration) return this.migration;
    const task = this.moveLegacy();
    this.migration = task;
    try {
      return await task;
    } finally {
      this.migration = void 0;
    }
  }
  async moveLegacy() {
    const moved = { moved: 0, exports: 0, pending: [] };
    for (const folder of FOLDERS) await this.folder(folder);
    const seen = /* @__PURE__ */ new Set();
    for (const file of this.app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(QSO_ROOT + "/"))) {
      try {
        const q = decode(await this.app.vault.read(file));
        if (q) seen.add(q.id);
      } catch {
      }
    }
    for (const file of this.app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(LEGACY_QSO + "/"))) {
      const old = file.path;
      try {
        const q = decode(await this.app.vault.read(file));
        if (!q || seen.has(q.id)) {
          moved.pending.push(old);
          continue;
        }
        const folder = dateFolder(q.fields);
        const target = (0, import_obsidian3.normalizePath)(folder + "/" + file.name);
        await this.folder(folder);
        if (this.app.vault.getAbstractFileByPath(target)) {
          moved.pending.push(old);
          continue;
        }
        await this.app.fileManager.renameFile(file, target);
        seen.add(q.id);
        moved.moved++;
      } catch {
        moved.pending.push(old);
      }
    }
    for (const file of this.app.vault.getFiles().filter((f) => f.path.startsWith(LEGACY_EXPORT + "/") && /\.(adi|adif|csv)$/i.test(f.name))) {
      const old = file.path;
      const target = (0, import_obsidian3.normalizePath)(EXPORT_ROOT + "/" + file.name);
      try {
        if (this.app.vault.getAbstractFileByPath(target)) {
          moved.pending.push(old);
          continue;
        }
        await this.app.fileManager.renameFile(file, target);
        moved.exports++;
      } catch {
        moved.pending.push(old);
      }
    }
    return moved;
  }
  async list() {
    const result = [];
    const errors = [];
    const seen = /* @__PURE__ */ new Map();
    const files = this.app.vault.getMarkdownFiles().filter((f) => isQsoPath(f.path)).sort((a, b) => Number(b.path.startsWith(QSO_ROOT + "/")) - Number(a.path.startsWith(QSO_ROOT + "/")));
    for (const file of files) {
      try {
        const raw = await this.app.vault.read(file);
        const q = decode(raw);
        if (!q) {
          errors.push(file.path);
          continue;
        }
        const prior = seen.get(q.id);
        if (prior) {
          if (prior.raw !== raw) errors.push(file.path + " (ID duplicado con contenido distinto)");
          continue;
        }
        const entry = { q, file, raw };
        seen.set(q.id, entry);
        result.push(entry);
      } catch {
        errors.push(file.path);
      }
    }
    return { result, errors };
  }
  async refreshNote(file) {
    const raw = await this.app.vault.read(file);
    const q = decode(raw);
    if (!q) throw Error("No se pudo leer el QSO.");
    const next = prepareNote(raw, q);
    if (next !== raw) await this.app.vault.process(file, (current) => {
      if (current !== raw) throw Error("El registro cambi\xF3. Volv\xE9 a abrirlo.");
      return next;
    });
  }
  async migrateNotes() {
    if (this.noteMigration) return this.noteMigration;
    const task = this.prepareNotes();
    this.noteMigration = task;
    try {
      return await task;
    } finally {
      this.noteMigration = void 0;
    }
  }
  async prepareNotes() {
    const out = { updated: 0, pending: [] };
    for (const file of this.app.vault.getMarkdownFiles().filter((f) => isQsoPath(f.path))) {
      try {
        const raw = await this.app.vault.read(file);
        const q = decode(raw);
        if (!q) {
          out.pending.push(file.path);
          continue;
        }
        const next = prepareNote(raw, q);
        if (next === raw) continue;
        await this.app.vault.process(file, (current) => {
          if (current !== raw) throw Error("El registro cambi\xF3 durante la migraci\xF3n.");
          return next;
        });
        out.updated++;
        if (out.updated % 20 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
      } catch {
        out.pending.push(file.path);
      }
    }
    return out;
  }
  async save(q, original) {
    if (original) {
      await this.app.vault.process(original.file, (current) => {
        if (current !== original.raw) throw Error("El registro cambi\xF3 en la b\xF3veda. Volv\xE9 a abrirlo antes de editar.");
        return prepareNote(current, q, true);
      });
    } else {
      await this.folder(dateFolder(q.fields));
      await this.app.vault.create((0, import_obsidian3.normalizePath)(qsoPath(q.fields, q.id)), encode(q) + updateNoteBody("", q));
    }
  }
  async delete(file) {
    await this.app.fileManager.trashFile(file);
  }
};

// src/importing.ts
function createId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = b[6] & 15 | 64;
  b[8] = b[8] & 63 | 128;
  const s = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return [s.slice(0, 8), s.slice(8, 12), s.slice(12, 16), s.slice(16, 20), s.slice(20)].join("-");
}
function decodeImport(bytes) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (b[0] === 255 && b[1] === 254) return new TextDecoder("utf-16le").decode(b);
  if (b[0] === 254 && b[1] === 255) return new TextDecoder("utf-16be").decode(b);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(b);
  } catch {
    return new TextDecoder("windows-1252").decode(b);
  }
}
function previewImport(name, bytes) {
  if (!/\.(adi|adif|csv)$/i.test(name)) throw Error("Eleg\xED un archivo .ADI, .ADIF o .CSV.");
  const content = decodeImport(bytes);
  const records = /\.csv$/i.test(name) ? parseCsv(content) : parseAdi(content).records;
  if (!records.length) throw Error("El archivo no contiene QSO.");
  const dates2 = records.map((f) => val(f, "QSO_DATE")).filter(validDate).sort();
  return { name, records, first: dates2[0] || "", last: dates2[dates2.length - 1] || "", invalidDates: records.length - dates2.length };
}
function exactKey(f) {
  return JSON.stringify(Object.keys(f).sort().map((k) => [k, f[k].value, f[k].type || ""]));
}
async function importRecords(records, existing, save, options) {
  const exact = new Set(existing.map(exactKey)), possible = new Set(existing.map(duplicateKey));
  const stats = { total: records.length, processed: 0, added: 0, omitted: 0 };
  options.progress?.({ ...stats });
  for (const f of records) {
    const key = exactKey(f), coarse = duplicateKey(f);
    if (options.skipExact && exact.has(key) || options.skipPossible && possible.has(coarse)) stats.omitted++;
    else {
      await save({ id: (options.id || createId)(), fields: f });
      exact.add(key);
      possible.add(coarse);
      stats.added++;
    }
    stats.processed++;
    options.progress?.({ ...stats });
    if (stats.processed % 10 === 0) await new Promise((resolve) => setTimeout(resolve, 0));
  }
  return stats;
}
function vaultImportPath(path) {
  const p = path.trim();
  if (!p || p.startsWith("/") || p.includes("\\") || p.includes(":") || p.split("/").some((x) => !x || x === ".." || x === ".")) throw Error("Ingres\xE1 una ruta relativa dentro de la b\xF3veda.");
  if (!/\.(adi|adif|csv)$/i.test(p)) throw Error("La ruta debe terminar en .ADI, .ADIF o .CSV.");
  return p;
}

// src/main.ts
var VIEW = "hamlog-view";
var uid = createId;
var clone = (x) => JSON.parse(JSON.stringify(x));
var stationFields = [["STATION_CALLSIGN", "Indicativo propio"], ["OPERATOR", "Operador"], ["MY_CITY", "Localidad"], ["MY_GRIDSQUARE", "Locator propio"], ["MY_COUNTRY", "Pa\xEDs propio"], ["MY_RIG", "Equipo"], ["MY_ANTENNA", "Antena"], ["TX_PWR", "Potencia (W)"]];
var extras = [["TIME_OFF", "Hora final UTC"], ["QSO_DATE_OFF", "Fecha final UTC"], ["FREQ_RX", "Frecuencia RX (MHz)"], ["BAND_RX", "Banda RX"], ["DXCC", "Entidad DXCC (c\xF3digo)"], ["CONT", "Continente"], ["STATE", "Provincia / estado"], ["CQZ", "Zona CQ"], ["ITUZ", "Zona ITU"], ["PROP_MODE", "Propagaci\xF3n"], ["SAT_NAME", "Sat\xE9lite"], ["SAT_MODE", "Modo satelital"], ["QSL_SENT", "QSL enviada"], ["QSL_RCVD", "QSL recibida"], ["QSLSDATE", "Fecha QSL enviada"], ["QSLRDATE", "Fecha QSL recibida"], ["QSL_VIA", "QSL v\xEDa"], ["LOTW_QSL_RCVD", "LoTW recibida"], ["EQSL_QSL_RCVD", "eQSL recibida"], ["IOTA", "IOTA"], ["SOTA_REF", "SOTA"], ["POTA_REF", "POTA"], ["CONTEST_ID", "Concurso"], ...stationFields];
function ask(app, title, msg, action) {
  return new Promise((resolve) => {
    class Confirm extends import_obsidian4.Modal {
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
var HamLog = class extends import_obsidian4.Plugin {
  constructor() {
    super(...arguments);
    this.data = { profiles: [], active: "", draft: null, lastRadio: {}, draftSources: {}, onlineLookup: true };
    this.directory = new Directory();
    this.writes = Promise.resolve();
  }
  async onload() {
    const loaded = await this.loadData();
    this.data = { ...this.data, ...loaded };
    try {
      const secret = this.app.secretStorage?.getSecret("hamlog-directory");
      if (secret) this.directory.importLocal(secret);
    } catch {
    }
    this.store = new Store(this.app);
    this.addSettingTab(new HamLogSettings(this.app, this));
    this.registerView(VIEW, (l) => new HamView(l, this));
    this.addRibbonIcon("radio-tower", "Abrir HamLog", () => void this.open());
    this.addCommand({ id: "open", name: "Abrir libro de guardia", callback: () => void this.open() });
    this.addCommand({ id: "directories", name: "Configurar directorios QRZ y HamQTH", callback: () => new HamLogDirectoryModal(this.app, this).open() });
  }
  notifyDirectoryChanged() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW)) if (leaf.view instanceof HamView) leaf.view.directoryChanged();
  }
  onunload() {
    this.directory.clear();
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
var HamView = class extends import_obsidian4.ItemView {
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
    this.lookupSequence = 0;
    this.owned = {};
    this.touched = /* @__PURE__ */ new Set();
    this.inputs = /* @__PURE__ */ new Map();
    this.lastStatus = "";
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
    this.owned = clone(this.plugin.data.draftSources || {});
    try {
      const m = await this.plugin.store.migrateLegacy();
      if (m.moved || m.exports || m.pending.length) new import_obsidian4.Notice("HamLog: " + m.moved + " QSO y " + m.exports + " exportaciones trasladados a " + ROOT + (m.pending.length ? " \xB7 " + m.pending.length + " archivos pendientes, conservados en HamLog." : ""), 8e3);
    } catch {
      new import_obsidian4.Notice("No se pudo preparar la nueva carpeta de HamLog. Los archivos anteriores se conservan.", 8e3);
    }
    try {
      const n = await this.plugin.store.migrateNotes();
      if (n.updated || n.pending.length) new import_obsidian4.Notice("HamLog: " + n.updated + " fichas Markdown preparadas" + (n.pending.length ? " \xB7 " + n.pending.length + " pendientes (sin sobrescribir)" : "") + ".", 8e3);
    } catch {
      new import_obsidian4.Notice("No se pudieron preparar todas las fichas Markdown.", 8e3);
    }
    await this.reload();
    if (!Object.keys(this.plugin.data.lastRadio).length && this.rows.length) {
      const last = filterRecords(this.rows.map((r) => r.q), {})[0];
      this.plugin.data.lastRadio = radioMemory(last.fields);
      if (!this.plugin.data.draft) this.fields = this.fresh();
      await this.plugin.persist();
    }
    for (const event of ["create", "modify", "delete", "rename"]) this.registerEvent(this.app.vault.on(event, (f) => {
      if (isQsoPath(f.path) && !this.busy && !this.importing && this.tab !== "nuevo" && this.tab !== "archivos") void this.reload();
    }));
  }
  async onClose() {
    this.cancelLookup();
    if (this.draftTimer) window.clearTimeout(this.draftTimer);
    if (!this.edit && this.plugin.data.draft) {
      await this.plugin.persist();
    }
  }
  fresh() {
    const p = this.plugin.data.profiles.find((x) => x.id === this.plugin.data.active);
    return newQso(clone(p?.fields || {}), this.plugin.data.lastRadio);
  }
  cancelLookup() {
    this.lookupSequence++;
    if (this.lookupTimer) window.clearTimeout(this.lookupTimer);
    this.lookupTimer = void 0;
  }
  newContact() {
    if (this.edit) {
      this.cancelLookup();
      this.edit = void 0;
      this.fields = clone(this.plugin.data.draft || this.fresh());
      this.owned = clone(this.plugin.data.draftSources || {});
      this.touched.clear();
    } else if (!this.plugin.data.draft && this.tab !== "nuevo") {
      this.fields = this.fresh();
      this.owned = {};
      this.touched.clear();
      this.lastStatus = "";
    }
    this.go("nuevo");
  }
  setLookupStatus(s) {
    this.lastStatus = s;
    this.lookupStatus?.setText(s);
  }
  refreshIdentity() {
    for (const k of identityKeys) {
      const input = this.inputs.get(k);
      if (input) {
        input.value = val(this.fields, k);
        input.title = this.owned[k] ? "Fuente: " + this.owned[k].source : "";
        const wrap = input.closest(".hamlog-field");
        const badge = wrap?.querySelector(".hamlog-source");
        if (badge) badge.textContent = this.owned[k]?.source || "";
      }
    }
  }
  autoLookup(call) {
    this.cancelLookup();
    clearOwned(this.fields, this.owned);
    this.touched.clear();
    this.refreshIdentity();
    this.setLookupStatus("");
    this.draft();
    if (!validCall(call)) return;
    const seq = this.lookupSequence;
    this.lookupTimer = window.setTimeout(() => void this.lookup(call, seq), 800);
  }
  async lookup(call, seq) {
    const f = this.fields;
    if (!validCall(call) || this.edit) return;
    const current = () => seq === this.lookupSequence && this.fields === f && val(f, "CALL").trim().toUpperCase() === call && !this.edit;
    const history = historyLookup(call, this.rows.map((r) => r.q));
    const local = prefixLookup(call);
    const provisional = [history, local].filter((x) => !!x);
    const install = (suggestions) => {
      if (!current()) return;
      clearOwned(f, this.owned);
      const allowed = suggestions.map((x) => ({ ...x, fields: Object.fromEntries(Object.entries(x.fields).filter(([k]) => !this.touched.has(k))) }));
      applySuggestions(f, this.owned, allowed);
      this.refreshIdentity();
      this.draft();
    };
    install(provisional);
    if (!current()) return;
    const origins = () => [...new Set(Object.values(this.owned).map((x) => x.source))].join(" \xB7 ");
    if (!this.plugin.data.onlineLookup || navigator.onLine === false) {
      this.setLookupStatus(origins() || "Sin datos locales. Pod\xE9s completar manualmente.");
      return;
    }
    this.setLookupStatus("Buscando directorios\u2026" + (origins() ? " \xB7 " + origins() : ""));
    const service = this.plugin.directory;
    const q = await service.qrz(call);
    if (!current()) return;
    const h = await service.ham(call);
    if (!current()) return;
    const dx = await service.dxcc(call, val(f, "QSO_DATE"));
    if (!current()) return;
    const results = [];
    for (const response of [q, h]) if (response.suggestion) {
      const r = response.suggestion;
      if (r.officialCall && r.officialCall !== call && call.includes("/")) {
        const only = {};
        if (val(r.fields, "NAME")) put(only, "NAME", val(r.fields, "NAME"));
        results.push({ ...r, fields: only });
      } else results.push(r);
    }
    if (history) results.push(history);
    if (dx.suggestion) results.push(dx.suggestion);
    if (local) results.push(local);
    install(results);
    const official = results.find((r) => r.officialCall && r.officialCall !== call)?.officialCall;
    this.setLookupStatus([origins() || "Sin coincidencias", results.some((r) => r.source === "DXCC local" || r.source === "DXCC HamQTH") ? "DXCC estimado; verific\xE1 ubicaci\xF3n" : "", official ? "Ficha: " + official + " (indicativo ingresado conservado)" : "", service.qrzConfigured ? q.status : "", service.hamConfigured ? h.status : ""].filter(Boolean).join(" \xB7 "));
  }
  directoryChanged() {
    this.cancelLookup();
    if (this.tab === "nuevo" && !this.edit) {
      this.setLookupStatus("Configuraci\xF3n actualizada. Presion\xE1 Buscar para consultar nuevamente.");
    }
  }
  directorySettings() {
    new HamLogDirectoryModal(this.app, this.plugin).open();
  }
  async reload() {
    try {
      const r = await this.plugin.store.list();
      this.rows = r.result;
      this.errors = r.errors;
      this.render();
    } catch (e) {
      new import_obsidian4.Notice(String(e));
    }
  }
  draft() {
    if (this.edit) return;
    this.plugin.data.draft = clone(this.fields);
    this.plugin.data.draftSources = clone(this.owned);
    if (this.draftTimer) window.clearTimeout(this.draftTimer);
    this.draftTimer = window.setTimeout(() => void this.plugin.persist().catch((e) => new import_obsidian4.Notice("No se pudo guardar el borrador: " + e)), 250);
  }
  btn(el, label, fn, primary = false) {
    const b = el.createEl("button", { text: label, cls: primary ? "mod-cta" : "" });
    b.onclick = () => {
      if (this.busy) return;
      Promise.resolve(fn()).catch((e) => new import_obsidian4.Notice(String(e), 7e3));
    };
    return b;
  }
  go(tab) {
    if (this.tab === "nuevo" && tab !== "nuevo") this.cancelLookup();
    this.tab = tab;
    this.render();
  }
  render() {
    this.inputs.clear();
    this.lookupStatus = void 0;
    const root = this.contentEl;
    root.empty();
    root.addClass("hamlog");
    const header = root.createDiv("hamlog-head");
    const h = header.createDiv();
    h.createEl("h2", { text: "HamLog" });
    h.createDiv({ text: "Libro de guardia \xB7 UTC", cls: "hamlog-muted" });
    this.btn(header, "+ Nuevo QSO", () => this.newContact(), true);
    const nav = root.createDiv("hamlog-nav");
    for (const [id, label] of [["inicio", "Inicio"], ["nuevo", "Nuevo QSO"], ["log", "Contactos"], ["archivos", "Importar / exportar"], ["estacion", "Estaci\xF3n"]]) {
      const b = this.btn(nav, label, () => id === "nuevo" ? this.newContact() : this.go(id));
      b.toggleClass("is-active", this.tab === id);
    }
    this.body = root.createDiv("hamlog-body");
    if (this.errors.length) this.body.createDiv({ text: this.errors.length + " archivo(s) de QSO no legibles o en conflicto. Revisalos en " + QSO_ROOT + " o HamLog/QSO.", cls: "hamlog-warning" });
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
    const recentHead = this.body.createDiv("hamlog-recent-head");
    recentHead.createEl("h3", { text: "\xDAltimos contactos" });
    const all = this.btn(recentHead, "Ver todos", () => {
      this.filter = { query: "", band: "", mode: "", country: "", from: "", to: "" };
      this.page = 0;
      this.go("log");
    });
    all.addClass("hamlog-view-all");
    all.setAttribute("aria-label", "Ver todos los contactos del libro de guardia");
    for (const q of filterRecords(qs, {}).slice(0, 5)) this.recordCard(this.body, this.rows.find((r) => r.q.id === q.id));
    if (!qs.length) this.body.createEl("p", { text: "Registr\xE1 tu primer QSO o import\xE1 un archivo ADIF." });
  }
  field(parent, fields, k, label, opts, onChange) {
    const wrap = parent.createEl("label", { cls: "hamlog-field" });
    const title = wrap.createDiv("hamlog-field-label");
    title.createSpan({ text: label });
    if (identityKeys.includes(k)) title.createSpan({ cls: "hamlog-source", text: fields === this.fields ? this.owned[k]?.source || "" : "" });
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
      if (dateKeys.includes(k)) input.placeholder = "AAAA/MM/DD";
      if (timeKeys.includes(k)) input.placeholder = "HH:MM:SS";
      if (k === "CALL") {
        input.autocapitalize = "characters";
        input.spellcheck = false;
        input.placeholder = "LU\u2026";
        input.addClass("hamlog-callsign-input");
      }
    }
    input.value = displayValue(k, old);
    if (fields === this.fields) this.inputs.set(k, input);
    input.oninput = () => {
      let v = inputValue(k, input.value);
      if (["CALL", "STATION_CALLSIGN", "GRIDSQUARE", "MY_GRIDSQUARE", "OPERATOR"].includes(k)) {
        v = v.toUpperCase();
        if (k === "CALL") {
          v = v.trim();
          if (input.value !== v) input.value = v;
        }
      }
      if (["FREQ", "FREQ_RX", "TX_PWR"].includes(k)) v = v.replace(",", ".");
      if (fields === this.fields && identityKeys.includes(k)) {
        delete this.owned[k];
        this.touched.add(k);
        const badge = wrap.querySelector(".hamlog-source");
        if (badge) badge.textContent = "";
      }
      put(fields, k, v);
      onChange?.(v);
    };
    input.onblur = () => {
      input.value = displayValue(k, val(fields, k));
    };
    return input;
  }
  form() {
    const f = this.fields;
    this.body.createEl("h3", { text: this.edit ? "Editar QSO" : "Registrar comunicaci\xF3n" });
    const tools = this.body.createDiv("hamlog-actions hamlog-form-tools");
    this.btn(tools, "Directorios", () => this.directorySettings());
    if (!this.edit && this.plugin.data.profiles.length) {
      const select = tools.createEl("select");
      select.createEl("option", { value: "", text: "Perfil de estaci\xF3n\u2026" });
      for (const p of this.plugin.data.profiles) select.createEl("option", { value: p.id, text: p.label });
      select.value = this.plugin.data.active;
      select.onchange = () => {
        const p = this.plugin.data.profiles.find((x) => x.id === select.value);
        if (p) {
          for (const [k] of stationFields) delete f[k];
          Object.assign(f, clone(p.fields));
          this.plugin.data.active = p.id;
          this.draft();
          this.render();
        }
      };
    }
    const top = this.body.createDiv("hamlog-contact-panel");
    const callRow = top.createDiv("hamlog-call-row");
    const change = () => this.draft();
    const c = this.field(callRow, f, "CALL", "Indicativo *", void 0, (v) => {
      if (!this.edit) this.autoLookup(v.trim());
      else change();
    });
    if (!this.edit) {
      const search = this.btn(callRow, "Buscar", () => {
        this.cancelLookup();
        const call = val(f, "CALL").trim().toUpperCase();
        if (!validCall(call)) throw Error("Ingres\xE1 un indicativo v\xE1lido.");
        return this.lookup(call, this.lookupSequence);
      });
      search.addClass("hamlog-search");
    }
    const info = top.createDiv("hamlog-lookup-line");
    this.lookupStatus = info.createDiv({ cls: "hamlog-muted", text: this.lastStatus || "Complet\xE1 el indicativo para buscar datos." });
    const qrz = info.createEl("a", { text: "Ver QRZ \u2197", href: "https://www.qrz.com/" });
    const updateLink = () => {
      const call = val(f, "CALL").trim();
      qrz.href = "https://www.qrz.com/db/" + encodeURIComponent(call);
      qrz.toggleClass("hamlog-hidden", !validCall(call));
    };
    updateLink();
    c.addEventListener("input", updateLink);
    qrz.target = "_blank";
    qrz.rel = "noopener noreferrer";
    const card = this.body.createDiv("hamlog-section");
    const grid = card.createDiv("hamlog-form");
    this.field(grid, f, "QSO_DATE", "Fecha UTC *", void 0, change);
    this.field(grid, f, "TIME_ON", "Hora UTC *", void 0, change);
    const freq = this.field(grid, f, "FREQ", "Frecuencia TX (MHz)", void 0, (v) => {
      const b = bandFor(v);
      if (b) {
        put(f, "BAND", b);
        band.value = b;
      }
      change();
    });
    const band = this.field(grid, f, "BAND", "Banda *", bands.map((x) => x[0]), change);
    freq.addClass("hamlog-mono");
    this.field(grid, f, "MODE", "Modo *", modes, (v) => {
      const old = val(f, "SUBMODE");
      if (!submodes[v]?.includes(old)) delete f.SUBMODE;
      if (!this.edit) {
        const rst = defaultReport(v);
        put(f, "RST_SENT", rst);
        put(f, "RST_RCVD", rst);
      }
      change();
      this.render();
    });
    const sub = this.field(grid, f, "SUBMODE", "Submodo", submodes[val(f, "MODE")] || [], change);
    sub.disabled = !(submodes[val(f, "MODE")]?.length || val(f, "SUBMODE"));
    for (const [k, l] of [["RST_SENT", "RST enviado"], ["RST_RCVD", "RST recibido"]]) this.field(grid, f, k, l, void 0, change);
    const contact = this.body.createDiv("hamlog-section");
    contact.createEl("h3", { text: "Corresponsal" });
    const cg = contact.createDiv("hamlog-form");
    for (const [k, l] of [["NAME", "Nombre"], ["QTH", "Localidad"], ["COUNTRY", "Pa\xEDs"], ["GRIDSQUARE", "Grid locator"], ["DXCC", "DXCC"], ["CQZ", "Zona CQ"], ["ITUZ", "Zona ITU"]]) this.field(cg, f, k, l, void 0, change);
    this.field(this.body, f, "COMMENT", "Comentario", void 0, change);
    const details = this.body.createEl("details");
    details.createEl("summary", { text: "Datos avanzados y estaci\xF3n" });
    const adv = details.createDiv("hamlog-form");
    for (const [k, l] of extras.filter(([k2]) => !["DXCC", "CQZ", "ITUZ"].includes(k2))) this.field(adv, f, k, l, ["QSL_SENT", "QSL_RCVD", "LOTW_QSL_RCVD", "EQSL_QSL_RCVD"].includes(k) ? ["Y", "N", "R", "Q", "I", "V"] : void 0, change);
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
        this.plugin.data.draftSources = {};
        await this.plugin.persist();
      }
      this.cancelLookup();
      this.owned = clone(this.plugin.data.draftSources || {});
      this.touched.clear();
      this.lastStatus = "";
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
    this.cancelLookup();
    const f = this.fields;
    const e = validate(f);
    if (e.length) {
      new import_obsidian4.Notice(e.join("\n"), 8e3);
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
      if (!wasEdit) {
        this.plugin.data.lastRadio = radioMemory(f);
        this.plugin.data.draft = null;
        this.plugin.data.draftSources = {};
        await this.plugin.persist();
      }
      this.owned = clone(this.plugin.data.draftSources || {});
      this.touched.clear();
      this.lastStatus = "";
      this.fields = clone(this.plugin.data.draft || this.fresh());
      this.tab = "log";
      await this.reload();
      new import_obsidian4.Notice("QSO guardado.");
    } finally {
      this.busy = false;
    }
  }
  recordCard(parent, row) {
    const f = row.q.fields;
    const card = parent.createDiv("hamlog-record");
    const text = card.createDiv();
    text.createDiv({ text: val(f, "CALL") || "Sin indicativo", cls: "hamlog-call" });
    text.createDiv({ text: [displayDate(val(f, "QSO_DATE")), displayTime(val(f, "TIME_ON")) + " UTC", val(f, "BAND"), [val(f, "MODE"), val(f, "SUBMODE")].filter(Boolean).join(" / "), val(f, "FREQ") ? val(f, "FREQ") + " MHz" : ""].filter(Boolean).join(" \xB7 "), cls: "hamlog-muted" });
    text.createDiv({ text: [val(f, "NAME"), val(f, "QTH"), val(f, "COUNTRY")].filter(Boolean).join(" \xB7 ") });
    const actions = card.createDiv("hamlog-actions hamlog-record-actions");
    const open = this.btn(actions, "", async () => {
      try {
        await this.plugin.store.refreshNote(row.file);
      } catch (e) {
        new import_obsidian4.Notice("No se pudo actualizar la ficha: " + String(e), 7e3);
      }
      const leaf = this.app.workspace.getLeaf("tab");
      await leaf.openFile(row.file, { active: true, state: { mode: "preview" } });
      await this.app.workspace.revealLeaf(leaf);
    });
    open.addClass("hamlog-open-note");
    open.setAttribute("aria-label", "Abrir nota original de " + (val(f, "CALL") || "QSO"));
    open.setAttribute("title", "Abrir nota original");
    (0, import_obsidian4.setIcon)(open, "file-text");
    this.btn(actions, "Editar", () => {
      this.cancelLookup();
      this.edit = row;
      this.owned = {};
      this.touched.clear();
      this.lastStatus = "";
      this.fields = clone(row.q.fields);
      this.go("nuevo");
    });
    const remove = this.btn(actions, "Eliminar", async () => {
      if (await ask(this.app, "Eliminar QSO", "Se enviar\xE1 el registro a la papelera de Obsidian.", "Eliminar")) {
        await this.plugin.store.delete(row.file);
        await this.reload();
      }
    });
    remove.addClass("hamlog-delete-qso");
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
    for (const [key, label] of [["query", "Buscar"], ["band", "Banda"], ["mode", "Modo"], ["country", "Pa\xEDs"], ["from", "Desde (AAAA/MM/DD)"], ["to", "Hasta (AAAA/MM/DD)"]]) {
      const l = controls.createEl("label", { cls: "hamlog-field" });
      l.createSpan({ text: label });
      const k = key === "band" ? "BAND" : key === "mode" ? "MODE" : key === "country" ? "COUNTRY" : "";
      let input;
      if (k) {
        input = l.createEl("select");
        for (const v of ["", ...new Set(this.rows.map((r) => val(r.q.fields, k)).filter(Boolean))]) input.createEl("option", { value: v, text: v || "Todos" });
      } else input = l.createEl("input", { type: "text" });
      input.value = key === "from" || key === "to" ? displayDate(this.filter[key]) : this.filter[key];
      input.oninput = () => {
        this.filter[key] = key === "from" || key === "to" ? inputValue("QSO_DATE", input.value) : input.value;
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
    const panel = this.body.createDiv("hamlog-card hamlog-import");
    panel.createEl("p", { text: "Seleccion\xE1 un archivo .ADI, .ADIF o .CSV. Se conserva el original y se crea un Markdown por cada QSO." });
    const file = panel.createEl("input", { type: "file", attr: { "aria-label": "Seleccionar archivo ADIF o CSV" } });
    const pathLabel = panel.createEl("label", { text: "O leer un archivo de la b\xF3veda", cls: "hamlog-import-label" });
    const path = pathLabel.createEl("input", { type: "text", attr: { placeholder: EXPORT_ROOT + "/archivo.ADI" } });
    let preview;
    const read = this.btn(panel, "Leer desde la b\xF3veda", () => load(async () => {
      const p = vaultImportPath(path.value);
      return previewImport(p, await this.app.vault.adapter.readBinary(p));
    }));
    const summary = panel.createDiv({ cls: "hamlog-import-summary", text: "Todav\xEDa no seleccionaste un archivo." });
    const exactLabel = panel.createEl("label", { cls: "hamlog-import-check" });
    const exact = exactLabel.createEl("input", { type: "checkbox" });
    exact.checked = true;
    exactLabel.appendText(" Omitir QSO exactamente iguales (recomendado)");
    const possibleLabel = panel.createEl("label", { cls: "hamlog-import-check" });
    const possible = possibleLabel.createEl("input", { type: "checkbox" });
    possibleLabel.appendText(" Omitir tambi\xE9n posibles duplicados (mismo indicativo, minuto, banda, modo y estaci\xF3n)");
    const progress = panel.createEl("progress", { attr: { max: "1", value: "0", "aria-label": "Progreso de importaci\xF3n" } });
    progress.hidden = true;
    const status = panel.createDiv({ cls: "hamlog-import-status", attr: { role: "status", "aria-live": "polite" } });
    const setBusy = (b) => {
      this.busy = b;
      this.importing = b;
      file.disabled = b;
      path.disabled = b;
      read.disabled = b;
      exact.disabled = b;
      possible.disabled = b;
      run.disabled = b || !preview;
    };
    const load = async (get) => {
      if (this.busy) return;
      preview = void 0;
      setBusy(true);
      progress.hidden = true;
      status.setText("");
      summary.setText("Leyendo archivo\u2026");
      try {
        preview = await get();
        summary.setText(preview.name + " \xB7 " + preview.records.length + " QSO" + (preview.first ? " \xB7 " + displayDate(preview.first) + " a " + displayDate(preview.last) : "") + (preview.invalidDates ? " \xB7 " + preview.invalidDates + " sin fecha v\xE1lida" : ""));
      } catch (e) {
        summary.setText("No se pudo abrir el archivo.");
        status.setText(String(e));
      } finally {
        setBusy(false);
      }
    };
    file.onchange = () => {
      const chosen = file.files?.[0];
      if (chosen) void load(async () => previewImport(chosen.name, await (typeof chosen.arrayBuffer === "function" ? chosen.arrayBuffer() : new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsArrayBuffer(chosen);
      }))));
    };
    const run = this.btn(panel, "Importar contactos", async () => {
      const selected = preview;
      if (!selected) return;
      setBusy(true);
      let stats = { total: selected.records.length, processed: 0, added: 0, omitted: 0 };
      let started = false;
      try {
        const latest = await this.plugin.store.list();
        if (!await ask(this.app, "Importar contactos", "Se encontraron " + selected.records.length + " QSO. Se crear\xE1n archivos independientes. " + (latest.errors.length ? "Advertencia: " + latest.errors.length + " archivos existentes no se pudieron leer; no se podr\xE1n verificar sus duplicados. " : "") + "Los datos originales se conservar\xE1n.", "Importar")) return;
        started = true;
        progress.hidden = false;
        progress.max = stats.total;
        progress.value = 0;
        await importRecords(selected.records, latest.result.map((r) => r.q.fields), (q) => this.plugin.store.save(q), { skipExact: exact.checked, skipPossible: possible.checked, progress: (s) => {
          stats = s;
          progress.value = s.processed;
          status.setText(s.processed + " / " + s.total + " \xB7 Importados: " + s.added + " \xB7 Omitidos: " + s.omitted);
        } });
        status.setText("Importaci\xF3n finalizada. " + stats.added + " importados \xB7 " + stats.omitted + " omitidos.");
        new import_obsidian4.Notice(status.textContent || "Importaci\xF3n finalizada", 8e3);
      } catch (e) {
        status.setText("Importaci\xF3n interrumpida. " + stats.added + " guardados \xB7 " + stats.omitted + " omitidos \xB7 " + (stats.total - stats.processed) + " pendientes. " + String(e) + " Pod\xE9s reintentar con la opci\xF3n de omitir QSO iguales.");
        new import_obsidian4.Notice("No se pudo completar la importaci\xF3n. Revis\xE1 el detalle.", 8e3);
      } finally {
        try {
          if (started) {
            const r = await this.plugin.store.list();
            this.rows = r.result;
            this.errors = r.errors;
          }
        } catch (e) {
          status.appendText(" No se pudo actualizar el \xEDndice: " + String(e));
        } finally {
          setBusy(false);
        }
      }
    }, true);
    run.disabled = true;
    this.body.createEl("h3", { text: "Exportar libro completo" });
    this.body.createEl("p", { text: "Los archivos se crean dentro de " + EXPORT_ROOT + ", en tu b\xF3veda." });
    for (const [ext, fn] of [["adi", writeAdi], ["csv", writeCsv]]) this.btn(this.body, "Exportar " + ext.toUpperCase(), async () => {
      const latest = await this.plugin.store.list();
      if (latest.errors.length && !await ask(this.app, "Exportaci\xF3n parcial", "Hay archivos ilegibles que no se incluir\xE1n. \xBFContinuar?", "Exportar")) return;
      const records = filterRecords(latest.result.map((r) => r.q), {}).map((q) => q.fields);
      await this.plugin.store.folder(EXPORT_ROOT);
      const path2 = EXPORT_ROOT + "/hamlog-" + (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-") + "-" + uid().slice(0, 8) + "." + ext;
      await this.app.vault.create(path2, fn(records));
      new import_obsidian4.Notice("Exportado: " + path2, 8e3);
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
