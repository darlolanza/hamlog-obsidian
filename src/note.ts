import {Fields,Qso,val} from "./core";
import {displayDate,displayTime} from "./operating";

type Column=[string,string,("date"|"time"|"mhz"|"w")?];
export const sections:{title:string;fields:Column[]}[]=[
 {title:"Datos básicos",fields:[["CALL","Indicativo del corresponsal"],["QSO_DATE","Fecha del contacto","date"],["TIME_ON","Hora de inicio UTC","time"],["TIME_OFF","Hora de finalización UTC","time"],["QSO_DATE_OFF","Fecha de finalización","date"],["BAND","Banda"],["FREQ","Frecuencia TX","mhz"],["FREQ_RX","Frecuencia RX","mhz"],["BAND_RX","Banda RX"],["MODE","Modo"],["SUBMODE","Submodo"],["RST_SENT","Reporte enviado"],["RST_RCVD","Reporte recibido"]]},
 {title:"Datos del corresponsal",fields:[["NAME","Nombre"],["QTH","Localidad"],["COUNTRY","País"],["DXCC","Entidad DXCC"],["CONT","Continente"],["STATE","Provincia o estado"],["GRIDSQUARE","Grid Locator"],["CQZ","Zona CQ"],["ITUZ","Zona ITU"]]},
 {title:"Estación propia",fields:[["STATION_CALLSIGN","Indicativo propio"],["OPERATOR","Operador"],["MY_CITY","Ubicación propia"],["MY_COUNTRY","País propio"],["MY_GRIDSQUARE","Grid Locator propio"],["TX_PWR","Potencia utilizada","w"],["MY_RIG","Equipo utilizado"],["MY_ANTENNA","Antena utilizada"]]},
 {title:"Confirmaciones",fields:[["QSL_SENT","QSL enviada"],["QSL_RCVD","QSL recibida"],["QSLSDATE","Fecha de envío","date"],["QSLRDATE","Fecha de recepción","date"],["QSL_VIA","QSL Manager / vía"],["LOTW_QSL_RCVD","Confirmación LoTW"],["LOTW_QSL_SENT","Envío LoTW"],["LOTW_QSLRDATE","Fecha recepción LoTW","date"],["LOTW_QSLSDATE","Fecha envío LoTW","date"],["EQSL_QSL_RCVD","Confirmación eQSL"],["EQSL_QSL_SENT","Envío eQSL"],["EQSL_QSLRDATE","Fecha recepción eQSL","date"],["EQSL_QSLSDATE","Fecha envío eQSL","date"]]},
 {title:"Datos adicionales",fields:[["PROP_MODE","Modo de propagación"],["SAT_NAME","Satélite"],["SAT_MODE","Modo del satélite"],["IOTA","Referencia IOTA"],["SOTA_REF","Referencia SOTA"],["POTA_REF","Referencia POTA"],["CONTEST_ID","Concurso"],["COMMENT","Comentarios"],["NOTES","Notas personales"]]}
];
// Entity escaping prevents imported text from breaking tables or injecting markup.
const safe=(s:string)=>s.replace(/[&<>"|\\`*_~\[\]#!]/g,c=>"&#"+c.charCodeAt(0)+";").replace(/\r\n|\r|\n/g,"<br>");
function format(f:Fields,[k,,type]:Column){const v=val(f,k);if(!v)return "—";return safe(type==="date"?displayDate(v):type==="time"?displayTime(v):type==="mhz"?v+" MHz":type==="w"?v+" W":v);}
const START="<!-- hamlog: ficha inicio -->",END="<!-- hamlog: ficha fin -->";
export function renderNote(q:Qso){
 const f=q.fields, title=safe(val(f,"CALL")||"QSO sin indicativo"), date=safe(displayDate(val(f,"QSO_DATE")));
 const lines=[START,"# "+title+(date?" · "+date:""),""];
 const known=new Set<string>();
 for(const group of sections){lines.push("## "+group.title,"","| Campo | Valor |","| --- | --- |");for(const field of group.fields){known.add(field[0]);lines.push("| "+field[1]+" | "+format(f,field)+" |");}lines.push("");}
 const additional=Object.keys(f).filter(k=>!known.has(k)).sort();
 if(additional.length){lines.push("## Otros campos ADIF","","| Campo ADIF | Valor |","| --- | --- |");for(const k of additional)lines.push("| "+safe(k)+" | "+format(f,[k,k])+" |");lines.push("");}
 lines.push(END);return lines.join("\n");
}
export function updateNoteBody(body:string,q:Qso){
 const starts=body.split(/\r?\n/).filter(l=>l===START).length, ends=body.split(/\r?\n/).filter(l=>l===END).length;
 const generated=renderNote(q);
 if(!starts&&!ends)return "\n"+generated+"\n\n"+(body.trim()?body:"## Notas de la bóveda\n\n");
 if(starts!==1||ends!==1)throw Error("Marcadores de ficha HamLog incompletos o repetidos; revisá la nota.");
 const a=/^<!-- hamlog: ficha inicio -->\r?$/m.exec(body)?.index??-1,b=/^<!-- hamlog: ficha fin -->\r?$/m.exec(body)?.index??-1;
 if(a<0||b<a)throw Error("Marcadores de ficha HamLog fuera de orden.");
 return body.slice(0,a)+generated+body.slice(b+END.length);
}
