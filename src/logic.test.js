import test from 'node:test';import assert from 'node:assert/strict';import {privacyWarnings,suggestCategory,duplicates,seed,cleanText} from './logic.js';
test('detects personal contact details',()=>assert.deepEqual(privacyWarnings('Email me at a@example.org or +91 98765 43210'),['email address','phone number']));
test('classifies streetlight descriptions',()=>assert.equal(suggestCategory('The lamp is dark'), 'Streetlight'));
test('flags likely duplicate reports',()=>assert.equal(duplicates({title:'Streetlight out near library',location:'Central Library'},seed)[0].report.id,'CF-1024'));
test('removes HTML from report text',()=>assert.equal(cleanText('<b>Broken</b> lamp'),'Broken lamp'));
