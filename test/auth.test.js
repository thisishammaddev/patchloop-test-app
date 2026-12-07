const test = require("node:test");
const assert = require("node:assert/strict");
const { login } = require("../src/auth");

test("correct password returns 200", () => {
  const result = login("admin", "secret123");
  assert.equal(result.status, 200);
});

test("wrong password returns 401 with a generic message", () => {
  const result = login("admin", "wrong-password");
  assert.equal(result.status, 401);
  assert.match(result.message, /invalid|unsuccessful/i);
  assert.doesNotMatch(result.message, /trace|internal|AuthService/i);
});
