const assert = require('node:assert/strict');
const test = require('node:test');

process.env.JWT_SECRET = 'test-secret';

const app = require('../app');

async function withServer(run) {
  const server = app.listen(0);

  await new Promise((resolve) => server.once('listening', resolve));

  try {
    const address = server.address();
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
}

test('login rejects requests without credentials', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/login`, { method: 'POST' });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      message: 'Email dan password wajib diisi.'
    });
  });
});

test('comic mutations require a bearer token', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/komik`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        title: 'Title',
        description: 'Description',
        author: 'Author'
      })
    });

    assert.equal(response.status, 401);
  });
});
