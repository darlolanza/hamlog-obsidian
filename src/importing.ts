import {Fields, Qso, duplicateKey, parseAdi, parseCsv, val, validDate} from "./core";

export function createId(): string {
 if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
 const b = crypto.getRandomValues(new Uint8Array(16));
 b[6]=(b[6]&15)|64; b[8]=(b[8]&63)|128;
 const s=Array.from(b,x=>x.toString(16).padStart(2,"0")).join("");
 return [s.slice(0,8),s.slice(8,12),s.slice(12,16),s.slice(16,20),s.slice(20)].join("-");
}
export function decodeImport(bytes: ArrayBuffer | Uint8Array): string {
 const b=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);
 if(b[0]===255&&b[1]===254)return new TextDecoder("utf-16le").decode(b);
 if(b[0]===254&&b[1]===255)return new TextDecoder("utf-16be").decode(b);
 try{return new TextDecoder("utf-8",{fatal:true}).decode(b);}
 catch{return new TextDecoder("windows-1252").decode(b);}
}
export function previewImport(name:string,bytes:ArrayBuffer|Uint8Array){
 if(!/\.(adi|adif|csv)$/i.test(name))throw Error("Elegí un archivo .ADI, .ADIF o .CSV.");
 const content=decodeImport(bytes);
 const records=/\.csv$/i.test(name)?parseCsv(content):parseAdi(content).records;
 if(!records.length)throw Error("El archivo no contiene QSO.");
 const dates=records.map(f=>val(f,"QSO_DATE")).filter(validDate).sort();
 return {name,records,first:dates[0]||"",last:dates[dates.length-1]||"",invalidDates:records.length-dates.length};
}
export function exactKey(f: Fields){
 return JSON.stringify(Object.keys(f).sort().map(k=>[k,f[k].value,f[k].type||""]));
}
export type ImportStats={total:number;processed:number;added:number;omitted:number};
export async function importRecords(records:Fields[], existing:Fields[], save:(q:Qso)=>Promise<void>, options:{skipExact:boolean;skipPossible:boolean;progress?:(stats:ImportStats)=>void;id?:()=>string}){
 const exact=new Set(existing.map(exactKey)), possible=new Set(existing.map(duplicateKey));
 const stats:ImportStats={total:records.length,processed:0,added:0,omitted:0};
 options.progress?.({...stats});
 for(const f of records){
  const key=exactKey(f), coarse=duplicateKey(f);
  if((options.skipExact&&exact.has(key))||(options.skipPossible&&possible.has(coarse)))stats.omitted++;
  else{
   await save({id:(options.id||createId)(),fields:f});
   exact.add(key);possible.add(coarse);stats.added++;
  }
  stats.processed++;options.progress?.({...stats});
  if(stats.processed%10===0)await new Promise<void>(resolve=>setTimeout(resolve,0));
 }
 return stats;
}
export function vaultImportPath(path:string){
 const p=path.trim();
 if(!p||p.startsWith("/")||p.includes("\\")||p.includes(":")||p.split("/").some(x=>!x||x===".."||x==="."))throw Error("Ingresá una ruta relativa dentro de la bóveda.");
 if(!/\.(adi|adif|csv)$/i.test(p))throw Error("La ruta debe terminar en .ADI, .ADIF o .CSV.");
 return p;
}
