import {App,PluginSettingTab,Modal} from "obsidian";
import type HamLog from "./main";
import {val} from "./core";
import {validCall} from "./lookup-core";
const SECRET="hamlog-directory";
const labels:Record<string,string>={NAME:"Nombre",QTH:"Localidad",COUNTRY:"País",GRIDSQUARE:"Grid locator",DXCC:"DXCC",CQZ:"Zona CQ",ITUZ:"Zona ITU",STATE:"Provincia / estado",QSL_VIA:"QSL vía"};

export function renderDirectorySettings(root:HTMLElement,plugin:HamLog){
 root.empty();root.addClass("hamlog-settings");const service=plugin.directory;const app=plugin.app;
 root.createEl("h2",{text:"Directorios de radioaficionados"});
 const opt=root.createEl("label",{cls:"hamlog-settings-toggle"});const automatic=opt.createEl("input",{type:"checkbox"});automatic.checked=plugin.data.onlineLookup;opt.appendText(" Autocompletar indicativos por Internet");
 root.createEl("p",{text:"Al escribir un indicativo en HamLog, se consulta el directorio habilitado. Si no hay conexión, se usa el historial y la base DXCC local.",cls:"hamlog-settings-help"});
 automatic.onchange=()=>{plugin.data.onlineLookup=automatic.checked;plugin.notifyDirectoryChanged();void plugin.persist().catch(()=>{feedback("No se pudo guardar la configuración.",false);});};
 const card=root.createDiv("hamlog-settings-card");
 const h=card.createDiv("hamlog-settings-head");h.createEl("h3",{text:"QRZ.com"});h.createSpan({text:"API XML oficial",cls:"hamlog-settings-provider"});
 card.createEl("p",{text:"Usá tu cuenta de QRZ. La cuenta gratuita permite probar la conexión, pero QRZ puede limitar los datos que devuelve.",cls:"hamlog-settings-help"});
 const field=(parent:HTMLElement,name:string,type:"text"|"password",placeholder="")=>{const l=parent.createEl("label",{cls:"hamlog-settings-field"});l.createSpan({text:name});return l.createEl("input",{type,attr:{placeholder,autocomplete:"off"}});};
 const user=field(card,"Usuario de QRZ","text","Indicativo o usuario");user.value=service.qrzUsername;
 const pass=field(card,"Contraseña","password",service.qrzConfigured?"Contraseña guardada · dejá vacío para conservar":"Tu contraseña de QRZ");
 const remember=card.createEl("label",{cls:"hamlog-settings-toggle"});const check=remember.createEl("input",{type:"checkbox"});check.disabled=!app.secretStorage;check.checked=!!app.secretStorage&&(!!app.secretStorage.getSecret(SECRET)||!service.qrzConfigured);remember.appendText(" Recordar en este dispositivo");
 card.createEl("div",{text:app.secretStorage?"Se guarda en SecretStorage de Obsidian, fuera de la bóveda.":"Esta versión de Obsidian solo permite recordar las credenciales durante la sesión.",cls:"hamlog-settings-help"});
 const status=card.createDiv({text:service.qrzConnectionStatus,cls:"hamlog-settings-status"});
 let busy=false;function feedback(message:string,ok:boolean){status.setText(message);status.toggleClass("hamlog-ok",ok);status.toggleClass("hamlog-error",!ok);}
 const actions=card.createDiv("hamlog-settings-actions");
 const connect=actions.createEl("button",{text:"Guardar y conectar",cls:"mod-cta"});
 const logout=actions.createEl("button",{text:"Desconectar QRZ"});
 const test=card.createDiv("hamlog-settings-test");
 const call=field(test,"Indicativo de prueba (opcional)","text","Ej.: tu indicativo");call.value=validCall(service.qrzUsername.toUpperCase())?service.qrzUsername.toUpperCase():"";
 const tryCall=test.createEl("button",{text:"Probar búsqueda"});const output=test.createDiv("hamlog-test-result");
 const website=card.createEl("a",{text:"Abrir QRZ en el navegador ↗",href:"https://www.qrz.com/"});website.target="_blank";website.rel="noopener noreferrer";
 function buttons(disabled:boolean){busy=disabled;for(const b of [connect,logout,tryCall,saveHam,removeHam])b.disabled=disabled;}
 function rememberCredentials(){if(app.secretStorage)app.secretStorage.setSecret(SECRET,check.checked?service.exportLocal():"");}
 async function connectQrz(){
  const username=user.value.trim();const password=pass.value;
  if(!username||(!password&&(!service.qrzConfigured||username!==service.qrzUsername))){feedback("Ingresá el usuario y la contraseña de QRZ.",false);return false;}
  if(password)service.update(username,password,"");
  feedback("Conectando con QRZ…",true);const result=await service.testQrzLogin(true);feedback(result.status,result.ok);
  if(result.ok){rememberCredentials();plugin.data.onlineLookup=true;automatic.checked=true;await plugin.persist();pass.value="";pass.placeholder="Contraseña guardada · dejá vacío para conservar";if(!call.value&&validCall(username.toUpperCase()))call.value=username.toUpperCase();plugin.notifyDirectoryChanged();}
  return result.ok;
 }
 connect.onclick=async()=>{if(busy)return;buttons(true);output.empty();try{await connectQrz();}catch{feedback("No se pudo completar la conexión o guardar la configuración.",false);}finally{buttons(false);}};
 logout.onclick=()=>{if(busy)return;service.clearQrz();rememberCredentials();user.value=pass.value="";pass.placeholder="Tu contraseña de QRZ";output.empty();feedback("QRZ desconectado.",false);plugin.notifyDirectoryChanged();};
 tryCall.onclick=async()=>{if(busy)return;const c=call.value.trim().toUpperCase();if(!validCall(c)){output.setText("Ingresá un indicativo válido.");return;}buttons(true);output.setText("Consultando QRZ…");try{if(!service.qrzConfigured||pass.value||user.value.trim()!==service.qrzUsername){if(!await connectQrz()){output.setText("No se pudo iniciar la sesión.");return;}}
 const r=await service.qrz(c);output.empty();output.createEl("p",{text:r.status});const f=r.suggestion?.fields;if(!f||!Object.keys(f).length){output.createEl("p",{text:"QRZ no entregó campos utilizables. La cuenta gratuita puede limitar esta consulta."});return;}const dl=output.createEl("dl");if(r.suggestion?.officialCall){dl.createEl("dt",{text:"Indicativo devuelto"});dl.createEl("dd",{text:r.suggestion.officialCall});}for(const k of Object.keys(labels)){const v=val(f,k);if(v){dl.createEl("dt",{text:labels[k]});dl.createEl("dd",{text:v});}}output.createEl("p",{text:"Estos son los datos reales que entregó QRZ. La prueba no crea un QSO.",cls:"hamlog-settings-help"});
 }catch{output.setText("No se pudo completar la consulta.");}finally{buttons(false);}};
 const ham=root.createDiv("hamlog-settings-card");ham.createEl("h3",{text:"HamQTH (alternativa gratuita)"});ham.createEl("p",{text:"Opcional. Necesita una cuenta gratuita y una clave API; no tiene costo de suscripción.",cls:"hamlog-settings-help"});
 const key=field(ham,"Clave API HamQTH","password",service.hamConfigured?"Clave guardada":"hqk_…");
 const hamStatus=ham.createDiv({text:service.hamConfigured?"HamQTH configurado":"HamQTH sin configurar",cls:"hamlog-settings-help"});const ha=ham.createDiv("hamlog-settings-actions");
 const saveHam=ha.createEl("button",{text:"Guardar clave"});const removeHam=ha.createEl("button",{text:"Desconectar HamQTH"});
 saveHam.onclick=()=>{if(!/^hqk_[a-f0-9]{64}$/i.test(key.value.trim())){hamStatus.setText("Ingresá una clave API válida de HamQTH.");return;}service.update("","",key.value);rememberCredentials();key.value="";key.placeholder="Clave guardada";hamStatus.setText("HamQTH configurado.");plugin.notifyDirectoryChanged();};
 removeHam.onclick=()=>{service.clearHam();rememberCredentials();key.value="";key.placeholder="hqk_…";hamStatus.setText("HamQTH desconectado.");plugin.notifyDirectoryChanged();};
 const hamLink=ham.createEl("a",{text:"Abrir HamQTH ↗",href:"https://www.hamqth.com/"});hamLink.target="_blank";hamLink.rel="noopener noreferrer";
}
export class HamLogSettings extends PluginSettingTab{
 constructor(app:App,private hamlog:HamLog){super(app,hamlog);}
 display(){renderDirectorySettings(this.containerEl,this.hamlog);}
 hide(){this.containerEl.empty();}
}
export class HamLogDirectoryModal extends Modal{
 constructor(app:App,private hamlog:HamLog){super(app);}
 onOpen(){this.titleEl.setText("Ajustes de HamLog");renderDirectorySettings(this.contentEl,this.hamlog);}
 onClose(){this.contentEl.empty();}
}
