const users = {
  admin: { password: "secret123", role: "admin" },
  sara: { password: "pass456", role: "user" },
};

const failedAttempts = {};

function login(username, password) {
  const user = users[username];
  if (!user) {
    return { status: 401, message: "Invalid credentials" };
  }

  if ((failedAttempts[username] || 0) >= 3) {
    return { status: 423, message: "Account locked" };
  }

  const input = String(password ?? "");
  if (input !== user.password) {
    failedAttempts[username] = (failedAttempts[username] || 0) + 1;
    return { status: 401, message: "Invalid credentials", token: undefined };
  }

  failedAttempts[username] = 0; // Reset failed attempts on successful login
  return {
    status: 200,
    message: "Login successful",
    role: user.role, // Assign the correct role
    token: `${username}:token`, // Secure token without password
  };
}

module.exports = { login };
