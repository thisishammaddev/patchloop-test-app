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

## The 5 bugs (round 3)

All bugs are in `src/auth.js`:

1. **Prefix password accepted** — `secret123abc` logs in as admin because
   the check uses `startsWith` instead of exact matching.
2. **Everyone is admin** — sara's login returns role `admin` instead of `user`.
3. **Token contains the password** — the session token is `username:password`.
4. **Token on failed login** — a wrong password returns 401 but still
   includes a token.
5. **Lockout never triggers** — the account only locks after 100 failed
   attempts instead of 3, so password guessing is never stopped.

## Expected test result

`npm test` runs 10 tests: **5 pass, 5 fail**. Each failing test names the
bug it catches.

## Issue text for IssueToPR

Title: Login has 5 bugs: prefix password, everyone admin, password in token, token on failure, lockout at 100

Body: Fix all 5 bugs in src/auth.js so every test in test/auth.test.js
passes: the password check must be exact, so secret123abc returns 401;
sara must get role user, not admin; the session token must never contain
the password; a failed login must return no token; and the account must
lock with status 423 Account locked after 3 failed attempts, even if the
next password is correct.
