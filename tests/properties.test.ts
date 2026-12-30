import test from "node:test";
import assert from "node:assert/strict";
import {readFields,writeFields,projected} from "../src/properties";
import {Fields,parseAdi,writeAdi} from "../src/core";
import {exactKey} from "../src/importing";
const f:Fields={CALL:{value:"XX0TEST"},QSO_DATE:{value:"20170226",type:"D"},TIME_ON:{value:"0130",type:"T"},FREQ:{value:"014.15000",type:"N"},DXCC:{value:"001"},APP_UNKNOWN:{value:"00007",type:"N"},COMMENT:{value:"texto | línea\n# comentario"},QSL_SENT:{value:"Y"},APP_EMPTY:{value:"",type:"S"}};
test("propiedades individuales y roundtrip lossless ADIF, tipos, ceros y campos desconocidos",()=>{
 const m=writeFields({type:"hamlog-qso",id:"test"},f);
 assert.equal(m.call,"XX0TEST");assert.equal(m.qso_date,"2017-02-26");assert.equal(m.time_on,"01:30");assert.equal(m.freq,14.15);assert.equal(m.dxcc,1);assert.equal(m.app_unknown,"00007");
 const persisted=JSON.parse(JSON.stringify(m));
 assert.equal(exactKey(readFields(persisted)),exactKey(f));
 assert.equal(exactKey(parseAdi(writeAdi([readFields(persisted)])).records[0]),exactKey(f));
 const before=JSON.stringify(persisted);writeFields(persisted,readFields(persisted));assert.equal(JSON.stringify(persisted),before);
});
test("ediciones de propiedades nativas actualizan ADIF; borrado explícito y nuevos campos desde HamLog",()=>{
 const m=writeFields({},f);m.call="XX1NEW";m.qso_date="2018-03-04";m.time_on="07:05:01";m.freq=7.15;m.dxcc="002";delete m.qsl_sent;
 const changed=readFields(m);assert.equal(changed.CALL.value,"XX1NEW");assert.deepEqual(changed.QSO_DATE,{value:"20180304",type:"D"});assert.deepEqual(changed.TIME_ON,{value:"070501",type:"T"});assert.deepEqual(changed.FREQ,{value:"7.15",type:"N"});assert.equal(changed.DXCC.value,"002");assert.ok(!changed.QSL_SENT);assert.equal(changed.APP_UNKNOWN.value,"00007");
 changed.MODE={value:"SSB"};writeFields(m,changed);assert.equal(m.mode,"SSB");assert.ok(!("qsl_sent" in m));assert.deepEqual(readFields(m),changed);
});
test("colisiones con propiedades propias y nombres reservados no sobrescriben datos",()=>{
 const m=writeFields({call:"mi etiqueta",adif_call:"otra",type:"hamlog-qso",tags:["radio"]},{CALL:{value:"XX0TEST"},TYPE:{value:"dato"},TAGS:{value:"ADIF"},HAMLOG_SCHEMA:{value:"externo"}});
 assert.equal(m.call,"mi etiqueta");assert.equal(m.adif_call,"otra");assert.equal(m.adif_call_2,"XX0TEST");assert.equal(m.type,"hamlog-qso");assert.equal(m.adif_type,"dato");assert.deepEqual(m.tags,["radio"]);assert.equal(m.adif_tags,"ADIF");assert.equal(m.adif_hamlog_schema,"externo");assert.equal(readFields(m).CALL.value,"XX0TEST");
 const changed=readFields(m);delete changed.CALL;writeFields(m,changed);assert.equal(m.call,"mi etiqueta");assert.equal(m.adif_call,"otra");assert.ok(!("adif_call_2" in m));
});
test("datos históricos inválidos y precisión extrema no se alteran; propiedades inválidas se rechazan",()=>{
 assert.equal(projected("FREQ",{value:"123.123456789012345"}),"123.123456789012345");
 assert.equal(projected("QSO_DATE",{value:"20260230"}),"20260230");
 const m=writeFields({},f);m.call=["incorrecto"];assert.throws(()=>readFields(m));
 assert.throws(()=>writeFields({hamlog_schema:"personal"},f));
 const corrupt=writeFields({},f);(corrupt.hamlog_adif_keys as Record<string,string>).CALL="fields";assert.throws(()=>readFields(corrupt));
});
