import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {LocalD1} from './runtime.mjs';
const dir=mkdtempSync(join(tmpdir(),'simpadu-vps-')),file=join(dir,'test.sqlite');
try{
 const db=new LocalD1(file,{migrations:join(import.meta.dirname,'../drizzle')});
 assert.equal((await db.prepare('SELECT COUNT(*) AS n FROM work_activities').first()).n,50);
 assert.equal((await db.prepare('SELECT COUNT(*) AS n FROM work_assignments').first()).n,202);
 assert.equal((await db.prepare('SELECT COUNT(*) AS n FROM semester_assessments').first()).n,112);
 assert.equal((await db.prepare('SELECT COUNT(*) AS n FROM evadi_archives').first()).n,2);
 assert.equal((await db.prepare('SELECT COUNT(*) AS n FROM members').first()).n,0);
 db.migrate(join(import.meta.dirname,'../drizzle'));assert.equal((await db.prepare('SELECT COUNT(*) AS n FROM work_activities').first()).n,50);
 await db.exec('CREATE TABLE adapter_test(id TEXT PRIMARY KEY,value INTEGER)');
 const batch=await db.batch([db.prepare('INSERT INTO adapter_test VALUES(?,?)').bind('one',1),db.prepare('SELECT * FROM adapter_test')]);assert.equal(batch[0].meta.changes,1);assert.equal(batch[1].results[0].value,1);
 await assert.rejects(db.batch([db.prepare('INSERT INTO adapter_test VALUES(?,?)').bind('two',2),db.prepare('INSERT INTO missing_table VALUES(1)')]));assert.equal(await db.prepare('SELECT * FROM adapter_test WHERE id=?').bind('two').first(),null);
 await assert.rejects(db.prepare("UPDATE evadi_archives SET payload='{}'").run(),/Arsip/);
 db.close();const reopened=new LocalD1(file,{migrations:join(import.meta.dirname,'../drizzle')});assert.equal((await reopened.prepare('SELECT value FROM adapter_test WHERE id=?').bind('one').first()).value,1);reopened.close();
 const prepareSource=readFileSync(join(import.meta.dirname,'prepare.mjs'),'utf8');assert.ok(prepareSource.includes('timingSafeEqual'));assert.ok(prepareSource.includes('x-simpadu-proxy-key'));
 console.log('PASS: VPS SQLite migrations, dummy contents, transactional reads/writes, rollback, persistence, immutable archives and gateway-key guard preparation.');
}finally{rmSync(dir,{recursive:true,force:true});}
