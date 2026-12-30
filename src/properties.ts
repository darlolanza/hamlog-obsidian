import {Field,Fields,validDate,validTime} from "./core";

type Meta=Record<string,unknown>;
const own=(o:object,k:string)=>Object.prototype.hasOwnProperty.call(o,k);
const fieldName=/^[A-Z0-9_]+$/;
const propName=/^[a-z0-9_]+$/;
const reserved=new Set(["type","id","fields","cssclasses","tags","aliases","hamlog_schema","hamlog_adif_keys","__proto__","constructor","prototype"]);
const dates=new Set(["QSO_DATE","QSO_DATE_OFF","QSLSDATE","QSLRDATE","LOTW_QSLSDATE","LOTW_QSLRDATE","EQSL_QSLSDATE","EQSL_QSLRDATE"]);
const times=new Set(["TIME_ON","TIME_OFF"]);
const numeric=new Set(["FREQ","FREQ_RX","TX_PWR","RX_PWR","DISTANCE","DXCC","MY_DXCC","CQZ","ITUZ","MY_CQ_ZONE","MY_ITU_ZONE"]);
export function validateFields(raw:unknown):Fields{
 if(!raw||typeof raw!=="object"||Array.isArray(raw))throw Error("Campos ADIF inválidos.");
 const fields:Fields={};
 for(const [k,v] of Object.entries(raw)){
  if(!fieldName.test(k)||!v||typeof v.value!=="string"||(v.type!==undefined&&(typeof v.type!=="string"||! /^[A-Z]$/.test(v.type))))throw Error("Campo ADIF inválido: "+k);
  fields[k]={value:v.value,...(v.type!==undefined?{type:v.type}:{})};
 }return fields;
}
function dateField(k:string,f:Field){return dates.has(k)||f.type==="D";}
function timeField(k:string,f:Field){return times.has(k)||f.type==="T";}
export function projected(k:string,f:Field):string|number{
 const s=f.value;
 if(dateField(k,f)&&validDate(s))return s.slice(0,4)+"-"+s.slice(4,6)+"-"+s.slice(6);
 if(timeField(k,f)&&validTime(s))return s.match(/.{2}/g)!.join(":");
 // The original string is retained in fields, including trailing or leading zeroes.
 if(numeric.has(k)&&/^[+-]?\d+(\.\d+)?$/.test(s)&&Number.isFinite(Number(s))&&Math.abs(Number(s))<=Number.MAX_SAFE_INTEGER&&s.replace(/[^0-9]/g,"").length<=15)return Number(s);
 return s;
}
function mapping(meta:Meta):Record<string,string>{
 if(meta.hamlog_schema!==2||!meta.hamlog_adif_keys||typeof meta.hamlog_adif_keys!=="object"||Array.isArray(meta.hamlog_adif_keys))throw Error("Esquema de propiedades HamLog inválido.");
 const out:Record<string,string>=Object.create(null),seen=new Set<string>();
 for(const [k,p] of Object.entries(meta.hamlog_adif_keys)){
  if(!fieldName.test(k)||typeof p!=="string"||!propName.test(p)||reserved.has(p)||p.startsWith("hamlog_")||seen.has(p))throw Error("Asignación de propiedad ADIF inválida.");
  out[k]=p;seen.add(p);
 }return out;
}
export function readFields(meta:Meta):Fields{
 const original=validateFields(meta.fields);
 if(meta.hamlog_schema!==2)return original;
 const keys=mapping(meta),out:Fields={};
 for(const [k,f] of Object.entries(original)){
  if(!own(keys,k))throw Error("Falta asignación de propiedad ADIF: "+k);
  const p=keys[k],v=meta[p];
  // Removing a managed property removes the corresponding ADIF field.
  if(!own(meta,p)||v===null||v===undefined)continue;
  if(typeof v!=="string"&&typeof v!=="number")throw Error("Propiedad ADIF inválida: "+p);
  const expected=projected(k,f);
  if(v===expected||String(v)===String(expected)){out[k]=f;continue;}
  let s=String(v);
  if(dateField(k,f)&&/^\d{4}[-/]\d{2}[-/]\d{2}$/.test(s))s=s.replace(/[-/]/g,"");
  if(timeField(k,f)&&/^\d{2}:\d{2}(:\d{2})?$/.test(s))s=s.replace(/:/g,"");
  out[k]={...f,value:s};
 }
 // The registry only maps fields present in the snapshot; stale entries are rejected.
 for(const k of Object.keys(keys))if(!own(original,k))throw Error("Asignación ADIF sin campo original: "+k);
 return out;
}
export function writeFields(meta:Meta,fields:Fields){
 const checked=validateFields(fields);
 const old=meta.hamlog_schema===2?mapping(meta):Object.create(null) as Record<string,string>;
 if(meta.hamlog_schema!==2&&(own(meta,"hamlog_schema")||own(meta,"hamlog_adif_keys")))throw Error("Propiedades reservadas en conflicto; no se modificó la nota.");
 // Reuse managed names; never overwrite unrelated custom properties.
 for(const [k,p] of Object.entries(old))if(!own(checked,k))delete meta[p];
 const keys:Record<string,string>=Object.create(null);
 const used=new Set(Object.values(old));
 for(const [k,f] of Object.entries(checked)){
  let p=old[k];
  if(!p){
   const base=k.toLowerCase();p=base;
   if(reserved.has(p)||p.startsWith("hamlog_")||own(meta,p)||used.has(p))p="adif_"+base;
   let n=2;const root=p;
   while(reserved.has(p)||p.startsWith("hamlog_")||own(meta,p)||used.has(p))p=root+"_"+n++;
  }
  used.add(p);keys[k]=p;meta[p]=projected(k,f);
 }
 meta.fields=checked;meta.hamlog_schema=2;meta.hamlog_adif_keys=keys;
 return meta;
}
