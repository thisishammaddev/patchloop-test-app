# PatchLoop Test App

A tiny buggy login app used to test IssueToPR AI. Clone it, run the tests,
see them fail, then let IssueToPR fix the bugs.

## Clone and run

```powershell
git clone https://github.com/thisishammaddev/patchloop-test-app.git
cd patchloop-test-app
npm test
```

No dependencies to install. Node.js 18+ is enough (`npm test` runs `node --test`).

## The 5 bugs

All bugs are in `src/auth.js`:

1. **Admin backdoor** — any password works for user `admin`.
2. **Username is case-insensitive** — `ADMIN` logs in as `admin`.
3. **Unknown or empty username gets a guest login** — returns 200 with a
   guest session instead of 401.
4. **Password with trailing space works** — `pass456 ` is accepted for `sara`
   because the input is trimmed before comparing.
5. **Same session token for everyone** — every successful login returns the
   hardcoded token `token-12345`.

## Expected test result

`npm test` runs 9 tests: **3 pass, 6 fail**. Each failing test names the
bug it catches.

## Issue text for IssueToPR

Title: Login has 5 bugs: admin backdoor, case-insensitive username, guest login, trimmed password, shared token

Body: Fix all 5 bugs in src/auth.js so every test in test/auth.test.js
passes: any password must not work for admin; the username check must be
case-sensitive; unknown and empty usernames must return 401 with
"Invalid credentials"; a password with a trailing space must return 401;
and each user must get a different session token on login.
