import test from "node:test";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import type {App} from "obsidian";
const req=createRequire(import.meta.url);
const mod=req("node:module") as any;
const load=mod._load;
mod._load=function(id:string,...args:any[]){if(id==="obsidian")return {parseYaml:JSON.parse,stringifyYaml:JSON.stringify,normalizePath:(x:string)=>x};return load.call(this,id,...args);};
const {Store,encode,decode,prepareNote}=req("../src/store.ts") as typeof import("../src/store");
mod._load=load;
type Fake={path:string;name:string;raw:string};
const make=(path:string,raw:string):Fake=>({path,name:path.split("/").pop()!,raw});
const note=(id:string,date="20261230")=>"---\n"+JSON.stringify({type:"hamlog-qso",id,fields:{QSO_DATE:{value:date},CALL:{value:"XX0TEST"},APP_UNKNOWN:{value:"007",type:"N"}}})+"\n---\n\nNota de prueba\n";
function fixture(files:Fake[]){
 const dirs=new Set<string>();
 const app={vault:{getAbstractFileByPath:(path:string)=>files.find(f=>f.path===path)||(dirs.has(path)?{path}:null),createFolder:async(path:string)=>{dirs.add(path);},getMarkdownFiles:()=>files.filter(f=>f.name.endsWith(".md")),getFiles:()=>files,read:async(f:Fake)=>f.raw,process:async(f:Fake,fn:(raw:string)=>string)=>{f.raw=fn(f.raw);return f.raw;},create:async(path:string,raw:string)=>{if(files.some(f=>f.path===path))throw Error("Exists");files.push(make(path,raw));}},fileManager:{renameFile:async(f:Fake,path:string)=>{if(files.some(x=>x.path===path))throw Error("Conflict");f.path=path;f.name=path.split("/").pop()!;}}} as unknown as App;
 return {store:new Store(app),files,dirs};
}
test("migración mueve QSO y exportaciones sin reescribirlos; es idempotente",async()=>{
 const raw=note("id-1");const {store,files}=fixture([make("HamLog/QSO/id-1.md",raw),make("HamLog/Exportaciones/log.adi","<EOR>"),make("HamLog/Personal.md","No tocar")]);
 const a=await store.migrateLegacy();assert.deepEqual(a,{moved:1,exports:1,pending:[]});
 assert.equal(files.find(x=>x.name==="id-1.md")?.path,"500_HamRadio/01_qso/2026/12/id-1.md");assert.equal(files.find(x=>x.name==="id-1.md")?.raw,raw);
 assert.equal(files.find(x=>x.name==="log.adi")?.path,"500_HamRadio/06_exportaciones/log.adi");
 assert.equal(files.find(x=>x.name==="Personal.md")?.path,"HamLog/Personal.md");
 assert.deepEqual(await store.migrateLegacy(),{moved:0,exports:0,pending:[]});
 assert.equal((await store.list()).result.length,1);
});
test("colisión por ID o ruta no sobrescribe ni borra y lista contactos no migrados",async()=>{
 const a=make("HamLog/QSO/old.md",note("same")),b=make("500_HamRadio/01_qso/2026/12/new.md",note("same","20261229")),c=make("HamLog/QSO/block.md",note("other")),d=make("500_HamRadio/01_qso/2026/12/block.md",note("different"));
 const {store}=fixture([a,b,c,d]);const m=await store.migrateLegacy();assert.equal(m.moved,0);assert.equal(m.pending.length,2);assert.equal(a.path,"HamLog/QSO/old.md");assert.equal(c.path,"HamLog/QSO/block.md");
 const list=await store.list();assert.equal(list.result.length,3);assert.equal(list.errors.length,1);assert.ok(list.errors[0].includes("ID duplicado"));
});

test("fichas migradas conservan ADIF, comentarios y propiedades propias; reintento idempotente",async()=>{
 const q={id:"id-1",fields:{CALL:{value:"XX0TEST"},QSO_DATE:{value:"20261230"},TIME_ON:{value:"013000"},APP_UNKNOWN:{value:"007",type:"N"}}};
 const raw="---\n"+JSON.stringify({type:"hamlog-qso",id:q.id,fields:q.fields,cssclasses:["personal"],tags:["radio"],extra:"preservar"})+"\n---\n\n## Mi nota\nUn enlace [[Antena]] y texto personal.\n";
 const f=make("500_HamRadio/01_qso/2026/12/id-1.md",raw);const {store,files}=fixture([f]);
 assert.deepEqual(await store.migrateNotes(),{updated:1,pending:[]});assert.equal(files.length,1);
 assert.deepEqual(decode(f.raw),q);assert.match(f.raw,/# XX0TEST · 2026\/12\/30/);assert.match(f.raw,/01:30:00/);assert.match(f.raw,/Otros campos ADIF/);
 assert.ok(f.raw.endsWith(raw.slice(raw.indexOf("\n## Mi nota"))));assert.match(f.raw,/"personal","hamlog-qso-note"/);assert.match(f.raw,/"extra":"preservar"/);
 const after=f.raw;assert.deepEqual(await store.migrateNotes(),{updated:0,pending:[]});assert.equal(f.raw,after);
 const row=(await store.list()).result[0];await store.save({...q,fields:{...q.fields,CALL:{value:"XX1NEW"}}},row);
 assert.match(f.raw,/# XX1NEW/);assert.doesNotMatch(f.raw,/# XX0TEST/);assert.ok(f.raw.endsWith(raw.slice(raw.indexOf("\n## Mi nota"))));assert.match(f.raw,/"extra":"preservar"/);
 assert.equal(files.length,1);
});
test("nuevas notas se generan legibles y marcadores dañados quedan intactos",async()=>{
 const {store,files}=fixture([]);const q={id:"new",fields:{CALL:{value:"XX0TEST"},QSO_DATE:{value:"20261230"},COMMENT:{value:"A|B <img> [[nota]]\nsegunda"}}};
 await store.save(q);assert.equal(files.length,1);assert.deepEqual(decode(files[0].raw),q);assert.match(files[0].raw,/A&#124;B &#60;img&#62;/);assert.match(files[0].raw,/## Notas de la bóveda/);
 files[0].raw=files[0].raw.replace("<!-- hamlog: ficha fin -->","");const raw=files[0].raw;
 assert.deepEqual(await store.migrateNotes(),{updated:0,pending:[files[0].path]});assert.equal(files[0].raw,raw);
});
test("migración masiva de 541 notas sin cambiar rutas ni campos",async()=>{
 const files=Array.from({length:541},(_,i)=>make("500_HamRadio/01_qso/2026/12/id-"+i+".md",note("id-"+i)));
 const paths=files.map(f=>f.path);const records=files.map(f=>decode(f.raw));const {store}=fixture(files);
 assert.deepEqual(await store.migrateNotes(),{updated:541,pending:[]});assert.deepEqual(files.map(f=>f.path),paths);assert.deepEqual(files.map(f=>decode(f.raw)),records);
 assert.deepEqual(await store.migrateNotes(),{updated:0,pending:[]});
});

test("edición en propiedades de Obsidian actualiza ficha y snapshot sin tocar texto libre",async()=>{
 const f=make("500_HamRadio/01_qso/2026/12/edit.md",note("edit"));const {store}=fixture([f]);
 await store.migrateNotes();
 const meta=JSON.parse(f.raw.split("\n")[1]);meta.call="XX1DIRECT";meta.qso_date="2026-12-29";
 f.raw=f.raw.replace(/^---\n[^\n]+\n---\n/,"---\n"+JSON.stringify(meta)+"\n---\n");
 const row=(await store.list()).result[0];assert.equal(row.q.fields.CALL.value,"XX1DIRECT");assert.equal(row.q.fields.QSO_DATE.value,"20261229");
 await store.refreshNote(row.file);assert.match(f.raw,/# XX1DIRECT · 2026\/12\/29/);assert.ok(f.raw.endsWith("Nota de prueba\n"));
 assert.deepEqual(await store.migrateNotes(),{updated:0,pending:[]});
});
