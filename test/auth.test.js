const test = require("node:test");
const assert = require("node:assert/strict");
const { login } = require("../src/auth");

test("correct password returns 200", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  assert.equal(res.message, "Login successful");
});

test("wrong password returns 401 with a generic message", () => {
  const res = login("sara", "wrongpass");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("admin with wrong password returns 401", () => {
  const res = login("admin", "wrongpass");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("username check is case-sensitive", () => {
  const res = login("ADMIN", "secret123");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("unknown user returns 401 with a generic message", () => {
  const res = login("nobody", "whatever");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("empty username returns 401 with a generic message", () => {
  const res = login("", "whatever");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("password with trailing space returns 401", () => {
  const res = login("sara", "pass456 ");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("different users get different session tokens", () => {
  const admin = login("admin", "secret123");
  const sara = login("sara", "pass456");
  assert.equal(admin.status, 200);
  assert.equal(sara.status, 200);
  assert.notEqual(admin.token, sara.token);
});

test("successful login never returns the password", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  assert.equal(res.password, undefined);
  assert.ok(!JSON.stringify(res).includes("secret123"));
});
