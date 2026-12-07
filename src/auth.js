const users = {
  admin: "secret123",
  sara: "pass456",
};

function login(username, password) {
  // Check for unknown user
  if (!users[username]) {
    return { status: 401, message: "Invalid credentials" }; // Changed to 401
  }

  // Check for empty password
  if (password === undefined || password === "") {
    return { status: 401, message: "Invalid credentials" }; // Changed to 401
  }

  // Check for case-sensitive password
  if (users[username] === password) {
    return { status: 200, message: "Login successful" }; // Removed password from response
  }

  // Wrong password
  return { status: 401, message: "Invalid credentials" }; // Changed to 401
}

module.exports = { login };
