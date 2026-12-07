// Buggy login helper for testing PatchLoop AI.
// It has 5 bugs on purpose. Do not use this code in a real app.

const users = {
  admin: "secret123",
  sara: "pass456",
};

function login(username, password) {
  // BUG 2: tells attackers the user does not exist (should be 401 generic).
  if (!users[username]) {
    return { status: 404, message: "User not found" };
  }

  // BUG 3: crashes instead of returning a clean error.
  if (!password) {
    throw new Error("Cannot read password at AuthService.verify (internal trace)");
  }

  // BUG 4: password check ignores upper/lower case, so "SECRET123" works.
  if (users[username].toLowerCase() === String(password).toLowerCase()) {
    // BUG 5: leaks the real password back in the response.
    return { status: 200, message: "Login successful", password: users[username] };
  }

  // BUG 1: wrong password throws an internal error (becomes HTTP 500).
  throw new Error("Invalid credentials at AuthService.verify (internal trace)");
}

module.exports = { login };