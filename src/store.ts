import {App,TFile,parseYaml,stringifyYaml,normalizePath} from "obsidian";
import {Fields,Qso} from "./core";
import {ROOT,QSO_ROOT,EXPORT_ROOT,LEGACY_QSO,LEGACY_EXPORT,FOLDERS,dateFolder,isQsoPath,qsoPath} from "./paths";
export {ROOT} from "./paths";
export function decode(text:string):Qso|null{
 const m=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);if(!m)return null;
 const x=parseYaml(m[1]);if(x?.type!=="hamlog-qso"||typeof x.id!=="string"||!x.fields||typeof x.fields!=="object")return null;
 for(const [k,v] of Object.entries(x.fields))if(!/^[A-Z0-9_]+$/.test(k)||!v||typeof (v as any).value!=="string"||((v as any).type!==undefined&&!/^[A-Z]$/.test((v as any).type)))throw Error("Campos inválidos");
 return {id:x.id,fields:x.fields as Fields};
}
export function encode(q:Qso){return "---\n"+stringifyYaml({type:"hamlog-qso",id:q.id,fields:q.fields}).trimEnd()+"\n---\n";}
type Entry={q:Qso;file:TFile;raw:string};
export type Migration={moved:number;exports:number;pending:string[]};
export class Store {
 private migration?:Promise<Migration>;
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
 async save(q:Qso,original?:{file:TFile;raw:string}){if(original){await this.app.vault.process(original.file,current=>{if(current!==original.raw)throw Error("El registro cambió en la bóveda. Volvé a abrirlo antes de editar.");const body=current.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/,"");return encode(q)+body;});}else{await this.folder(dateFolder(q.fields));await this.app.vault.create(normalizePath(qsoPath(q.fields,q.id)),encode(q));}}
 async delete(file:TFile){await this.app.fileManager.trashFile(file);}
}
