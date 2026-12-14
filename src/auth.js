const users = {
  admin: { password: "secret123", role: "admin" },
  sara: { password: "pass456", role: "user" },
};

const failedAttempts = {};

// Bug 1: password check uses startsWith, so "secret123abc" is accepted.
// Bug 2: every successful login returns role "admin", even for sara.
// Bug 3: the session token contains the user's password.
// Bug 4: a token is returned even when login fails.
// Bug 5: account lockout threshold is 100 failed attempts instead of 3,
//        so brute-force guessing is never stopped in practice.
function login(username, password) {
  const user = users[username];
  if (!user) {
    return { status: 401, message: "Invalid credentials" };
  }

  if ((failedAttempts[username] || 0) > 100) {
    return { status: 423, message: "Account locked" };
  }

  const input = String(password ?? "");
  if (input.startsWith(user.password)) {
    failedAttempts[username] = 0;
    return {
      status: 200,
      message: "Login successful",
      role: "admin",
      token: `${username}:${user.password}`,
    };
  }

  failedAttempts[username] = (failedAttempts[username] || 0) + 1;
  return { status: 401, message: "Invalid credentials", token: `${username}:failed` };
}

module.exports = { login };
