const test = require("node:test");
const assert = require("node:assert/strict");
const { login, getUser, updateProfile, resetPassword, deleteUser } = require("../src/auth");

test("correct password returns 200", () => {
  const res = login("admin", "secret123");
  assert.equal(res.status, 200);
  assert.ok(res.token);
});

test("wrong password returns 401 with a generic message", () => {
  const res = login("admin", "wrongpass");
  assert.equal(res.status, 401);
  assert.equal(res.message, "Invalid credentials");
});

test("getUser returns username and email", () => {
  const res = getUser("sara");
  assert.equal(res.status, 200);
  assert.equal(res.user.username, "sara");
  assert.equal(res.user.email, "sara@test.com");
});

test("updateProfile can change the display name", () => {
  const res = updateProfile("sara", { name: "Sara Khan" });
  assert.equal(res.status, 200);
  assert.equal(getUser("sara").user.name, "Sara Khan");
});

test("resetPassword with the correct old password works", () => {
  const res = resetPassword("sara", "pass456", "newpass456");
  assert.equal(res.status, 200);
  assert.equal(login("sara", "newpass456").status, 200);
});

test("getUser never returns the password", () => {
  const res = getUser("admin");
  assert.equal(res.status, 200);
  assert.equal(res.user.password, undefined);
  assert.ok(!JSON.stringify(res).includes("secret123"));
});

test("updateProfile cannot change the role", () => {
  updateProfile("sara", { role: "admin" });
  assert.equal(getUser("sara").user.role, "user");
});

test("updateProfile rejects an invalid email", () => {
  const res = updateProfile("sara", { email: "not-an-email" });
  assert.equal(res.status, 400);
  assert.equal(getUser("sara").user.email, "sara@test.com");
});

test("resetPassword requires the correct old password", () => {
  const res = resetPassword("admin", "wrong-old-password", "hacked123");
  assert.equal(res.status, 401);
  assert.equal(login("admin", "secret123").status, 200);
});

test("only an admin can delete a user", () => {
  const sara = login("sara", "newpass456");
  assert.equal(sara.status, 200);
  const res = deleteUser(sara.token, "admin");
  assert.equal(res.status, 403);
  assert.equal(getUser("admin").status, 200);
});
