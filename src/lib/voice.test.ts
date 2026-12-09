// node src/lib/voice.test.ts
import assert from 'node:assert/strict';
import { cleanSpokenText, spokenToDigits } from './voice.ts';

assert.equal(spokenToDigits('98765 43210'), '9876543210');
assert.equal(spokenToDigits('nine eight seven six five four three two one zero'), '9876543210');
assert.equal(spokenToDigits('nine eight double seven six triple five one'), '98776555' + '1');
assert.equal(spokenToDigits('nau aath saat chhe paanch chaar teen do ek shunya'), '9876543210');
assert.equal(spokenToDigits('नौ आठ सात छह पांच चार तीन दो एक शून्य'), '9876543210');
assert.equal(spokenToDigits('९८७६५ ४३२१०'), '9876543210');
assert.equal(spokenToDigits('my number is +91 98765-43210'), '919876543210');
assert.equal(spokenToDigits('hello'), '');

assert.equal(cleanSpokenText('my name is riya sharma'), 'Riya Sharma');
assert.equal(cleanSpokenText('Mera naam Rahul Verma hai'), 'Rahul Verma');
assert.equal(cleanSpokenText('company name is acme tools.'), 'Acme Tools');
assert.equal(cleanSpokenText('मेरा नाम राहुल है'), 'राहुल');
assert.equal(cleanSpokenText('Green Call Technology'), 'Green Call Technology');
console.log('voice parsing tests passed');
