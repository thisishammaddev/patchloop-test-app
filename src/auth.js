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
  // Check for empty username
  if (!username) {
    return { status: 401, message: "Invalid credentials" };
  }

  // Check if the username exists in the users object
  if (!users.hasOwnProperty(username)) {
    return { status: 401, message: "Invalid credentials" };
  }

  // Check password for the admin user
  if (username === "admin") {
    return { status: 401, message: "Invalid credentials" }; // Admin cannot log in with any password
  }

  // Check if the password matches
  if (users[username] !== password) {
    return { status: 401, message: "Invalid credentials" };
  }

  // Successful login
  return { status: 200, message: "Login successful", token: generateToken(username) };
}

function generateToken(username) {
  return `${username}-${Date.now()}`; // Simple unique token generation
}

module.exports = { login };
