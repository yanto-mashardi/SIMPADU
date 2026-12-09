import {test} from 'node:test';import assert from 'node:assert/strict';import {validate,synthesize,forms,allowed} from '../catalog.mjs';
test('all reports mapped',()=>assert.equal(new Set(forms.flatMap(f=>f.reports)).size,8));
test('invalid numeric data rejected',()=>{assert.throws(()=>validate('lab',{title:'A',quantity:1,good:2}));assert.throws(()=>validate('cpl',{title:'A',actual:101}));});
test('empty numbers are missing rather than zero',()=>assert.equal(validate('riset',{title:'A',fund:''}).fund,null));
test('role access',()=>assert.equal(allowed('Dosen',forms.find(f=>f.id==='dana')),false));
test('single record feeds multiple reports and gaps',()=>{const s=synthesize([{id:'a',form:'lab',status:'verified',values:{title:'Alat',quantity:10,good:8}}]);assert.equal(s.reports.L05.count,1);assert.equal(s.reports.L06.count,1);assert.equal(s.gaps[0].gap,-2);assert.equal(s.score,null);});
