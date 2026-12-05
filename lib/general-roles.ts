import type {Person} from './semester';
/** General placeholders describe duties; these are never login accounts or access grants. */
export const generalPeople:Person[]=[
 {id:'general-kajur',email:'kajur@contoh.invalid',name:'Kajur (umum/dummy)',role:'Kajur',scope:'UPPS'},
 ...['D3 Nautika','D3 KPN'].flatMap((scope,index)=>['Kaprodi','Dosen','Kalab'].map(role=>({id:`general-${role}-${index}`,email:`${role.toLowerCase()}-${index}@contoh.invalid`,name:`${role} ${scope} (umum/dummy)`,role,scope}))),
];
generalPeople.push({id:'general-review',email:'penelaah-upps@contoh.invalid',name:'Penelaah UPPS (Kajur/dummy)',role:'Kajur',scope:'UPPS'});
export const generalPerson=(role:string,scope:string)=>generalPeople.find(p=>p.role===role&&(role==='Kajur'||p.scope===scope))!;
export const withGeneralPeople=(people:Person[])=>[...people,...generalPeople.filter(p=>!people.some(x=>x.email===p.email))];
export const personLabel=(email:string,people:Person[]=[])=>people.find(p=>p.email===email)?.name||generalPeople.find(p=>p.email===email)?.name||email;
