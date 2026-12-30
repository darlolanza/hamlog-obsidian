import test from "node:test";
import assert from "node:assert/strict";
import {Fields, Qso, writeAdi, parseAdi} from "../src/core";
import {previewImport,decodeImport,exactKey,importRecords,vaultImportPath,createId} from "../src/importing";
const sample:Fields={CALL:{value:"XX1TEST"},QSO_DATE:{value:"20261229"},TIME_ON:{value:"013045"},BAND:{value:"20m"},MODE:{value:"SSB"},APP_TEST:{value:"dato",type:"S"}};
const bytes=(s:string)=>new TextEncoder().encode(s);
test("ADIF mayúsculas, BOM, fechas de vista previa y campos privados",()=>{
 const p=previewImport("SAMPLE.ADI",bytes("\uFEFF"+writeAdi([sample,{...sample,QSO_DATE:{value:"20200101"}}])));
 assert.equal(p.records.length,2);assert.equal(p.first,"20200101");assert.equal(p.last,"20261229");assert.equal(exactKey(p.records[0]),exactKey(sample));
 assert.throws(()=>previewImport("sample.txt",bytes(writeAdi([sample]))));
 assert.throws(()=>previewImport("sample.adi",bytes("<CALL:3>ABC")));
});
test("decodificación Windows-1252 y UTF-16LE",()=>{
 assert.equal(decodeImport(Uint8Array.from([0x4a,0x6f,0x73,0xe9])),"José");
 assert.equal(decodeImport(Uint8Array.from([255,254,65,0,68,0,73,0])),"ADI");
 assert.equal(previewImport("TEST.CSV",bytes("CALL,QSO_DATE\nXX1TEST,20261229")).records.length,1);
});
test("duplicado exacto independiente del orden; el tipo y los datos cuentan",()=>{
 assert.equal(exactKey(sample),exactKey(Object.fromEntries(Object.entries(sample).reverse())));
 assert.notEqual(exactKey(sample),exactKey({...sample,APP_TEST:{value:"dato"}}));
});
test("lote de 541 QSO, progreso, exportación y reimportación sin duplicados",async()=>{
 const records=Array.from({length:541},(_,i)=>({...sample,APP_TEST:{value:String(i),type:"S"}}));
 const saved:Qso[]=[];const progress:number[]=[];
 const save=async(q:Qso)=>{saved.push(q);};
 const result=await importRecords(records,[],save,{skipExact:true,skipPossible:false,progress:s=>progress.push(s.processed)});
 assert.equal(result.added,541);assert.equal(progress[0],0);assert.equal(progress[progress.length-1],541);
 assert.equal(new Set(saved.map(q=>q.id)).size,541);
 assert.deepEqual(parseAdi(writeAdi(saved.map(q=>q.fields))).records.map(exactKey),records.map(exactKey));
 const again=await importRecords(records,saved.map(q=>q.fields),save,{skipExact:true,skipPossible:false});assert.equal(again.omitted,541);assert.equal(saved.length,541);
});
test("reintento después de fallo parcial y duplicado por minuto opcional",async()=>{
 const saved:Qso[]=[];const records=[sample,{...sample,TIME_ON:{value:"013059"}}];
 await assert.rejects(importRecords(records,[],async q=>{if(saved.length)throw Error("sin espacio");saved.push(q);},{skipExact:true,skipPossible:false}));
 const resumed=await importRecords(records,saved.map(q=>q.fields),async q=>{saved.push(q);},{skipExact:true,skipPossible:false});
 assert.deepEqual(resumed,{total:2,processed:2,added:1,omitted:1});
 const possible=await importRecords(records,[sample],async()=>{throw Error("no guardar");},{skipExact:true,skipPossible:true});assert.equal(possible.omitted,2);
});
test("rutas relativas y UUID",()=>{
 assert.equal(vaultImportPath("500_HamRadio/06_exportaciones/TEST.ADI"),"500_HamRadio/06_exportaciones/TEST.ADI");
 for(const p of ["../TEST.ADI","/TEST.ADI","C:/TEST.ADI","a/../TEST.ADI","TEST.txt"])assert.throws(()=>vaultImportPath(p));
 assert.match(createId(),/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});
