import {requestUrl} from "obsidian";
import {qrzFields,hamqthFields,publicDxccFields,Suggestion} from "./lookup-core";
const QRZ="https://xmldata.qrz.com/xml/current/";
const HAM="https://www.hamqth.com/api/v2";
export type Outcome={suggestion?:Suggestion;status:string};
export type LoginOutcome={ok:boolean;limited:boolean;status:string};
async function bounded<T>(p:Promise<T>):Promise<T>{let timer:ReturnType<typeof setTimeout>|undefined;try{return await Promise.race([p,new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(Error("timeout")),8500);})]);}finally{if(timer)clearTimeout(timer);}}
function xml(s:string){const d=new DOMParser().parseFromString(s,"application/xml");if(d.getElementsByTagName("parsererror").length)throw Error("XML inválido");return d;}
const tag=(d:Document|Element,k:string)=>d.getElementsByTagNameNS("*",k)[0]?.textContent?.trim()||"";
export class Directory {
 // Only in live memory. Never written to plugin settings, vault, or logs.
 private qrzUser="";private qrzPassword="";private qrzToken="";private hamKey="";private generation=0;private qrzLimited=false;private qrzStatus="Sin configurar";private retryAfter=0;private loginPending?:Promise<LoginOutcome>;
 get qrzUsername(){return this.qrzUser;}
 get qrzConnectionStatus(){return this.qrzStatus;}
 get qrzConfigured(){return !!(this.qrzUser&&this.qrzPassword);}
 get hamConfigured(){return !!this.hamKey;}
 configure(user:string,password:string,key:string){this.qrzUser=user.trim();this.qrzPassword=password;this.hamKey=key.trim();this.qrzToken="";this.qrzLimited=false;this.retryAfter=0;this.loginPending=undefined;this.qrzStatus=this.qrzConfigured?"QRZ configurado · sin comprobar":"Sin configurar";this.generation++;}
 clear(){this.configure("","","");}
 clearQrz(){this.configure("","",this.hamKey);}
 clearHam(){this.hamKey="";this.generation++;}
 update(user:string,password:string,key:string){if(user||password)this.configure(user||this.qrzUser,password||this.qrzPassword,key||this.hamKey);else if(key)this.hamKey=key.trim();}
 exportLocal(){return JSON.stringify({user:this.qrzUser,password:this.qrzPassword,key:this.hamKey});}
 importLocal(raw:string){try{const x=JSON.parse(raw);this.configure(typeof x.user==="string"?x.user:"",typeof x.password==="string"?x.password:"",typeof x.key==="string"?x.key:"");}catch{this.clear();}}
 private async qrzPost(params:Record<string,string>){const r=await bounded(requestUrl({url:QRZ,method:"POST",contentType:"application/x-www-form-urlencoded",body:new URLSearchParams(params).toString(),throw:false}));if(r.status!==200)throw Error("QRZ HTTP");return xml(r.text);}
 private loginResult(ok:boolean,limited:boolean,status:string):LoginOutcome{this.qrzStatus=status;return {ok,limited,status};}
 async testQrzLogin(force=false):Promise<LoginOutcome>{
  if(!this.qrzConfigured)return this.loginResult(false,false,"Ingresá usuario y contraseña QRZ.");
  if(this.qrzToken&&!force)return this.loginResult(true,this.qrzLimited,this.qrzLimited?"Sesión QRZ iniciada · acceso gratuito limitado":"Sesión QRZ iniciada");
  if(this.loginPending)return this.loginPending;
  if(Date.now()<this.retryAfter&&!force)return {ok:false,limited:false,status:this.qrzStatus};
  const gen=this.generation;const run=async():Promise<LoginOutcome>=>{try{
   const login=await this.qrzPost({username:this.qrzUser,password:this.qrzPassword,agent:"HamLog"});
   if(gen!==this.generation)return {ok:false,limited:false,status:"Configuración modificada"};
   const key=tag(login,"Key"),err=tag(login,"Error"),msg=tag(login,"Message"),sub=tag(login,"SubExp");
   if(!key){this.qrzToken="";this.retryAfter=Date.now()+60000;const status=/password|username|login|auth/i.test(err)?"QRZ rechazó el usuario o la contraseña.":/subscriber|subscription/i.test(err+" "+msg)?"QRZ no habilitó una sesión XML con esta cuenta.":"QRZ no autorizó la sesión XML.";return this.loginResult(false,false,status);}
   this.qrzToken=key;this.qrzLimited=sub.toLowerCase()==="non-subscriber"||/subscription.*required|non.subscriber/i.test(err+" "+msg);this.retryAfter=0;
   return this.loginResult(true,this.qrzLimited,this.qrzLimited?"Sesión QRZ iniciada · acceso gratuito limitado":"Sesión QRZ iniciada · acceso XML disponible");
  }catch{if(gen!==this.generation)return {ok:false,limited:false,status:"Configuración modificada"};this.retryAfter=Date.now()+30000;this.qrzToken="";return this.loginResult(false,false,"No se pudo conectar a QRZ. Revisá Internet y volvé a probar.");}};
  const task=run();this.loginPending=task;try{return await task;}finally{if(this.loginPending===task)this.loginPending=undefined;}
 }
 async qrz(call:string):Promise<Outcome>{if(!this.qrzConfigured)return {status:"QRZ sin configurar"};const gen=this.generation;try{for(let i=0;i<2;i++){if(gen!==this.generation)return {status:"Configuración modificada"};const login=await this.testQrzLogin();if(!login.ok)return {status:login.status};
 const doc=await this.qrzPost({s:this.qrzToken,callsign:call});if(gen!==this.generation)return {status:"Configuración modificada"};const err=tag(doc,"Error"),msg=tag(doc,"Message");if(/session.*(expir|timeout|invalid)|invalid.*session/i.test(err)&&i===0){this.qrzToken="";continue;}const node=doc.getElementsByTagNameNS("*","Callsign")[0];const key=tag(doc,"Key");if(key)this.qrzToken=key;else this.qrzToken="";
 const limited=this.qrzLimited||/subscription|subscriber/i.test(err+" "+msg)||tag(doc,"SubExp").toLowerCase()==="non-subscriber";
 if(!node)return {status:limited?"QRZ limita la consulta sin suscripción":err?"QRZ no devolvió el indicativo":"QRZ sin datos"};
 const suggestion=qrzFields(k=>tag(node,k));return {suggestion,status:limited?"QRZ: acceso gratuito limitado":"QRZ respondió"};}return {status:"QRZ sin sesión"};}catch{return {status:"QRZ no disponible"};}}
 async ham(call:string):Promise<Outcome>{if(!this.hamConfigured)return {status:"HamQTH sin clave"};try{const r=await bounded(requestUrl({url:HAM+"/callbook/"+encodeURIComponent(call)+"?app=HamLog",headers:{Authorization:"Bearer "+this.hamKey},throw:false}));if(r.status===401)return {status:"Clave HamQTH inválida o revocada"};if(r.status===404)return {status:"HamQTH sin coincidencia"};if(r.status!==200)return {status:"HamQTH no disponible"};return {suggestion:hamqthFields(r.json),status:"HamQTH respondió"};}catch{return {status:"HamQTH no disponible"};}}
 async dxcc(call:string,date:string):Promise<Outcome>{try{const r=await bounded(requestUrl({url:HAM+"/dxcc?"+new URLSearchParams({callsign:call,...(/^\d{8}$/.test(date)?{date:date.slice(0,4)+"-"+date.slice(4,6)+"-"+date.slice(6)}:{})}).toString(),throw:false}));if(r.status!==200)return {status:"DXCC en línea sin coincidencia"};return {suggestion:publicDxccFields(r.json),status:"DXCC en línea respondió"};}catch{return {status:"DXCC en línea no disponible"};}}
}
