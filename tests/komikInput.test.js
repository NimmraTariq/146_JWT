const assert = require('node:assert/strict');
const test = require('node:test');
const getKomikInput = require('../utils/komikInput');

test('trims valid comic fields', () => {
  assert.deepEqual(getKomikInput({
    title: '  Title  ',
    description: '  Description  ',
    author: '  Author  '
  }), {
    title: 'Title',
    description: 'Description',
    author: 'Author'
  });
});

test('rejects missing, empty, or non-object comic data', () => {
  assert.equal(getKomikInput(null), null);
  assert.equal(getKomikInput([]), null);
  assert.equal(getKomikInput({
    title: 'Title',
    description: '   ',
    author: 'Author'
  }), null);
});
