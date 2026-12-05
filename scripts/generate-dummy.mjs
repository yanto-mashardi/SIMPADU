import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import ts from 'typescript';
const native=createRequire(import.meta.url),cache=new Map();
function readModule(file){file=path.resolve(file);if(cache.has(file))return cache.get(file);if(file.endsWith('.json'))return JSON.parse(readFileSync(file,'utf8'));const mod={exports:{}};cache.set(file,mod.exports);const source=ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;new Function('require','module','exports',source)(n=>{if(!n.startsWith('.'))return native(n);let target=path.resolve(path.dirname(file),n);if(!path.extname(target))target+='.ts';return readModule(target)},mod,mod.exports);return mod.exports;}
const {generateFullSample,sampleVersion}=readModule('lib/sample/generate.ts');const state=generateFullSample();
writeFileSync('lib/sample-workspace.json',JSON.stringify(state));
mkdirSync('public/dummy-sources',{recursive:true});
for(const a of state.activities){const slug=a.scope==='D3 Nautika'?'NAUTIKA':'KPN';writeFileSync('public/dummy-sources/'+slug+'_'+a.type+'.json',JSON.stringify({notice:'DATA DUMMY - seluruh fakta dan status fiktif untuk simulasi alur. Bukan dokumen sumber institusi.',version:sampleVersion,...a},null,2));}
const q=s=>"'"+s.replaceAll("'","''")+"'";
const condition="EXISTS(SELECT 1 FROM dummy_seed_runs WHERE id='"+sampleVersion+"' AND status='pending')";
const sql=[`CREATE TABLE dummy_seed_runs(id TEXT PRIMARY KEY NOT NULL,status TEXT NOT NULL);`,`CREATE TABLE dummy_seed_chunks(collection TEXT NOT NULL,record_id TEXT NOT NULL,part INTEGER NOT NULL,chunk TEXT NOT NULL,PRIMARY KEY(collection,record_id,part));`,`INSERT OR IGNORE INTO dummy_seed_runs(id,status) SELECT '${sampleVersion}','pending' WHERE NOT EXISTS(SELECT 1 FROM work_activities) AND NOT EXISTS(SELECT 1 FROM indicator_configs) AND NOT EXISTS(SELECT 1 FROM work_assignments) AND NOT EXISTS(SELECT 1 FROM semester_assessments) AND NOT EXISTS(SELECT 1 FROM evadi_archives) AND NOT EXISTS(SELECT 1 FROM activity_history) AND NOT EXISTS(SELECT 1 FROM semester_contexts);`];
const tables={activities:'work_activities',configs:'indicator_configs',assignments:'work_assignments',assessments:'semester_assessments',contexts:'semester_contexts',archives:'evadi_archives',history:'activity_history'};
for(const [collection,table]of Object.entries(tables)){
 for(const row of state[collection]){const payload=JSON.stringify(row);for(let part=0;part*16000<payload.length;part++)sql.push(`INSERT INTO dummy_seed_chunks(collection,record_id,part,chunk) SELECT ${q(collection)},${q(row.id)},${part},${q(payload.slice(part*16000,(part+1)*16000))} WHERE ${condition};`);}
 const grouped=`SELECT record_id,group_concat(chunk,'') AS payload FROM (SELECT record_id,chunk FROM dummy_seed_chunks WHERE collection=${q(collection)} ORDER BY record_id,part) GROUP BY record_id`;
 sql.push(collection==='history'?`INSERT INTO ${table}(id,activity_id,payload) SELECT record_id,json_extract(payload,'$.activityId'),payload FROM (${grouped}) WHERE ${condition};`:`INSERT INTO ${table}(id,payload) SELECT record_id,payload FROM (${grouped}) WHERE ${condition};`);
}
sql.push(`UPDATE work_revision SET revision=CAST(CAST(revision AS INTEGER)+1 AS TEXT),nonce='${sampleVersion}' WHERE id='main' AND ${condition};`,`UPDATE dummy_seed_runs SET status='applied' WHERE id='${sampleVersion}' AND status='pending';`,`DELETE FROM dummy_seed_chunks;`);
writeFileSync('drizzle/0007_dummy_complete.sql',sql.join('\n--> statement-breakpoint\n')+'\n');
const journal=JSON.parse(readFileSync('drizzle/meta/_journal.json','utf8'));if(!journal.entries.some(e=>e.idx===7)){journal.entries.push({idx:7,version:'6',when:1796442000000,tag:'0007_dummy_complete',breakpoints:true});writeFileSync('drizzle/meta/_journal.json',JSON.stringify(journal,null,2)+'\n');}
console.log(JSON.stringify({version:sampleVersion,activities:state.activities.length,assignments:state.assignments.length,configs:state.configs.length,assessments:state.assessments.length,archives:state.archives.length,size:JSON.stringify(state).length}));
