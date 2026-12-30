import test from "node:test";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import type {App} from "obsidian";
const req=createRequire(import.meta.url);
const mod=req("node:module") as any;
const load=mod._load;
mod._load=function(id:string,...args:any[]){if(id==="obsidian")return {parseYaml:JSON.parse,stringifyYaml:JSON.stringify,normalizePath:(x:string)=>x};return load.call(this,id,...args);};
const {Store,encode}=req("../src/store.ts") as typeof import("../src/store");
mod._load=load;
type Fake={path:string;name:string;raw:string};
const make=(path:string,raw:string):Fake=>({path,name:path.split("/").pop()!,raw});
const note=(id:string,date="20261230")=>encode({id,fields:{QSO_DATE:{value:date},CALL:{value:"XX0TEST"},APP_UNKNOWN:{value:"007",type:"N"}}})+"\nNota de prueba\n";
function fixture(files:Fake[]){
 const dirs=new Set<string>();
 const app={vault:{getAbstractFileByPath:(path:string)=>files.find(f=>f.path===path)||(dirs.has(path)?{path}:null),createFolder:async(path:string)=>{dirs.add(path);},getMarkdownFiles:()=>files.filter(f=>f.name.endsWith(".md")),getFiles:()=>files,read:async(f:Fake)=>f.raw,create:async(path:string,raw:string)=>{if(files.some(f=>f.path===path))throw Error("Exists");files.push(make(path,raw));}},fileManager:{renameFile:async(f:Fake,path:string)=>{if(files.some(x=>x.path===path))throw Error("Conflict");f.path=path;f.name=path.split("/").pop()!;}}} as unknown as App;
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
