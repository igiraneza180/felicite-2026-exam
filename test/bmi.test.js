const test = require('node:test');
const assert = require('node:assert/strict');
const calculateBMI = require('../bmi');

test('Calculate BMI using metres', () => {
    assert.equal(calculateBMI(70, 1.75), '22.86');
});

test('Calculate BMI using centimetres', () => {
    assert.equal(calculateBMI(70, 175), '22.86');
});

test('Calculate BMI using feet', () => {
    assert.equal(calculateBMI(70, 5.74), '22.87');
});

test('Reject zero weight', () => {
    assert.throws(() => calculateBMI(0, 1.75));
});

test('Reject zero height', () => {
    assert.throws(() => calculateBMI(70, 0));
});
