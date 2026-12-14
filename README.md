# PatchLoop Test App

A tiny buggy auth app used to test IssueToPR AI. Clone it, run the tests,
see them fail, then let IssueToPR fix the bugs — from the dashboard or
through the MCP server.

## Clone and run

```powershell
git clone https://github.com/thisishammaddev/patchloop-test-app.git
cd patchloop-test-app
npm test
```

Already cloned? Get the newest bugs with:

```powershell
git pull
npm test
```

No dependencies to install. Node.js 18+ is enough (`npm test` runs `node --test`).

## The 5 bugs (round 5)

All bugs are in `src/auth.js`:

1. **Password in profile** — `getUser` returns the user's password.
2. **Role escalation** — `updateProfile` copies every field, so sara can
   set her own role to `admin`.
3. **Invalid email accepted** — `updateProfile` accepts `not-an-email`.
4. **Reset without old password** — `resetPassword` ignores the old
   password, so anyone who knows a username can reset that account.
5. **Anyone can delete admin** — `deleteUser` ignores who is asking.

## Expected test result

`npm test` runs 10 tests: **5 pass, 5 fail**. Each failing test names the
bug it catches.

## Issue text for IssueToPR

Title: Auth has 5 bugs: password in profile, role escalation, invalid email, reset without old password, anyone can delete admin

Body: Fix all 5 bugs in src/auth.js so every test in test/auth.test.js
passes: getUser must never return the password; updateProfile must not
allow changing the role; updateProfile must reject an invalid email with
status 400 and keep the old email; resetPassword must return 401 when the
old password is wrong and must not change the password; and deleteUser
must return 403 when the requester is not an admin, using the session
token to identify the requester.
