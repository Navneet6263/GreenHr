import assert from 'node:assert/strict';
import { numberToWords, rupeesInWords } from './numberWords.ts';

assert.equal(numberToWords(0), 'Zero');
assert.equal(numberToWords(7), 'Seven');
assert.equal(numberToWords(19), 'Nineteen');
assert.equal(numberToWords(40), 'Forty');
assert.equal(numberToWords(105), 'One Hundred Five');
assert.equal(numberToWords(1000), 'One Thousand');
assert.equal(numberToWords(45210), 'Forty Five Thousand Two Hundred Ten');
assert.equal(numberToWords(100000), 'One Lakh');
assert.equal(numberToWords(123456), 'One Lakh Twenty Three Thousand Four Hundred Fifty Six');
assert.equal(numberToWords(9999999), 'Ninety Nine Lakh Ninety Nine Thousand Nine Hundred Ninety Nine');
assert.equal(numberToWords(10000000), 'One Crore');
assert.equal(numberToWords(1234567890), 'One Hundred Twenty Three Crore Forty Five Lakh Sixty Seven Thousand Eight Hundred Ninety');
assert.equal(rupeesInWords(45210.5), 'Rupees Forty Five Thousand Two Hundred Ten and Fifty Paise Only');
assert.equal(rupeesInWords(25000), 'Rupees Twenty Five Thousand Only');
console.log('number words tests passed');
