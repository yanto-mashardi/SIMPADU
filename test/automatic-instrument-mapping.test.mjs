import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {governance} from '../governance.mjs';
import {allForms} from '../catalog.mjs';
import {zip} from '../report-export.mjs';
import {instrumentTemplate} from '../instrument-template.mjs';
import {workbookReader,parseWorkbook} from '../xlsx-import.mjs';

function workbook(count=56){
 const sheet=(rows)=>'<worksheet><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" t="inlineStr"><is><t>'+v+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>';
 const codes=Array.from({length:count},(_,i)=>String(i+1));
 return zip({'xl/workbook.xml':'<workbook><sheets><sheet name="Indikator" r:id="rId1"/><sheet name="Komponen" r:id="rId2"/></sheets></workbook>','xl/_rels/workbook.xml.rels':'<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Target="worksheets/sheet2.xml"/></Relationships>','xl/worksheets/sheet1.xml':sheet([['kode','kriteria','indikator','jumlah_komponen'],...codes.map(c=>[c,'Uji','Indikator '+c,'1'])]),'xl/worksheets/sheet2.xml':sheet([['kode_komponen','kode_indikator','subindikator','bobot_resmi','skor_0','skor_1','skor_2','skor_3','skor_4','status_rubrik'],...codes.map(c=>[c,c,'Komponen '+c,'1','a','b','c','d','e','lengkap'])])}).toString('base64');
}
test('Excel preview, new instrument binding and reimport activate D3 mappings without overwriting saved choices',()=>{
 const db=new DatabaseSync(':memory:');try{
 const gov=governance(db,allForms,['D3','D3B','D3C']),admin={role:'Super Admin',program:'D3',year:2026},kajur={...admin,role:'Kajur'};
 const payload={lam:'LAM Teknik',name:'Diploma Tiga',version:'2025',source:'https://example.org',xlsx:workbook()};
 const preview=gov.write(admin,{...payload,action:'previewNewExcel'});assert.equal(preview.defaultMapping.length,34);assert.equal(gov.list().instruments.length,0);
 gov.write(admin,{...payload,action:'createInstrumentExcel'});const instrument=gov.list().instruments[0].id;
 gov.write(admin,{action:'bind',program:'D3',instrument});let v=gov.read(kajur);assert.ok(v.individualTemplate);assert.equal(new Set(v.confirmedMappings.map(x=>x.code)).size,56);assert.equal(v.savedMappings.length,34);assert.equal(v.duties.length,0);
 gov.write(kajur,{action:'assignForm',form:'F01.1',rows:[]});db.prepare('UPDATE prodi SET instrument=? WHERE name=?').run(instrument,'D3B');
 gov.write(admin,{action:'importExcel',instrument,xlsx:workbook()});assert.ok(gov.read({...kajur,program:'D3B'}).individualTemplate);assert.equal(gov.read(kajur).confirmedMappings.filter(x=>x.form==='F01.1').length,0);assert.equal(gov.read({...kajur,program:'D3C'}).individualTemplate,false);
 gov.write(admin,{action:'editProgram',oldName:'D3B',name:'D3B Baru',unit:'kemaritiman',instrument});assert.ok(gov.read({...kajur,program:'D3B Baru'}).individualTemplate);
 }finally{db.close();}
});
test('unrecognized or incomplete instruments do not activate D3 mappings',()=>{const db=new DatabaseSync(':memory:');try{const gov=governance(db,allForms,['D3']),c={role:'Super Admin',program:'D3',year:2026};const payload={lam:'LAM Teknik',name:'Diploma Tiga',version:'2025',source:'https://example.org',xlsx:workbook(55)};assert.equal(gov.write(c,{...payload,action:'previewNewExcel'}).defaultMapping.length,0);gov.write(c,{...payload,action:'createInstrumentExcel'});gov.write(c,{action:'bind',program:'D3',instrument:gov.list().instruments[0].id});assert.equal(gov.read(c).individualTemplate,false);}finally{db.close();}});

test('downloaded workbook contains guide, headers and all D3 mappings',()=>{const r=workbookReader(instrumentTemplate(true).toString('base64'));assert.ok(r.sheet('Panduan').rows.length>34);assert.equal(r.sheet('Indikator').rows.length,56);assert.equal(new Set(r.sheet('Pemetaan').rows.map(x=>x.kode_indikator)).size,56);assert.equal(r.sheet('Komponen').headers.length,10);assert.equal(workbookReader(instrumentTemplate(false).toString('base64')).sheet('Pemetaan').rows.length,0);});

test('existing Excel instrument initializes automatically for a new year and never overwrites Kajur decisions',()=>{const db=new DatabaseSync(':memory:');try{const gov=governance(db,allForms,['D3']),admin={role:'Super Admin',program:'D3',year:2026},c={...admin,role:'Kajur'};gov.write(admin,{action:'createInstrumentExcel',lam:'LAM Teknik',name:'Diploma Tiga',version:'2025',source:'https://example.org',xlsx:workbook()});const instrument=gov.list().instruments[0].id;db.prepare('UPDATE prodi SET instrument=? WHERE name=?').run(instrument,c.program);db.prepare('INSERT INTO staff VALUES(?,?,?,?)').run('a','kemaritiman','A','Dosen');gov.write(c,{action:'assignForm',form:'mutu',rows:[{code:'1',reports:['L01'],staffIds:['a']}]});assert.equal(gov.ensureDefaults(c),true);assert.deepEqual(gov.inputTasks({...c,role:'Dosen',staff:'a'}).map(t=>[t.form,t.code]),[['F01.1','1']]);gov.write(c,{action:'assignForm',form:'F01.1',rows:[{code:'2',reports:['L06'],staffIds:['a']}]});assert.equal(gov.ensureDefaults(c),true);assert.deepEqual(gov.inputTasks({...c,role:'Dosen',staff:'a'}).map(t=>[t.form,t.code,t.reports]),[['F01.1','2',['L06']]]);assert.ok(gov.read(c).duties.some(x=>x.form==='mutu'));assert.equal(gov.ensureDefaults({...c,year:2027}),true);assert.equal(new Set(gov.read({...c,year:2027}).confirmedMappings.map(x=>x.code)).size,56);assert.equal(gov.read({...c,year:2027}).duties.length,0);}finally{db.close();}});

test('D3 workbook assigns exactly one primary group to every form and preserves cross-report routes',()=>{const rows=workbookReader(instrumentTemplate(true).toString('base64')).sheet('Pemetaan').rows;const groups=new Map();for(const r of rows){assert.match(r.kelompok_pekerjaan_utama,/^L0[1-8]$/);if(groups.has(r.kode_formulir))assert.equal(groups.get(r.kode_formulir),r.kelompok_pekerjaan_utama);groups.set(r.kode_formulir,r.kelompok_pekerjaan_utama);}assert.equal(groups.size,34);assert.equal(new Set(groups.values()).size,8);assert.equal(groups.get('F07.1'),'L07');assert.ok(rows.some(r=>r.kode_formulir==='F07.1'&&r.laporan.includes('L04')&&r.laporan.includes('L07')));});
test('catalogue assigns every individual form to exactly one of eight primary work groups',()=>{const fs=allForms.filter(f=>f.family);const counts=Array.from({length:8},(_,i)=>fs.filter(f=>f.primaryReport==='L0'+(i+1)).length);assert.deepEqual(counts,[8,2,4,6,3,5,4,2]);assert.equal(counts.reduce((a,b)=>a+b,0),fs.length);});
