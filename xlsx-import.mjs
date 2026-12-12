import {inflateRawSync} from 'node:zlib';
import {posix} from 'node:path';
const fail=m=>{throw Error(m)};
function unzip(base64){
 const b=Buffer.from(base64||'','base64');if(b.length>5e6||b.length<22)fail('Ukuran Excel tidak valid');
 let e=b.length-22;while(e>=Math.max(0,b.length-65557)&&b.readUInt32LE(e)!==0x06054b50)e--;if(e<0||b.readUInt32LE(e)!==0x06054b50)fail('File bukan XLSX');
 let p=b.readUInt32LE(e+16),n=b.readUInt16LE(e+10),total=0;const out=new Map();
 for(let i=0;i<n;i++){if(p+46>b.length||b.readUInt32LE(p)!==0x02014b50)fail('ZIP rusak');const method=b.readUInt16LE(p+10),size=b.readUInt32LE(p+20),raw=b.readUInt32LE(p+24),nl=b.readUInt16LE(p+28),xl=b.readUInt16LE(p+30),cl=b.readUInt16LE(p+32),off=b.readUInt32LE(p+42),name=b.toString('utf8',p+46,p+46+nl);p+=46+nl+xl+cl;total+=raw;if(total>20e6||off+30>b.length||b.readUInt32LE(off)!==0x04034b50)fail('ZIP tidak valid atau terlalu besar');const start=off+30+b.readUInt16LE(off+26)+b.readUInt16LE(off+28);if(start+size>b.length)fail('ZIP terpotong');if(![0,8].includes(method))fail('Kompresi XLSX tidak didukung');const data=method===0?b.subarray(start,start+size):inflateRawSync(b.subarray(start,start+size),{maxOutputLength:Math.max(1,raw)});if(data.length!==raw)fail('Ukuran ZIP tidak sesuai');out.set(name,xmlTags(data.toString('utf8')));}
 return out;
}
const xmlTags=s=>s.replace(/<(\/?)(?:[A-Za-z_][\w.-]*:)([A-Za-z_][\w.-]*)(?=[\s/>])/g,'<$1$2');
const decode=s=>String(s??'').replace(/&(#x[0-9a-fA-F]+|#[0-9]+|amp|lt|gt|quot|apos);/g,(_,v)=>v[0]==='#'?String.fromCodePoint(v[1]==='x'?parseInt(v.slice(2),16):Number(v.slice(1))):({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[v]);
const attr=(s,key)=>decode(s.match(new RegExp('(?:^|\\s)'+key+'="([^"]*)"'))?.[1]??'');
const texts=s=>[...s.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(m=>decode(m[1])).join('');
export function workbookReader(base64){
 const zip=unzip(base64),wb=zip.get('xl/workbook.xml')||'',rels=zip.get('xl/_rels/workbook.xml.rels')||'',shared=[...(zip.get('xl/sharedStrings.xml')||'').matchAll(/<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/g)].map(m=>texts(m[1]));
 const targets=new Map([...rels.matchAll(/<Relationship\b([^>]*)\/?>/g)].map(m=>[attr(m[1],'Id'),attr(m[1],'Target')]));
 function sheet(name){const sh=[...wb.matchAll(/<sheet\b([^>]*)\/?>/g)].find(m=>attr(m[1],'name')===name);if(!sh)fail('Worksheet '+name+' tidak ditemukan');const target=targets.get(attr(sh[1],'r:id'));if(!target)fail('Relasi worksheet tidak valid');const xml=zip.get(target.startsWith('/')?target.slice(1):posix.normalize('xl/'+target));if(!xml)fail('Isi worksheet tidak ditemukan');const rows=[];
 for(const r of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)){const row=[];for(const m of r[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)){const col=attr(m[1],'r').match(/^[A-Z]+/)?.[0];if(!col)continue;let idx=0;for(const ch of col)idx=idx*26+ch.charCodeAt(0)-64;if(idx>200)fail('Kolom berlebihan');const typ=attr(m[1],'t'),v=decode((m[2]||'').match(/<v>([\s\S]*?)<\/v>/)?.[1]??'');row[idx-1]=typ==='inlineStr'?texts(m[2]||''):typ==='s'?shared[Number(v)]??'':v;}if(row.some(v=>v!==''&&v!=null))rows.push(row);}
 const h=rows.shift()||[];return {headers:h,rows:rows.map(r=>Object.fromEntries(h.map((k,i)=>[k,String(r[i]??'').trim()])))};}
 return {sheet};}
export function parseWorkbook(base64){const {sheet}=workbookReader(base64);
 const a=sheet('Indikator'),b=sheet('Komponen');for(const k of ['kode','kriteria','indikator','jumlah_komponen'])if(!a.headers.includes(k))fail('Kolom Indikator hilang: '+k);for(const k of ['kode_komponen','kode_indikator','subindikator','bobot_resmi','skor_0','skor_1','skor_2','skor_3','skor_4','status_rubrik'])if(!b.headers.includes(k))fail('Kolom Komponen hilang: '+k);
 const codes=new Set(),sub=new Set();if(!a.rows.length||a.rows.length>2000||!b.rows.length||b.rows.length>4000)fail('Jumlah baris tidak valid');for(const r of a.rows){if(!r.kode||!r.indikator||!r.kriteria||codes.has(r.kode))fail('Indikator kosong atau duplikat: '+r.kode);codes.add(r.kode);}
 for(const r of b.rows){const w=Number(r.bobot_resmi);if(!r.kode_komponen||sub.has(r.kode_komponen)||!codes.has(r.kode_indikator)||!r.subindikator||r.bobot_resmi===''||!Number.isFinite(w)||w<0||w>100)fail('Komponen tidak valid: '+r.kode_komponen);sub.add(r.kode_komponen);r.bobot_resmi=w;}
 const rows=a.rows.map(r=>{const components=b.rows.filter(x=>x.kode_indikator===r.kode);if(!components.length||components.length!==Number(r.jumlah_komponen))fail('Jumlah komponen berbeda: '+r.kode);return {...r,klaster:r.kriteria,bobot_resmi:Math.round(components.reduce((s,x)=>s+x.bobot_resmi,0)*100)/100,components};});
 const totalWeight=Math.round(b.rows.reduce((s,x)=>s+x.bobot_resmi,0)*100)/100;return {rows,count:rows.length,componentCount:b.rows.length,totalWeight,missingOfficial:b.rows.filter(r=>r.status_rubrik.toLowerCase()!=='lengkap'||[0,1,2,3,4].some(k=>!r['skor_'+k])).length};}
