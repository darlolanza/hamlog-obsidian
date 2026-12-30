import {App,TFile,parseYaml,stringifyYaml,normalizePath} from "obsidian";
import {Qso} from "./core";
import {readFields,writeFields} from "./properties";
import {updateNoteBody} from "./note";
import {ROOT,QSO_ROOT,EXPORT_ROOT,LEGACY_QSO,LEGACY_EXPORT,FOLDERS,dateFolder,isQsoPath,qsoPath} from "./paths";
export {ROOT} from "./paths";
export function decode(text:string):Qso|null{
 const m=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);if(!m)return null;
 const x=parseYaml(m[1]);if(x?.type!=="hamlog-qso"||typeof x.id!=="string")return null;
 return {id:x.id,fields:readFields(x)};
}
const FRONT=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;
const NOTE_CLASS="hamlog-qso-note";
function withNoteClass(meta:Record<string,unknown>){
 const old=meta.cssclasses;
 if(Array.isArray(old)){if(!old.includes(NOTE_CLASS))meta.cssclasses=[...old,NOTE_CLASS];}
 else if(typeof old==="string"&&old.trim())meta.cssclasses=[old,NOTE_CLASS];
 else if(old===undefined||old===null||old==="")meta.cssclasses=[NOTE_CLASS];
 // Preserve nonstandard custom values rather than replacing them.
 return meta;
}
export function encode(q:Qso){return "---\n"+stringifyYaml(withNoteClass(writeFields({type:"hamlog-qso",id:q.id},q.fields))).trimEnd()+"\n---\n";}
export function prepareNote(text:string,q:Qso,edit=false){
 const match=FRONT.exec(text);if(!match)throw Error("Falta YAML de HamLog.");
 const meta=parseYaml(match[1]) as Record<string,unknown>;
 const before=JSON.stringify(meta);
 withNoteClass(meta);
 if(edit)meta.id=q.id;
 writeFields(meta,q.fields);
 const header=edit||before!==JSON.stringify(meta)?"---\n"+stringifyYaml(meta).trimEnd()+"\n---\n":match[0];
 return header+updateNoteBody(text.slice(match[0].length),q);
}
type Entry={q:Qso;file:TFile;raw:string};
export type Migration={moved:number;exports:number;pending:string[]};
export class Store {
 private migration?:Promise<Migration>;
 private noteMigration?:Promise<{updated:number;pending:string[]}>;
 constructor(private app:App){}
 async folder(path:string){let p="";for(const bit of path.split("/")){p=p?p+"/"+bit:bit;if(!this.app.vault.getAbstractFileByPath(p)){try{await this.app.vault.createFolder(p);}catch(e){if(!this.app.vault.getAbstractFileByPath(p))throw e;}}}}
 async migrateLegacy(){if(this.migration)return this.migration;const task=this.moveLegacy();this.migration=task;try{return await task;}finally{this.migration=undefined;}}
 private async moveLegacy():Promise<Migration>{
  const moved:Migration={moved:0,exports:0,pending:[]};
  for(const folder of FOLDERS)await this.folder(folder);
  // Read the target once by record ID; never overwrite an existing note.
  const seen=new Set<string>();
  for(const file of this.app.vault.getMarkdownFiles().filter(f=>f.path.startsWith(QSO_ROOT+"/"))){try{const q=decode(await this.app.vault.read(file));if(q)seen.add(q.id);}catch{/* list() reports unreadable files */}}
  for(const file of this.app.vault.getMarkdownFiles().filter(f=>f.path.startsWith(LEGACY_QSO+"/"))){
   const old=file.path;
   try{
    const q=decode(await this.app.vault.read(file));if(!q||seen.has(q.id)){moved.pending.push(old);continue;}
    const folder=dateFolder(q.fields);const target=normalizePath(folder+"/"+file.name);
    await this.folder(folder);
    if(this.app.vault.getAbstractFileByPath(target)){moved.pending.push(old);continue;}
    // Obsidian rename moves the original note and its content without rewriting it.
    await this.app.fileManager.renameFile(file,target);seen.add(q.id);moved.moved++;
   }catch{moved.pending.push(old);}
  }
  for(const file of this.app.vault.getFiles().filter(f=>f.path.startsWith(LEGACY_EXPORT+"/")&&/\.(adi|adif|csv)$/i.test(f.name))){
   const old=file.path;const target=normalizePath(EXPORT_ROOT+"/"+file.name);
   try{if(this.app.vault.getAbstractFileByPath(target)){moved.pending.push(old);continue;}await this.app.fileManager.renameFile(file,target);moved.exports++;}catch{moved.pending.push(old);}
  }
  return moved;
 }
 async list(){const result:Entry[]=[];const errors:string[]=[];const seen=new Map<string,Entry>();const files=this.app.vault.getMarkdownFiles().filter(f=>isQsoPath(f.path)).sort((a,b)=>Number(b.path.startsWith(QSO_ROOT+"/"))-Number(a.path.startsWith(QSO_ROOT+"/")));
  for(const file of files){try{const raw=await this.app.vault.read(file);const q=decode(raw);if(!q){errors.push(file.path);continue;}const prior=seen.get(q.id);if(prior){if(prior.raw!==raw)errors.push(file.path+" (ID duplicado con contenido distinto)");continue;}const entry={q,file,raw};seen.set(q.id,entry);result.push(entry);}catch{errors.push(file.path);}}return {result,errors};}
 async refreshNote(file:TFile){const raw=await this.app.vault.read(file);const q=decode(raw);if(!q)throw Error("No se pudo leer el QSO.");const next=prepareNote(raw,q);if(next!==raw)await this.app.vault.process(file,current=>{if(current!==raw)throw Error("El registro cambió. Volvé a abrirlo.");return next;});}
 async migrateNotes(){
  if(this.noteMigration)return this.noteMigration;
  const task=this.prepareNotes();this.noteMigration=task;try{return await task;}finally{this.noteMigration=undefined;}
 }
 private async prepareNotes(){
  const out={updated:0,pending:[] as string[]};
  for(const file of this.app.vault.getMarkdownFiles().filter(f=>isQsoPath(f.path))){
   try{const raw=await this.app.vault.read(file);const q=decode(raw);if(!q){out.pending.push(file.path);continue;}const next=prepareNote(raw,q);if(next===raw)continue;
    await this.app.vault.process(file,current=>{if(current!==raw)throw Error("El registro cambió durante la migración.");return next;});out.updated++;
    if(out.updated%20===0)await new Promise<void>(resolve=>setTimeout(resolve,0));
   }catch{out.pending.push(file.path);}
  }return out;
 }
 async save(q:Qso,original?:{file:TFile;raw:string}){if(original){await this.app.vault.process(original.file,current=>{if(current!==original.raw)throw Error("El registro cambió en la bóveda. Volvé a abrirlo antes de editar.");return prepareNote(current,q,true);});}else{await this.folder(dateFolder(q.fields));await this.app.vault.create(normalizePath(qsoPath(q.fields,q.id)),encode(q)+updateNoteBody("",q));}}
 async delete(file:TFile){await this.app.fileManager.trashFile(file);}
}
