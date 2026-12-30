import test from "node:test";
import assert from "node:assert/strict";
import {dateFolder,isQsoPath,qsoPath,ROOT,FOLDERS,EXPORT_ROOT,LEGACY_QSO} from "../src/paths";
test("estructura acordada y carpetas por año/mes UTC",()=>{assert.equal(ROOT,"500_HamRadio");assert.equal(FOLDERS.length,6);assert.equal(EXPORT_ROOT,"500_HamRadio/06_exportaciones");assert.equal(qsoPath({QSO_DATE:{value:"20261230"}},"abc-123"),"500_HamRadio/01_qso/2026/12/abc-123.md");});
test("ADIF importado sin fecha válida permanece accesible en sin_fecha",()=>{assert.equal(dateFolder({}),ROOT+"/01_qso/sin_fecha");assert.equal(dateFolder({QSO_DATE:{value:"20260231"}}),ROOT+"/01_qso/sin_fecha");});
test("se detectan notas viejas y nuevas, sin atravesar carpetas",()=>{assert.ok(isQsoPath(LEGACY_QSO+"/abc.md"));assert.ok(isQsoPath(ROOT+"/01_qso/2026/12/abc.md"));assert.ok(!isQsoPath(ROOT+"/02_estacion/abc.md"));assert.throws(()=>qsoPath({},"../archivo"));});
