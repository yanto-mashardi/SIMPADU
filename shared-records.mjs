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
