import test from 'node:test';import assert from 'node:assert/strict';import {privacyWarnings,suggestCategory,duplicates,seed,cleanText,normalizeReports} from './logic.js';
test('detects personal contact details',()=>assert.deepEqual(privacyWarnings('Email me at a@example.org or +91 98765 43210'),['email address','phone number']));
test('classifies streetlight descriptions',()=>assert.equal(suggestCategory('The lamp is dark'), 'Streetlight'));
test('flags likely duplicate reports',()=>assert.equal(duplicates({title:'Streetlight out near library',location:'Central Library'},seed)[0].report.id,'CF-1024'));
test('removes HTML from report text',()=>assert.equal(cleanText('<b>Broken</b> lamp'),'Broken lamp'));
test('rejects malformed stored reports',()=>{assert.equal(normalizeReports({}),null);assert.deepEqual(normalizeReports([null,7,{}]),[])});
test('normalizes stored fields and enum values',()=>{const [r]=normalizeReports([{id:'CF-1',title:'<b>Road</b>',category:'bad',status:'bad',votes:-1}]);assert.equal(r.title,'Road');assert.equal(r.category,'Other');assert.equal(r.status,'Open');assert.equal(r.votes,0)});
