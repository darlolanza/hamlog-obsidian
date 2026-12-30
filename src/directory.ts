import {requestUrl} from "obsidian";
import {qrzFields,hamqthFields,publicDxccFields,Suggestion} from "./lookup-core";
const QRZ="https://xmldata.qrz.com/xml/current/";
const HAM="https://www.hamqth.com/api/v2";
type Outcome={suggestion?:Suggestion;status:string};
async function bounded<T>(p:Promise<T>):Promise<T>{let timer:ReturnType<typeof setTimeout>|undefined;try{return await Promise.race([p,new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(Error("timeout")),8500);})]);}finally{if(timer)clearTimeout(timer);}}
function xml(s:string){const d=new DOMParser().parseFromString(s,"application/xml");if(d.getElementsByTagName("parsererror").length)throw Error("XML inválido");return d;}
const tag=(d:Document|Element,k:string)=>d.getElementsByTagNameNS("*",k)[0]?.textContent?.trim()||"";
export class Directory {
 // Only in live memory. Never written to plugin settings, vault, or logs.
 private qrzUser="";private qrzPassword="";private qrzToken="";private hamKey="";private generation=0;
 get qrzConfigured(){return !!(this.qrzUser&&this.qrzPassword);}
 get hamConfigured(){return !!this.hamKey;}
 configure(user:string,password:string,key:string){this.qrzUser=user.trim();this.qrzPassword=password;this.hamKey=key.trim();this.qrzToken="";this.generation++;}
 clear(){this.configure("","","");}
 update(user:string,password:string,key:string){this.configure(user||this.qrzUser,password||this.qrzPassword,key||this.hamKey);}
 exportLocal(){return JSON.stringify({user:this.qrzUser,password:this.qrzPassword,key:this.hamKey});}
 importLocal(raw:string){try{const x=JSON.parse(raw);this.configure(typeof x.user==="string"?x.user:"",typeof x.password==="string"?x.password:"",typeof x.key==="string"?x.key:"");}catch{this.clear();}}
 private async qrzPost(params:Record<string,string>){const r=await bounded(requestUrl({url:QRZ,method:"POST",contentType:"application/x-www-form-urlencoded",body:new URLSearchParams(params).toString(),throw:false}));if(r.status!==200)throw Error("QRZ HTTP");return xml(r.text);}
 async qrz(call:string):Promise<Outcome>{if(!this.qrzConfigured)return {status:"QRZ sin configurar"};const gen=this.generation;try{for(let i=0;i<2;i++){if(gen!==this.generation)return {status:"Configuración modificada"};if(!this.qrzToken){const login=await this.qrzPost({username:this.qrzUser,password:this.qrzPassword,agent:"HamLog 0.1.1"});if(gen!==this.generation)return {status:"Configuración modificada"};this.qrzToken=tag(login,"Key");if(!this.qrzToken)return {status:"QRZ no autorizó la sesión; revisá tus credenciales"};}
 const doc=await this.qrzPost({s:this.qrzToken,callsign:call});if(gen!==this.generation)return {status:"Configuración modificada"};const err=tag(doc,"Error"),msg=tag(doc,"Message");if(/session.*(expir|timeout|invalid)|invalid.*session/i.test(err)&&i===0){this.qrzToken="";continue;}const node=doc.getElementsByTagNameNS("*","Callsign")[0];const key=tag(doc,"Key");if(key)this.qrzToken=key;else this.qrzToken="";
 if(!node)return {status:/subscription|subscriber/i.test(err+" "+msg)?"QRZ limita la consulta sin suscripción":err?"QRZ no devolvió el indicativo":"QRZ sin datos"};
 return {suggestion:qrzFields(k=>tag(node,k)),status:/subscription|subscriber/i.test(err+" "+msg)||tag(doc,"SubExp").toLowerCase()==="non-subscriber"?"QRZ: acceso gratuito limitado":"QRZ respondió"};}return {status:"QRZ sin sesión"};}catch{return {status:"QRZ no disponible"};}}
 async ham(call:string):Promise<Outcome>{if(!this.hamConfigured)return {status:"HamQTH sin clave"};try{const r=await bounded(requestUrl({url:HAM+"/callbook/"+encodeURIComponent(call)+"?app=HamLog",headers:{Authorization:"Bearer "+this.hamKey},throw:false}));if(r.status===401)return {status:"Clave HamQTH inválida o revocada"};if(r.status===404)return {status:"HamQTH sin coincidencia"};if(r.status!==200)return {status:"HamQTH no disponible"};return {suggestion:hamqthFields(r.json),status:"HamQTH respondió"};}catch{return {status:"HamQTH no disponible"};}}
 async dxcc(call:string,date:string):Promise<Outcome>{try{const r=await bounded(requestUrl({url:HAM+"/dxcc?"+new URLSearchParams({callsign:call,...(/^\d{8}$/.test(date)?{date:date.slice(0,4)+"-"+date.slice(4,6)+"-"+date.slice(6)}:{})}).toString(),throw:false}));if(r.status!==200)return {status:"DXCC en línea sin coincidencia"};return {suggestion:publicDxccFields(r.json),status:"DXCC en línea respondió"};}catch{return {status:"DXCC en línea no disponible"};}}
}
