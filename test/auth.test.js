const test = require("node:test");
const assert = require("node:assert/strict");
const { login, register, logout, getSession } = require("../src/auth");

test("correct password returns 200", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  assert.equal(res.message, "Login successful");
  assert.ok(res.token);
});

test("wrong password returns 401 with a generic message", () => {
  const res = login("admin", "wrongpass");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("register a new user then login works", () => {
  const reg = register("newuser", "strongpass1");
  assert.equal(reg.status, 201);
  const res = login("newuser", "strongpass1");
  assert.equal(res.status, 200);
});

test("getSession returns the username for a valid token", () => {
  const res = login("sara", "pass456");
  assert.equal(res.status, 200);
  assert.deepEqual(getSession(res.token), { username: "sara" });
});

test("logout returns 200", () => {
  const res = login("sara", "pass456");
  const out = logout(res.token);
  assert.equal(out.status, 200);
});

test("unknown user gets the same generic message as wrong password", () => {
  const res = login("nobody", "whatever");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("session token expires within 1 hour", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  const lifetime = res.expiresAt - Date.now();
  assert.ok(lifetime > 0);
  assert.ok(lifetime <= 60 * 60 * 1000 + 5000);
});

test("logout invalidates the session token", () => {
  const res = login("sara", "pass456");
  assert.equal(res.status, 200);
  logout(res.token);
  assert.equal(getSession(res.token), null);
});

test("register rejects weak passwords shorter than 8 characters", () => {
  const reg = register("weakuser", "123");
  assert.equal(reg.status, 400);
});

test("register cannot overwrite an existing username", () => {
  const reg = register("admin", "hackedpass");
  assert.equal(reg.status, 409);
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
});
