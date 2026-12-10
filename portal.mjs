// Public portal content is deliberately separate from internal quality records.
export function portalService(db,gov){
db.exec("CREATE TABLE IF NOT EXISTS public_portals(unit TEXT PRIMARY KEY,content TEXT NOT NULL)");
const clean=v=>String(v??'').trim().slice(0,12000);
const directory=()=>gov.list().units.map(u=>({id:u.id,name:u.name}));
function read(id){const g=gov.list(),u=g.units.find(x=>x.id===id);if(!u)throw Error('Jurusan tidak ditemukan');const row=db.prepare('SELECT content FROM public_portals WHERE unit=?').get(id);return {id:u.id,name:u.name,programs:g.programs.filter(p=>p.unit===id).map(p=>({name:p.name})),vision:'',mission:'',intro:'',documents:[],alumni:'',community:'',...(row?JSON.parse(row.content):{})};}
function save(actor,b){if(actor?.role!=='Super Admin'&&!(actor?.role==='Kajur'&&actor.unit===b.unit))throw Error('Portal dikelola Super Admin atau Kajur pada UPPS sendiri');read(b.unit);const content={vision:clean(b.vision),mission:clean(b.mission),intro:clean(b.intro),alumni:clean(b.alumni),community:clean(b.community),documents:[]};for(const d of (Array.isArray(b.documents)?b.documents:[]).slice(0,50)){const title=clean(d.title),url=clean(d.url);if(!title||!/^https?:\/\//i.test(url)||!['https:','http:'].includes(new URL(url).protocol))throw Error('Judul dan URL dokumen publik wajib valid');content.documents.push({title,url});}db.prepare('INSERT INTO public_portals VALUES(?,?) ON CONFLICT(unit) DO UPDATE SET content=excluded.content').run(b.unit,JSON.stringify(content));return read(b.unit);}
return {directory,read,save};}
