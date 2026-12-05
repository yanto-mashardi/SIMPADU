import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import ts from 'typescript';
const database=new DatabaseSync(':memory:');database.exec(readFileSync('drizzle/0000_brave_thunderball.sql','utf8'));
const DB={prepare(sql){let args=[];return {bind(...a){args=a;return this},async first(){return database.prepare(sql).get(...args)||null},async run(){return database.prepare(sql).run(...args)}}}};
let user=null;const env={DB,SIMPADU_ADMIN_EMAIL:'owner@example.org'};
function evaluate(path,loader){const exports={};new Function('exports','require',ts.transpileModule(readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText)(exports,loader);return exports}
const session=evaluate('lib/workspace-session.ts',n=>n==='cloudflare:workers'?{env}:n.includes('chatgpt-auth')?{getChatGPTUser:async()=>user}:{});
assert.deepEqual(await session.workspaceSession(),{user:null,member:null});
user={email:'outsider@example.org',displayName:'Visitor'};assert.equal((await session.workspaceSession()).member,null);assert.equal(database.prepare('SELECT COUNT(*) AS n FROM members').get().n,0);
user={email:' OWNER@EXAMPLE.ORG ',displayName:'Owner'};let result=await session.workspaceSession();assert.equal(Object.getPrototypeOf(result.member),Object.prototype);assert.equal(result.member.id,'workspace-owner');assert.equal(result.member.role,'Kajur');assert.equal(result.member.scope,'UPPS');
await session.workspaceSession();assert.equal(database.prepare('SELECT COUNT(*) AS n FROM members').get().n,1);
env.SIMPADU_ADMIN_EMAIL='another@example.org';user={email:'another@example.org',displayName:'Other'};assert.equal((await session.workspaceSession()).member,null);assert.equal(database.prepare("SELECT email FROM members WHERE id='workspace-owner'").get().email,'owner@example.org');
database.prepare('INSERT INTO members VALUES(?,?,?,?,?)').run('lecturer','lecturer@example.org','Dosen','Dosen','D3 KPN');user={email:'lecturer@example.org'};assert.equal((await session.workspaceSession()).member.scope,'D3 KPN');
const nav=evaluate('lib/role-navigation.ts',()=>({}));for(const role of ['Dosen','Kalab']){assert.equal(nav.canOpenPage(role,'Acuan & pengaturan'),false);assert.equal(nav.canOpenPage(role,'Audit alur indikator'),false);assert.equal(nav.canOpenPage(role,'Tugas & tupoksi'),true)}for(const role of ['Kajur','Kaprodi'])assert.equal(nav.canOpenPage(role,'Cakupan indikator'),true);
console.log('PASS: anonymous/unassigned denial, configured-owner bootstrap, normalization, idempotency, owner preservation, actual membership and role navigation.');
