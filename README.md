# PatchLoop Test App

A tiny buggy login app used to test PatchLoop AI.

## The bug

`src/auth.js` throws an internal error when the password is wrong.
In a real API this becomes HTTP 500 and can leak internal details.

## Expected behavior

Wrong password should return HTTP 401 with a generic message like
"Invalid credentials", with no internal details.

## Run the test

```powershell
npm test
```

Before the fix, the wrong-password test fails. That failure reproduces the bug.

## Issue text for PatchLoop

Title: Login returns 500 when password is incorrect

Body: In src/auth.js, login() throws an internal error when the password is wrong. Expected: return status 401 with a generic "Invalid credentials" message and no internal details. The test in test/auth.test.js shows the expected behavior.
