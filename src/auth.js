const users = {
  admin: "secret123",
  sara: "pass456",
};

const sessions = new Map();
let counter = 0;

// Bug 1: Fix username enumeration
function login(username, password) {
  if (!users[username] || users[username] !== password) {
    return { status: 401, message: "Invalid credentials" };
  }
  const token = `tok-${++counter}`;
  const expiresAt = Date.now() + 60 * 60 * 1000; // Bug 2: Set expiration to 1 hour
  sessions.set(token, { username, expiresAt });
  return { status: 200, message: "Login successful", token, expiresAt };
}

// Bug 4: Enforce password length
function register(username, password) {
  if (password.length < 8) {
    return { status: 400, message: "Password must be at least 8 characters long" };
  }
  if (users[username]) {
    return { status: 409, message: "Username already exists" }; // Bug 5: Prevent overwriting
  }
  users[username] = password;
  return { status: 201, message: "Registered" };
}

// Bug 3: Fix logout functionality
function logout(token) {
  sessions.delete(token); // Delete the session
  return { status: 200, message: "Logged out" };
}

function getSession(token) {
  const session = sessions.get(token);
  if (session && session.expiresAt > Date.now()) { // Check token expiration
    return { username: session.username };
  }
  return null;
}

module.exports = { login, register, logout, getSession };
