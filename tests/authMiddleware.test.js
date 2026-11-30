const assert = require('node:assert/strict');
const test = require('node:test');

process.env.JWT_SECRET = 'test-secret';

const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/authMiddleware');

function createResponse() {
  return {
    statusCode: null,
    body: null,
    status(statusCode) {
      this.statusCode = statusCode;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

test('rejects requests without a bearer token', () => {
  const req = { get: () => undefined };
  const res = createResponse();

  authMiddleware(req, res, () => assert.fail('next should not be called'));

  assert.equal(res.statusCode, 401);
});

test('rejects invalid bearer tokens', () => {
  const req = { get: () => 'Bearer invalid-token' };
  const res = createResponse();

  authMiddleware(req, res, () => assert.fail('next should not be called'));

  assert.equal(res.statusCode, 401);
});

test('attaches verified token claims and continues', () => {
  const token = jwt.sign({ userId: 7 }, process.env.JWT_SECRET);
  const req = { get: () => `Bearer ${token}` };
  const res = createResponse();
  let continued = false;

  authMiddleware(req, res, () => {
    continued = true;
  });

  assert.equal(continued, true);
  assert.equal(req.user.userId, 7);
});
