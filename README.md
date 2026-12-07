# This is a test app for PatchLoop AI.
# PatchLoop Test App

A tiny buggy login app used to test PatchLoop AI.

## The bug

`src/auth.js` throws an internal error when the password is wrong.
In a real API this becomes HTTP 500 and can leak internal details.

## Expected behavior

Wrong password should return HTTP 401 with a generic message like
"Invalid credentials", with no internal details.

## Run the test

