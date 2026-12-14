# PatchLoop Test App

A tiny buggy login app used to test IssueToPR AI. Clone it, run the tests,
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

## The 5 bugs (round 4)

All bugs are in `src/auth.js`:

1. **Username enumeration** — unknown user gets `User not found` while a
   wrong password gets `Invalid credentials`, so attackers can discover
   which usernames exist.
2. **Token lives 100 years** — session `expiresAt` is a century away
   instead of 1 hour.
3. **Logout does nothing** — the session is never deleted, so the token
   keeps working after logout.
4. **Weak passwords accepted** — `register` accepts `123`.
5. **Account takeover** — `register` overwrites an existing username, so
   anyone can re-register `admin` with their own password.

## Expected test result

`npm test` runs 10 tests: **5 pass, 5 fail**. Each failing test names the
bug it catches.

## Issue text for IssueToPR

Title: Auth has 5 bugs: username enumeration, 100-year token, logout keeps session, weak passwords, register overwrites admin

Body: Fix all 5 bugs in src/auth.js so every test in test/auth.test.js
passes: unknown user and wrong password must both return 401 with the
generic message Invalid credentials; the session token must expire within
1 hour; logout must delete the session so getSession returns null after
logout; register must reject passwords shorter than 8 characters with
status 400; and register must return 409 when the username already exists
instead of overwriting the account.
