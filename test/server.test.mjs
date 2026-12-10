import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('local server starts and saves a record', {timeout:20000}, async()=>{const dir=mkdtempSync(join(tmpdir(),'simpadu-'));const port=31987;const p=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:String(port),SIMPADU_DATA:dir},stdio:['ignore','pipe','pipe']});try{await new Promise((resolve,reject)=>{p.stdout.on('data',d=>{if(String(d).includes('SIMPADU lokal'))resolve()});p.on('error',reject);p.on('exit',code=>reject(Error('server exited '+code)));});const url='http://127.0.0.1:'+port;assert.equal((await fetch(url)).status,200);const c={mode:'actual',program:'D3 Nautika',year:2026,role:'Kaprodi'};const r=await fetch(url+'/api/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...c,form:'prestasi',values:{title:'Uji',date:'2026-12-10'},evidence:'https://example.com'})});assert.equal(r.status,200,await r.text());const state=await (await fetch(url+'/api/state?'+new URLSearchParams(c))).json();assert.equal(state.records.length,1);assert.equal(state.summary.reports.L03.count,1);}finally{const closed=new Promise(resolve=>p.once('close',resolve));p.kill();await closed;rmSync(dir,{recursive:true,force:true});}});
