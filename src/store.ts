import {App,TFile,parseYaml,stringifyYaml,normalizePath} from "obsidian";
import {Fields,Qso} from "./core";
export const ROOT="HamLog";
export function decode(text:string):Qso|null{
 const m=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);if(!m)return null;
 const x=parseYaml(m[1]);if(x?.type!=="hamlog-qso"||typeof x.id!=="string"||!x.fields||typeof x.fields!=="object")return null;
 for(const [k,v] of Object.entries(x.fields))if(!/^[A-Z0-9_]+$/.test(k)||!v||typeof (v as any).value!=="string"||((v as any).type!==undefined&&!/^[A-Z]$/.test((v as any).type)))throw Error("Campos inválidos");
 return {id:x.id,fields:x.fields as Fields};
}
export function encode(q:Qso){return "---\n"+stringifyYaml({type:"hamlog-qso",id:q.id,fields:q.fields}).trimEnd()+"\n---\n";}
export class Store {
 constructor(private app:App){}
 async folder(path:string){let p="";for(const bit of path.split("/")){p=p?p+"/"+bit:bit;if(!this.app.vault.getAbstractFileByPath(p)){try{await this.app.vault.createFolder(p);}catch(e){if(!this.app.vault.getAbstractFileByPath(p))throw e;}}}}
 async list(){const result:{q:Qso;file:TFile;raw:string}[]=[];const errors:string[]=[];for(const file of this.app.vault.getMarkdownFiles().filter(f=>f.path.startsWith(ROOT+"/QSO/"))){try{const raw=await this.app.vault.read(file);const q=decode(raw);if(q)result.push({q,file,raw});else errors.push(file.path);}catch{errors.push(file.path);}}return {result,errors};}
 async save(q:Qso,original?:{file:TFile;raw:string}){const path=normalizePath(ROOT+"/QSO/"+q.id+".md");if(original){await this.app.vault.process(original.file,current=>{if(current!==original.raw)throw Error("El registro cambió en la bóveda. Volvé a abrirlo antes de editar.");const body=current.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/,"");return encode(q)+body;});}else{await this.folder(ROOT+"/QSO");await this.app.vault.create(path,encode(q));}}
 async delete(file:TFile){await this.app.fileManager.trashFile(file);}
}
