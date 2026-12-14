const users = {
  admin: { password: "secret123", role: "admin", email: "admin@test.com", name: "Admin" },
  sara: { password: "pass456", role: "user", email: "sara@test.com", name: "Sara" },
};

const sessions = new Map();
let counter = 0;

// Bug 1: getUser returns the user's password in the profile.
// Bug 2: updateProfile copies every field, so sara can set her own
//        role to "admin" (mass assignment / privilege escalation).
// Bug 3: updateProfile accepts invalid emails like "not-an-email".
// Bug 4: resetPassword ignores the old password, so anyone who knows a
//        username can reset that account's password.
// Bug 5: deleteUser ignores who is asking, so any user can delete admin.
function login(username, password) {
  const user = users[username];
  if (!user || user.password !== password) {
    return { status: 401, message: "Invalid credentials" };
  }
  const token = `tok-${++counter}`;
  sessions.set(token, username);
  return { status: 200, message: "Login successful", token };
}

function getUser(username) {
  const user = users[username];
  if (!user) {
    return { status: 404, message: "User not found" };
  }
  return {
    status: 200,
    user: {
      username,
      name: user.name,
      email: user.email,
      role: user.role,
      password: user.password,
    },
  };
}

function updateProfile(username, changes) {
  const user = users[username];
  if (!user) {
    return { status: 404, message: "User not found" };
  }
  Object.assign(user, changes);
  return { status: 200, message: "Profile updated" };
}

function resetPassword(username, oldPassword, newPassword) {
  const user = users[username];
  if (!user) {
    return { status: 404, message: "User not found" };
  }
  user.password = newPassword;
  return { status: 200, message: "Password reset" };
}

function deleteUser(requesterToken, username) {
  if (!users[username]) {
    return { status: 404, message: "User not found" };
  }
  delete users[username];
  return { status: 200, message: "User deleted" };
}

module.exports = { login, getUser, updateProfile, resetPassword, deleteUser };
