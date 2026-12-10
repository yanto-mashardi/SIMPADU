import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('HTTP lifecycle: year, plan, assignment, execution, save, archive, reopen', {timeout:20000}, async()=>{
const dir=mkdtempSync(join(tmpdir(),'simpadu-')),port=31987,p=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:String(port),SIMPADU_DATA:dir},stdio:['ignore','pipe','pipe']});
try{await new Promise((resolve,reject)=>{p.stdout.on('data',d=>{if(String(d).includes('SIMPADU lokal'))resolve()});p.on('error',reject);p.on('exit',code=>reject(Error('server exited '+code)));});
const url='http://127.0.0.1:'+port,d=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),c={mode:'actual',program:'D3 Nautika',year:Number(d.slice(0,4)),role:'Kajur'};
const post=async(path,data,status=200)=>{const r=await fetch(url+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...c,...data})});const v=await r.json();assert.equal(r.status,status,JSON.stringify(v));return v;};
const state=async()=>await (await fetch(url+'/api/state?'+new URLSearchParams(c))).json();
const save={form:'mutu',values:{title:'Uji',date:d},evidence:'https://example.com'};
assert.equal((await fetch(url)).status,200);
await post('/api/save',save,400);
await post('/api/year',{action:'create'});
await post('/api/year',{action:'advance'},400);
await post('/api/calendar',{action:'uppsPeriod',label:'Periode 1',opens:d,closes:d});
const plan=await post('/api/work',{action:'plan',title:'Program uji',indicator:'',start:d,due:d,target:1,unit:'dokumen'});
const id=plan.rows[0].id;
await post('/api/year',{action:'advance'});
await post('/api/year',{action:'advance'},400);
await post('/api/governance',{action:'staff',name:'Kajur uji',staffRole:'Kajur'});
const staff=(await state()).governance.staff.find(s=>s.name==='Kajur uji').id;c.staff=staff;
await post('/api/governance',{action:'assignForm',form:'programkerja',rows:[{code:'PK-'+id,reports:['PK'],staffIds:[staff]}]});

await post('/api/year',{action:'advance'});
const first=await post('/api/save',save);let v=await state();assert.equal(v.records.length,1);assert.equal(v.summary.reports.L01.count,1);const period=v.calendar.periods[0];
assert.equal(v.records[0].period_id,period.id);
for(const code of ['L01','L02','L03','L04','L05','L06','L07','L08']){const q=new URLSearchParams({...c,role:'Kaprodi',code});const rr=await fetch(url+'/api/report?'+q);assert.equal(rr.status,200);const report=await rr.json();assert.equal(report.code,code);const dr=await fetch(url+'/api/report/docx?'+q);assert.equal(dr.status,200);assert.match(dr.headers.get('content-type'),/wordprocessingml/);const bytes=Buffer.from(await dr.arrayBuffer());assert.equal(bytes.readUInt32LE(0),0x04034b50);assert.ok(bytes.includes(Buffer.from('BAB III. TINDAK LANJUT')));}

await post('/api/calendar',{action:'closeUppsPeriod',group:v.calendar.groups[0].id});
v=await state();assert.equal(v.calendar.periods[0].archived,true);assert.equal(v.records.length,0);
await post('/api/save',save,400);
await post('/api/calendar',{action:'uppsPeriod',label:'Periode 2',opens:d,closes:d});
await post('/api/save',{...save,id:first.id,version:1},409);
await post('/api/save',save);v=await state();assert.equal(v.records.length,1);assert.notEqual(v.records[0].period_id,period.id);
}finally{const closed=new Promise(resolve=>p.once('close',resolve));p.kill();await closed;rmSync(dir,{recursive:true,force:true});}});
