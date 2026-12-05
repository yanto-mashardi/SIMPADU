export const coordinatorPages=['Cakupan indikator','Audit alur indikator','Acuan & pengaturan'];
export function canOpenPage(role:string,page:string){return !coordinatorPages.includes(page)||['Kajur','Kaprodi'].includes(role);}
export const roleFocus:Record<string,{title:string;description:string}>={
 Kajur:{title:'Kendali mutu UPPS',description:'Pantau kedua program studi, telaah kesiapan evadi, dan tetapkan akun serta penugasan.'},
 Kaprodi:{title:'Capaian dan evaluasi program studi',description:'Tinjau ketercakupan indikator, antrean validasi, analisis penyebab, dan tindak lanjut.'},
 Kalab:{title:'Kesiapan laboratorium',description:'Lengkapi data fasilitas, pemeliharaan, keselamatan, dan bagian kegiatan yang ditugaskan.'},
 Dosen:{title:'Tugas dan kontribusi dosen',description:'Isi bagian yang ditugaskan, sertakan sumber asli, dan tindak lanjuti revisi.'}
};
