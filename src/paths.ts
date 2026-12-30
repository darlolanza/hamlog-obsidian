import {Fields,val,validDate} from "./core";
export const ROOT="500_HamRadio";
export const QSO_ROOT=ROOT+"/01_qso";
export const EXPORT_ROOT=ROOT+"/06_exportaciones";
export const LEGACY_QSO="HamLog/QSO";
export const LEGACY_EXPORT="HamLog/Exportaciones";
export const FOLDERS=["01_qso","02_estacion","03_qsl","04_diplomas","05_adjuntos","06_exportaciones"].map(x=>ROOT+"/"+x);
export function dateFolder(fields:Fields){const d=val(fields,"QSO_DATE");return validDate(d)?QSO_ROOT+"/"+d.slice(0,4)+"/"+d.slice(4,6):QSO_ROOT+"/sin_fecha";}
export function isQsoPath(path:string){return path.startsWith(QSO_ROOT+"/")||path.startsWith(LEGACY_QSO+"/");}
export function qsoPath(fields:Fields,id:string){if(!/^[A-Za-z0-9_-]+$/.test(id))throw Error("ID de QSO inválido");return dateFolder(fields)+"/"+id+".md";}
