import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {randomBytes} from 'node:crypto';
const root=join(import.meta.dirname,'..'),dir=mkdtempSync(join(tmpdir(),'simpadu-http-'));const port=Number(process.env.SIMPADU_TEST_PORT||3367),base='http://127.0.0.1:'+port,origin='https://mutu.example.org',secret=randomBytes(32).toString('hex'),admin='owner@test.invalid',head='head@test.invalid',dosen='dosen@test.invalid';let logs='';
const server=spawn(process.execPath,[join(root,'.vps-build/.next/standalone/server.js')],{cwd:join(root,'.vps-build/.next/standalone'),env:{...process.env,PORT:String(port),HOSTNAME:'127.0.0.1',NEXT_TELEMETRY_DISABLED:'1',SIMPADU_PUBLIC_ORIGIN:origin,SIMPADU_ADMIN_EMAIL:admin,SIMPADU_PROXY_SECRET:secret,SIMPADU_DB_PATH:join(dir,'data.sqlite'),SIMPADU_MIGRATIONS:join(root,'drizzle')},stdio:['ignore','pipe','pipe']});server.stdout.on('data',b=>{logs+=b});server.stderr.on('data',b=>{logs+=b});
const identity=email=>({'oai-authenticated-user-id':email,'oai-authenticated-user-email':email,'x-simpadu-proxy-key':secret});
async function req(path,email,body,more={}){const r=await fetch(base+path,{method:body?'POST':'GET',headers:{Host:'mutu.example.org','x-forwarded-proto':'https','x-forwarded-host':'mutu.example.org',...(email?identity(email):{}),...(body?{Origin:origin,'Content-Type':'application/json'}:{}),...more},...(body?{body:JSON.stringify(body)}:{})});return {status:r.status,data:await r.json()};}
try{
 let ready=false;for(let n=0;n<100;n++){if(server.exitCode!==null)throw Error('Server exited: '+logs);try{const r=await fetch(base+'/api/workspace');if(r.status===401){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,100));}assert.ok(ready,'Server did not start: '+logs);
 assert.equal((await req('/api/workspace',null,null,{'oai-authenticated-user-id':admin,'oai-authenticated-user-email':admin})).status,401);
 assert.equal((await req('/api/workspace',admin,null,{'x-simpadu-proxy-key':'wrong'})).status,401);
 async function page(path,email){const r=await fetch(base+path,{headers:email?identity(email):{},redirect:'manual'});return {status:r.status,text:await r.text(),location:r.headers.get('location')};}
 const anon=await page('/dashboard');assert.ok([303,307].includes(anon.status));assert.equal(anon.location,'/login');
 assert.ok((await page('/login')).text.includes('Masuk ke SIMPADU'));
 assert.ok((await page('/login','visitor@test.invalid')).text.includes('Menunggu penugasan'));
 assert.ok((await page('/dashboard',admin)).text.includes('Admin utama'));
 const who=await req('/api/workspace',admin);assert.equal(who.status,200);assert.equal(who.data.member.role,'Kajur');
 for(const [email,role]of [[head,'Kaprodi'],[dosen,'Dosen']])assert.equal((await req('/api/workspace',admin,{action:'member',email,name:role,role,scope:'D3 Nautika'})).status,200);
 assert.equal((await req('/api/workspace',dosen,{action:'member',email:'escape@test.invalid',name:'x',role:'Kajur',scope:'UPPS'})).status,403);
 const lecturerPage=await page('/dashboard',dosen);assert.equal(lecturerPage.status,200);assert.ok(lecturerPage.text.includes('Data institusi'));assert.ok(lecturerPage.text.includes('Tugas dan kontribusi dosen'));assert.ok(!lecturerPage.text.includes('Acuan &amp; pengaturan'));assert.ok(!lecturerPage.text.includes('Akun simulasi kegiatan'));
 assert.equal((await page('/audit',dosen)).location,'/dashboard');assert.equal((await page('/audit',head)).status,200);
 let s=(await req('/api/semester',admin)).data.state;assert.equal(s.activities.length,50);assert.equal(s.assignments.length,202);assert.equal(s.assessments.length,112);assert.equal(s.archives.length,2);assert.ok(s.activities[0].sources[0].url.startsWith(origin+'/dummy-sources/'));
 const scoped=await req('/api/semester',dosen);assert.equal(scoped.data.state.activities.length,25);assert.ok(scoped.data.state.activities.every(a=>a.scope==='D3 Nautika'));assert.equal(scoped.data.state.archives.length,1);
 const frozen=JSON.stringify(s.archives),a=s.activities.find(a=>a.type==='MHS'&&a.scope==='D3 Nautika');
 assert.equal((await req('/api/semester',admin,{action:'activity',expectedRevision:s.revision,item:{...a,fields:{...a.fields,'MHS-S2':'DATA DUMMY: koreksi fakta dari uji HTTP VPS.'}}},{Origin:'https://another.example.org'})).status,403);
 const mutation=await req('/api/semester',admin,{action:'activity',expectedRevision:s.revision,item:{...a,fields:{...a.fields,'MHS-S2':'DATA DUMMY: koreksi fakta dari uji HTTP VPS.'}}});assert.equal(mutation.status,200,JSON.stringify(mutation));
 assert.equal((await req('/api/semester',admin,{action:'activity',expectedRevision:s.revision,item:a})).status,409);
 s=(await req('/api/semester',admin)).data.state;assert.equal(s.activities.find(x=>x.id===a.id).status,'Draf');assert.equal(JSON.stringify(s.archives),frozen);assert.ok(s.history.some(h=>h.activityId===a.id&&h.version===2));
 console.log('PASS: standalone HTTP APIs, trusted gateway guard, administrator bootstrap, role/scope checks, all dummy data, public-origin writes, CSRF rejection, optimistic conflict, persistent revision and frozen archives.');
}catch(e){console.error(logs);throw e;}finally{if(server.exitCode===null){const stopped=new Promise(r=>server.once('exit',r));server.kill('SIGTERM');await stopped;}rmSync(dir,{recursive:true,force:true});}
