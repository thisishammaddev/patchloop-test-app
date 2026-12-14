const test = require("node:test");
const assert = require("node:assert/strict");
const { login } = require("../src/auth");

test("correct password returns 200", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  assert.equal(res.message, "Login successful");
});

test("sara correct password returns 200", () => {
  const res = login("sara", "pass456");
  assert.equal(res.status, 200);
});

test("unknown user returns 401 with a generic message", () => {
  const res = login("nobody", "whatever");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("wrong password returns 401 with a generic message", () => {
  const res = login("admin", "wrongpass");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("empty password returns 401", () => {
  const res = login("admin", "");
  assert.equal(res.status, 401);
});

test("password with extra characters at the end returns 401", () => {
  const res = login("admin", "secret123abc");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("sara gets role user, not admin", () => {
  const res = login("sara", "pass456");
  assert.equal(res.status, 200);
  assert.equal(res.role, "user");
});

test("session token never contains the password", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  assert.ok(res.token);
  assert.ok(!res.token.includes("secret123"));
});

test("failed login returns no token", () => {
  const res = login("admin", "wrongpass");
  assert.equal(res.status, 401);
  assert.equal(res.token, undefined);
});

test("account locks after 3 failed attempts", () => {
  login("sara", "bad1");
  login("sara", "bad2");
  login("sara", "bad3");
  const res = login("sara", "pass456");
  assert.equal(res.status, 423);
  assert.equal(res.message, "Account locked");
});
