const users = {
  admin: "secret123",
  sara: "pass456",
};

// Bug 1: admin backdoor - any password works for "admin".
// Bug 2: username lookup is case-insensitive, so "ADMIN" logs in as "admin".
// Bug 3: unknown or empty username gets a guest success instead of 401.
// Bug 4: password comparison trims the input, so "pass456 " works.
// Bug 5: every user gets the same hardcoded session token.
function login(username, password) {
  if (username === "admin") {
    return { status: 200, message: "Login successful", token: "token-12345" };
  }

  const key = Object.keys(users).find(
    (u) => u.toLowerCase() === String(username).toLowerCase()
  );
  if (!key) {
    return { status: 200, message: "Login successful", user: "guest", token: "token-12345" };
  }

  if (users[key] !== String(password).trim()) {
    return { status: 401, message: "Invalid credentials" };
  }

  return { status: 200, message: "Login successful", token: "token-12345" };
}

module.exports = { login };
