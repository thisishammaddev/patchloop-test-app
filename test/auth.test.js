const test = require("node:test");
const assert = require("node:assert/strict");
const { login } = require("../src/auth");

test("correct password returns 200", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  assert.equal(res.message, "Login successful");
});

test("wrong password returns 401 with a generic message", () => {
  const res = login("admin", "wrongpass");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("unknown user returns 401 with a generic message", () => {
  const res = login("nobody", "whatever");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("empty password returns 401 with a generic message", () => {
  const res = login("admin", "");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("password check is case-sensitive", () => {
  const res = login("admin", "SECRET123");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("successful login never returns the password", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  assert.equal(res.password, undefined);
  assert.ok(!JSON.stringify(res).includes("secret123"));
});