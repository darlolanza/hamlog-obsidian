import {Fields, Qso, val, put} from "./core";
import data from "./data/dxcc.json";
export const identityKeys=["NAME","QTH","COUNTRY","GRIDSQUARE","DXCC","CQZ","ITUZ","CONT","STATE","QSL_VIA"] as const;
export type Origin="QRZ"|"HamQTH"|"Historial"|"DXCC local"|"DXCC HamQTH";
export type Suggestion={source:Origin; fields:Fields; officialCall?:string; note?:string};
type Country=[number,string,string,number[],number[],string[]];
const entries=(data as Country[]).flatMap(row=>{try{return [{row,re:new RegExp(row[2],"i")}];}catch{return [];}});
export const validCall=(c:string)=>/^(?=.*[A-Z])(?=.*\d)[A-Z0-9]+(?:\/[A-Z0-9]+)*$/.test(c)&&c.length>=3&&c.length<=30;
const asText=(x:unknown)=>typeof x==="string"?x.trim():typeof x==="number"&&Number.isFinite(x)?String(x):"";
export function fieldsFrom(map:Record<string,unknown>):Fields {const f:Fields={};for(const k of identityKeys){const v=asText(map[k]);if(!v)continue;if(k==="GRIDSQUARE"&&!/^[A-R]{2}\d{2}([A-X]{2}(\d{2}([A-X]{2})?)?)?$/i.test(v))continue;if(k==="DXCC"&&(!/^\d{1,3}$/.test(v)||Number(v)<1))continue;if(k==="CQZ"&&(!/^\d{1,2}$/.test(v)||+v<1||+v>40))continue;if(k==="ITUZ"&&(!/^\d{1,2}$/.test(v)||+v<1||+v>90))continue;put(f,k,k==="GRIDSQUARE"?v.toUpperCase():v);}return f;}
export function prefixLookup(call:string):Suggestion|null {if(!validCall(call)||call.includes("/"))return null;const matches=entries.filter(x=>x.re.test(call));let best=matches.length===1?matches[0]:undefined;
 // General prefixes are only a suggestion: common Argentine and Spanish terrestrial assignments
 // overlap with special island/polar mappings. Treat portable stations separately, never guess a zone.
 if(!best&&/^L[O-W]\d[A-Z]+$/.test(call))best=matches.find(x=>x.row[0]===100);
 if(!best&&/^E[A-H][689][A-Z]+$/.test(call)){const exact=matches.filter(x=>x.row[0]!==281);if(exact.length===1)best=exact[0];}
 if(!best)return null;const [code,name,,cq,itu,cont]=best.row;return {source:"DXCC local",fields:fieldsFrom({DXCC:code,COUNTRY:name,CQZ:cq.length===1?cq[0]:null,ITUZ:itu.length===1?itu[0]:null,CONT:cont.length===1?cont[0]:null}),note:"Estimación por prefijo; verificá la ubicación real."};}
export function historyLookup(call:string,records:Qso[]):Suggestion|null{const rows=records.filter(r=>val(r.fields,"CALL").toUpperCase()===call).sort((a,b)=>(val(b.fields,"QSO_DATE")+val(b.fields,"TIME_ON")).localeCompare(val(a.fields,"QSO_DATE")+val(a.fields,"TIME_ON")));const f:Fields={};if(rows.length){for(const k of identityKeys)if(val(rows[0].fields,k))put(f,k,val(rows[0].fields,k));}return Object.keys(f).length?{source:"Historial",fields:f}:null;}
export function hamqthFields(x:any):Suggestion {return {source:"HamQTH",officialCall:asText(x?.callsign).toUpperCase(),fields:fieldsFrom({NAME:x?.name||x?.nick,QTH:x?.qth,COUNTRY:x?.country,DXCC:x?.dxcc,CQZ:x?.cq,ITUZ:x?.itu,CONT:x?.continent,GRIDSQUARE:x?.location?.grid})};}
export function publicDxccFields(x:any):Suggestion {return {source:"DXCC HamQTH",officialCall:asText(x?.callsign).toUpperCase(),fields:fieldsFrom({COUNTRY:x?.entity?.name,DXCC:x?.entity?.adif,CQZ:x?.waz,ITUZ:x?.itu,CONT:x?.continent}),note:"Estimación DXCC; verificá la ubicación real."};}
export function qrzFields(get:(name:string)=>string):Suggestion {return {source:"QRZ",officialCall:get("call").toUpperCase(),fields:fieldsFrom({NAME:get("name_fmt")||[get("fname"),get("name")].filter(Boolean).join(" "),QTH:get("addr2"),COUNTRY:get("land"),GRIDSQUARE:get("grid"),DXCC:get("dxcc"),CQZ:get("cqzone"),ITUZ:get("ituzone"),STATE:get("state"),QSL_VIA:get("qslmgr")})};}
export type Ownership=Record<string,{value:string;source:Origin}>;
export function applySuggestions(f:Fields,owned:Ownership,suggestions:Suggestion[]){for(const s of suggestions){const code=val(f,"DXCC"),incoming=val(s.fields,"DXCC");for(const k of identityKeys){if(code&&incoming&&+code!==+incoming&&["COUNTRY","DXCC","CQZ","ITUZ","CONT","GRIDSQUARE","QTH","STATE"].includes(k))continue;const v=val(s.fields,k);if(!v||val(f,k))continue;put(f,k,v);owned[k]={value:v,source:s.source};}}}
export function clearOwned(f:Fields,owned:Ownership){for(const [k,x] of Object.entries(owned)){if(val(f,k)===x.value)delete f[k];delete owned[k];}}
