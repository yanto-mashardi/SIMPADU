// Template LED internal based on the 2026 D3 Nautika LED; adaptable, not official universal rubric.
export const ledCriteria=[
['A','Kondisi Eksternal',['L01']],['B','Profil UPPS',['L01','L03','L04','L05']],['C.1','Visi, Misi, Tujuan dan Strategi',['L01']],['C.2','Tata Pamong, Tata Kelola dan Kerja Sama',['L01','L02']],['C.3','Mahasiswa',['L03']],['C.4','Sumber Daya Manusia',['L04']],['C.5','Keuangan, Sarana dan Prasarana',['L05']],['C.6','Pendidikan',['L06']],['C.7','Penelitian',['L07'],['riset']],['C.8','Pengabdian kepada Masyarakat',['L07'],['pkm']],['C.9','Luaran dan Capaian Tridharma',['L03','L06','L07','L08']]
];
export const ledSections=['Latar Belakang dan Kebijakan','Strategi, Pelaksanaan dan Capaian Kinerja','Evaluasi Capaian dan Analisis Kesenjangan','Penjaminan Mutu melalui PPEPP','Tindak Lanjut dan Peningkatan'];
export function prepareLED(reports){
 const by=new Map(reports.map(r=>[r.code,r]));
 return ledCriteria.map(([code,title,sources,forms])=>{
 const rows=sources.flatMap(s=>(by.get(s)?.evaluation||[]).filter(r=>!forms||forms.includes(r.form)||(forms.includes('riset')&&['F07.1','F07.3','F07.4'].includes(r.form))||(forms.includes('pkm')&&r.form==='F07.2')));
 return {code,title,sources,sections:code.startsWith('C.')?ledSections:[],records:[...new Map(rows.map(r=>[r.id,r])).values()],sourceNotes:sources.map(s=>({code:s,available:!!by.get(s)}))};
 });
}
