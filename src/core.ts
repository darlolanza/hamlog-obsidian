// ADIF values remain strings (including leading zeroes); type indicators are retained.
export type Field = { value: string; type?: string };
export type Fields = Record<string, Field>;
export type Qso = { id: string; fields: Fields };
export type Profile = { id: string; label: string; fields: Fields };
export const bands: [string,number,number][] = [
 ["2190m",.1357,.1378],["630m",.472,.479],["560m",.501,.504],["160m",1.8,2],["80m",3.5,4],["60m",5.06,5.45],["40m",7,7.3],["30m",10.1,10.15],["20m",14,14.35],["17m",18.068,18.168],["15m",21,21.45],["12m",24.89,24.99],["10m",28,29.7],["8m",40,45],["6m",50,54],["5m",54,69.9],["4m",70,71],["2m",144,148],["1.25m",222,225],["70cm",420,450],["33cm",902,928],["23cm",1240,1300],["13cm",2300,2450],["9cm",3300,3500],["6cm",5650,5925],["3cm",10000,10500],["1.25cm",24000,24250],["6mm",47000,47200],["4mm",75500,81000],["2.5mm",119980,123000],["2mm",134000,149000],["1mm",241000,250000]
];
export const bandFor = (freq:string) => bands.find(([,min,max])=>Number(freq)>=min && Number(freq)<=max)?.[0] || "";
export const val = (f:Fields,k:string)=>f[k]?.value ?? "";
export function put(f:Fields,k:string,v:string){ if(v==="") delete f[k]; else f[k]={...f[k],value:v}; }
export function utcNow(d=new Date()):Fields {const s=d.toISOString();return {QSO_DATE:{value:s.slice(0,10).replace(/-/g,"")},TIME_ON:{value:s.slice(11,19).replace(/:/g,"")}};}
export function validDate(s:string){if(!/^\d{8}$/.test(s))return false;const iso=s.slice(0,4)+"-"+s.slice(4,6)+"-"+s.slice(6);const d=new Date(iso+"T00:00:00Z");return Number.isFinite(+d)&&d.toISOString().slice(0,10)===iso;}
export const validTime=(s:string)=>/^([01]\d|2[0-3])[0-5]\d([0-5]\d)?$/.test(s);
export function validate(f:Fields):string[]{
 const e:string[]=[];if(!/^[A-Z0-9/]{3,30}$/i.test(val(f,"CALL")))e.push("Indicativo inválido.");
 if(!validDate(val(f,"QSO_DATE")))e.push("Fecha UTC inválida (AAAA/MM/DD).");
 if(!validTime(val(f,"TIME_ON")))e.push("Hora UTC inválida (HH:MM o HH:MM:SS).");
 if(!val(f,"MODE"))e.push("Seleccioná un modo.");
 if(!val(f,"BAND"))e.push("Seleccioná una banda.");
 for(const k of ["FREQ","FREQ_RX","TX_PWR"])if(val(f,k)&&(!/^\d+(\.\d+)?$/.test(val(f,k))||Number(val(f,k))<=0))e.push(k+" debe ser un número positivo.");
 if(val(f,"TIME_OFF")&&!validTime(val(f,"TIME_OFF")))e.push("Hora final inválida.");
 if(val(f,"QSO_DATE_OFF")&&!validDate(val(f,"QSO_DATE_OFF")))e.push("Fecha final inválida.");
 if(val(f,"TIME_OFF") && (val(f,"QSO_DATE_OFF")||val(f,"QSO_DATE"))+val(f,"TIME_OFF").padEnd(6,"0")<val(f,"QSO_DATE")+val(f,"TIME_ON").padEnd(6,"0"))e.push("El final es anterior al inicio; revisá la fecha final UTC.");
 if(val(f,"FREQ")&&bandFor(val(f,"FREQ"))&&bandFor(val(f,"FREQ"))!==val(f,"BAND"))e.push("La frecuencia no corresponde a la banda.");
 return e;
}
export function duplicateKey(f:Fields){return ["CALL","QSO_DATE","BAND","MODE","SUBMODE","STATION_CALLSIGN"].map(k=>val(f,k).trim().toUpperCase()).join("|")+"|"+val(f,"TIME_ON").slice(0,4);}
export function possibleDuplicate(a:Fields,b:Fields){return duplicateKey(a)===duplicateKey(b);}
export function parseAdi(input:string):{header:Fields;records:Fields[]} {
 let s=input.replace(/^\uFEFF/,""), pos=0, fields:Fields=Object.create(null),header:Fields={}, records:Fields[]=[];
 while(pos<s.length){
  const start=s.indexOf("<",pos);if(start<0)break;
  const end=s.indexOf(">",start);if(end<0)throw Error("Etiqueta ADIF sin cerrar.");
  const tag=s.slice(start+1,end).trim(), upper=tag.toUpperCase();pos=end+1;
  if(upper==="EOH"){header=fields;fields=Object.create(null);continue;}
  if(upper==="EOR"){if(Object.keys(fields).length)records.push(fields);fields=Object.create(null);continue;}
  const m=/^([A-Z0-9_]+):(\d+)(?::([A-Z]))?$/i.exec(tag);if(!m)throw Error("Etiqueta ADIF inválida: "+tag);
  const n=Number(m[2]);if(!Number.isSafeInteger(n)||n>s.length-pos)throw Error("Longitud ADIF inválida: "+tag);
  // Length is characters, not UTF-8 bytes. Consume code points, including astral characters.
  let stop=pos;for(let i=0;i<n;i++){if(stop>=s.length)throw Error("Registro ADIF truncado.");stop+=s.codePointAt(stop)!>65535?2:1;}
  const k=m[1].toUpperCase();if(Object.prototype.hasOwnProperty.call(fields,k))throw Error("Campo duplicado en un registro: "+k);
  fields[k]={value:s.slice(pos,stop),...(m[3]?{type:m[3].toUpperCase()}:{})};pos=stop;
 }
 if(Object.keys(fields).length)throw Error("Falta <EOR> al final del archivo.");
 return {header,records};
}
export function writeAdi(records:Fields[]){return "HamLog for Obsidian\n<ADIF_VER:5>3.1.8 <PROGRAMID:6>HamLog <EOH>\n"+records.map(f=>Object.entries(f).map(([k,x])=>"<"+k+":"+Array.from(x.value).length+(x.type?":"+x.type:"")+">"+x.value).join(" ")+" <EOR>").join("\n")+"\n";}
export function writeCsv(records:Fields[]){const keys=Array.from(new Set(["CALL","QSO_DATE","TIME_ON","BAND","MODE",...records.flatMap(Object.keys)]));const esc=(s:string)=>'"'+(/^[\s]*[=+\-@\t\r]/.test(s)?"'":"")+s.replace(/"/g,'""')+'"';return "\uFEFF"+[keys.map(esc).join(","),...records.map(f=>keys.map(k=>esc(val(f,k))).join(","))].join("\r\n")+"\r\n";}
export function filterRecords(qs:Qso[],f:{query?:string;band?:string;mode?:string;country?:string;from?:string;to?:string}){
 const query=f.query?.toLowerCase().trim();return qs.filter(({fields:x})=>(!query||Object.values(x).some(v=>v.value.toLowerCase().includes(query)))&&(!f.band||val(x,"BAND")===f.band)&&(!f.mode||val(x,"MODE")===f.mode)&&(!f.country||val(x,"COUNTRY")===f.country)&&(!f.from||val(x,"QSO_DATE")>=f.from)&&(!f.to||val(x,"QSO_DATE")<=f.to)).sort((a,b)=>(val(b.fields,"QSO_DATE")+val(b.fields,"TIME_ON")).localeCompare(val(a.fields,"QSO_DATE")+val(a.fields,"TIME_ON")));
}
export function parseCsv(input:string):Fields[]{
 const s=input.replace(/^\uFEFF/,"");const rows:string[][]=[];let row:string[]=[],cell="",quoted=false,closed=false;
 const finish=()=>{row.push(cell);cell="";closed=false;};
 for(let i=0;i<s.length;i++){const c=s[i];if(quoted){if(c==='"'){if(s[i+1]==='"'){cell+='"';i++;}else{quoted=false;closed=true;}}else cell+=c;continue;}
 if(c==='"'&&!cell&&!closed){quoted=true;continue;}if(c===","){finish();continue;}if(c==="\n"||c==="\r"){if(c==="\r"&&s[i+1]==="\n")i++;finish();rows.push(row);row=[];continue;}if(closed||c==='"')throw Error("CSV inválido: comillas inesperadas.");cell+=c;}
 if(quoted)throw Error("CSV inválido: comillas sin cerrar.");if(cell||row.length||closed){finish();rows.push(row);}const keys=rows.shift()?.map(x=>x.trim().toUpperCase())||[];
 if(!keys.includes("CALL")||!keys.includes("QSO_DATE")||keys.some(k=>!/^[A-Z0-9_]+$/.test(k))||new Set(keys).size!==keys.length)throw Error("CSV requiere encabezados ADIF únicos, incluyendo CALL y QSO_DATE.");
 return rows.filter(r=>r.some(Boolean)).map((r,i)=>{if(r.length!==keys.length)throw Error("Cantidad de columnas inválida en fila "+(i+2));const f:Fields=Object.create(null);keys.forEach((k,j)=>{if(r[j])f[k]={value:r[j]};});return f;});
}
