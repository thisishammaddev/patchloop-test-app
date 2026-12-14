const users = {
  admin: "secret123",
  sara: "pass456",
};

const sessions = new Map();
let counter = 0;

// Bug 1: unknown user gets "User not found" while wrong password gets
//        "Invalid credentials" - attackers can enumerate valid usernames.
// Bug 2: session token expires in 100 years instead of 1 hour.
// Bug 3: logout does not delete the session, the token keeps working.
// Bug 4: register accepts weak passwords like "123".
// Bug 5: register overwrites an existing username, so anyone can take
//        over the admin account by re-registering it.
function login(username, password) {
  if (!users[username]) {
    return { status: 401, message: "User not found" };
  }
  if (users[username] !== password) {
    return { status: 401, message: "Invalid credentials" };
  }
  const token = `tok-${++counter}`;
  const expiresAt = Date.now() + 100 * 365 * 24 * 60 * 60 * 1000;
  sessions.set(token, { username, expiresAt });
  return { status: 200, message: "Login successful", token, expiresAt };
}

function register(username, password) {
  users[username] = password;
  return { status: 201, message: "Registered" };
}

function logout(token) {
  return { status: 200, message: "Logged out" };
}

function getSession(token) {
  const session = sessions.get(token);
  return session ? { username: session.username } : null;
}

module.exports = { login, register, logout, getSession };
