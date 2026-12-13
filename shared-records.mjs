// Shared-form records use an empty legacy indicator; existing indicator-specific records remain intact.
export function recordCodes(record,view,instrument){
 if(record.instrument!==instrument)return [];
 if(record.indicator)return [record.indicator];
 return [...new Set((view.confirmedMappings||view.duties||[]).filter(x=>x.form===record.form).map(x=>x.code))];
}
export function recordReports(record,view,instrument){
 if(record.instrument!==instrument)return [];
 const codes=recordCodes(record,view,instrument);
 return [...new Set((view.assignmentReports||[]).filter(x=>x.form===record.form&&codes.includes(x.code)).map(x=>x.report))];
}
export function assignedForm(tasks,form,instrument){return tasks.some(t=>t.form===form&&t.instrument===instrument);}
export function recordMatches(record,form,code,instrument,view){return record.form===form&&recordCodes(record,view,instrument).includes(code);}

 // Work-group progress counts unique form–indicator relations, never duplicate assignees.
export function workGroupProgress(forms,view,instrument,records,tasks=view.duties||[]){
 const active=forms.filter(f=>f.id!=='programkerja'&&(view.individualTemplate?!!f.family:!f.family));
 const valid=new Set(active.map(f=>f.id)),relations=[...new Map(tasks.filter(t=>valid.has(t.form)).map(t=>[t.form+'|'+t.code,t])).values()];
 const group=(f,c)=>view.relationGroups?.[f.id+'|'+c]||view.defaultRelationGroups?.[f.id+'|'+c]||view.primaryGroups?.[f.id]||f.primaryReport||f.reports?.[0];
 const byId=new Map(active.map(f=>[f.id,f]));
 const mapped=view.confirmedMappings||[];
 const belongs=(f,code)=>{const rows=mapped.filter(t=>t.form===f.id);return rows.length?rows.some(t=>group(f,t.code)===code):group(f)===code;};
 return Array.from({length:8},(_,i)=>{const code='L0'+(i+1),fs=active.filter(f=>belongs(f,code)),assigned=relations.filter(t=>group(byId.get(t.form),t.code)===code),rs=records.filter(r=>{const f=byId.get(r.form);if(!f||instrument&&r.instrument!==instrument)return false;const codes=recordCodes(r,view,instrument);return codes.length?codes.some(c=>group(f,c)===code):group(f)===code;}),matches=(r,t)=>r.form===t.form&&recordCodes(r,view,instrument).includes(t.code);return {code,forms:fs.length,assignedForms:new Set(assigned.map(t=>t.form)).size,assigned:assigned.length,filled:assigned.filter(t=>rs.some(r=>matches(r,t))).length,verified:assigned.filter(t=>rs.some(r=>r.status==='verified'&&matches(r,t))).length,records:rs.length};});
}
