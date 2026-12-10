export const headers=['kode','klaster','indikator','sumber_data','target_internal','jenis','bobot_internal','bobot_resmi','skor_0','skor_1','skor_2','skor_3_4'];
export function parseMatrix(text){
if(typeof text!=='string'||text.length>90000)throw Error('File CSV terlalu besar atau tidak valid');
text=text.replace(/^\uFEFF/,'');let rows=[],row=[],cell='',quoted=false,ended=false;
const push=()=>{row.push(cell);cell='';ended=false;};const finish=()=>{push();if(row.some(x=>x.trim()))rows.push(row);row=[];};
for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++;}else{quoted=false;ended=true;}}else cell+=c;}else if(c==='"'&&!cell&&!ended)quoted=true;else if(c===',')push();else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;finish();}else{if(ended||c==='"')throw Error('Format CSV tidak valid');cell+=c;}}
if(quoted)throw Error('Kutip CSV belum ditutup');if(row.length||cell||ended)finish();
const h=rows.shift();if(!h||h.length!==headers.length||!headers.every((x,i)=>h[i].trim()===x))throw Error('Header CSV tidak sesuai template');
if(!rows.length||rows.length>2000)throw Error('Jumlah indikator tidak valid');const seen=new Set();
return rows.map((r,i)=>{if(r.length!==headers.length)throw Error('Jumlah kolom salah pada baris '+(i+2));const o=Object.fromEntries(headers.map((h,j)=>[h,r[j].trim()]));if(!o.kode||!o.klaster||!o.indikator||seen.has(o.kode))throw Error('Kode/klaster/indikator kosong atau duplikat pada baris '+(i+2));seen.add(o.kode);for(const key of ['bobot_internal','bobot_resmi'])if(o[key]!==''&&(!Number.isFinite(Number(o[key]))||Number(o[key])<0||Number(o[key])>100))throw Error('Bobot tidak valid pada baris '+(i+2));return o;});}
