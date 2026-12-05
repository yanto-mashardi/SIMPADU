/** D1-compatible SQLite adapter for the standalone VPS build (Node.js 24). */
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync,readFileSync,readdirSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
export class LocalD1 {
 constructor(file,options={}){
  mkdirSync(dirname(resolve(file)),{recursive:true});this.sqlite=new DatabaseSync(file);
  this.sqlite.exec('PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=10000;');
  if(options.migrations)this.migrate(options.migrations);
 }
 migrate(directory){
  this.sqlite.exec('CREATE TABLE IF NOT EXISTS _simpadu_migrations(name TEXT PRIMARY KEY,sha256 TEXT NOT NULL,applied TEXT NOT NULL)');
  for(const name of readdirSync(directory).filter(x=>/^\d+.*\.sql$/.test(x)).sort()){
   const original=readFileSync(join(directory,name),'utf8'),digest=createHash('sha256').update(original).digest('hex');
   const origin=process.env.SIMPADU_PUBLIC_ORIGIN;const sql=origin?original.replaceAll('https://simpadu-kemaritiman-polbeng.dryoctopus32.chatgpt.site',new URL(origin).origin.replaceAll("'","''")):original;
   this.sqlite.exec('BEGIN IMMEDIATE');try{
    const old=this.sqlite.prepare('SELECT sha256 FROM _simpadu_migrations WHERE name=?').get(name);
    if(old&&old.sha256!==digest)throw Error('Migration checksum changed: '+name);
    if(!old){this.sqlite.exec(sql);this.sqlite.prepare('INSERT INTO _simpadu_migrations VALUES(?,?,?)').run(name,digest,new Date().toISOString());}
    this.sqlite.exec('COMMIT');
   }catch(e){this.sqlite.exec('ROLLBACK');throw e;}
  }
 }
 prepare(sql){return new LocalStatement(this,sql,[]);}
 batch(statements){
  this.sqlite.exec('BEGIN IMMEDIATE');try{const out=statements.map(x=>{if(x.db!==this)throw Error('Database mismatch');return x.execute();});this.sqlite.exec('COMMIT');return Promise.resolve(out);}catch(e){this.sqlite.exec('ROLLBACK');return Promise.reject(e);}
 }
 exec(sql){this.sqlite.exec(sql);return Promise.resolve({count:0,duration:0});}
 close(){this.sqlite.close();}
}
class LocalStatement {
 constructor(db,sql,args){this.db=db;this.sql=sql;this.args=args;}
 bind(...args){return new LocalStatement(this.db,this.sql,args);}
 execute(){const statement=this.db.sqlite.prepare(this.sql);if(statement.columns().length)return {success:true,results:statement.all(...this.args),meta:{changes:0}};const r=statement.run(...this.args);return {success:true,results:[],meta:{changes:Number(r.changes),last_row_id:Number(r.lastInsertRowid)}};}
 async all(){return this.execute();}
 async run(){return this.execute();}
 async first(column){const row=this.db.sqlite.prepare(this.sql).get(...this.args)||null;return column?(row?.[column]??null):row;}
 async raw(){return this.execute().results.map(row=>Object.values(row));}
}
let cached;
function database(){
 if(cached)return cached;
 const email=String(process.env.SIMPADU_ADMIN_EMAIL||'').trim().toLowerCase();
 if(!/^\S+@\S+\.\S+$/.test(email))throw Error('SIMPADU_ADMIN_EMAIL must contain the designated administrator email.');
 const db=new LocalD1(process.env.SIMPADU_DB_PATH||'/data/simpadu.sqlite',{migrations:process.env.SIMPADU_MIGRATIONS||join(process.cwd(),'drizzle')});
 const owner=db.sqlite.prepare("SELECT email FROM members WHERE id='workspace-owner'").get();
 if(!owner)db.sqlite.prepare("INSERT INTO members(id,email,name,role,scope) VALUES('workspace-owner',?,?,'Kajur','UPPS')").run(email,process.env.SIMPADU_ADMIN_NAME||'Administrator SIMPADU');
 cached=db;return db;
}
/** @type {{readonly DB:any}} */
export const env={get DB(){return database();}};
