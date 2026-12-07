# PatchLoop Test App

A tiny buggy login app used to test PatchLoop AI.

## Running Tests
Run `npm test` to check the login code.

## The bug

`src/auth.js` throws an internal error when the password is wrong.
In a real API this becomes HTTP 500 and can leak internal details.

## Expected behavior

Wrong password should return HTTP 401 with a generic message like
"Invalid credentials", with no internal details.

## Run the test

