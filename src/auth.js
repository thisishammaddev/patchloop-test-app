// Simple login helper used to test PatchLoop AI.
// BUG: when the password is wrong, this throws an internal error.
// A real API would turn that throw into HTTP 500.
// Correct behavior: return HTTP 401 with a generic message.

const users = {
  admin: "secret123",
};

function login(username, password) {
  if (!username || users[username] !== password) {
    throw new Error("Invalid credentials at AuthService.verify (internal trace)");
  }
  return { status: 200, message: "Login successful" };
}

module.exports = { login };
