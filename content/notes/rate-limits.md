# Two requests, one token

Imagine a client with one token left. Two requests arrive at different instances of the same service. Both read the balance, see one token and agree to serve the request. The final balance might still be zero. The bug is in the two successful responses.

## Keep the decision together

My rate limiter delegates the decision to Redis. One Lua script updates the available tokens, checks the request and records the result. Other requests for the same key cannot slip between those steps.

The refill calculation has a ceiling. If the client can store ten tokens and earns five per second, an hour of inactivity still buys a burst of ten.

## Test a bound

For a bucket that starts full, I can estimate an upper bound on the number of requests that should succeed.

```
maximum = burst capacity + refill rate × elapsed time
```

With that ten-token bucket, at most 25 requests should succeed in the first three seconds. A test that only checks average latency could miss a broken limiter entirely.

## Add a second client

I send repeated requests to a busy key while other clients make requests with their own keys. This makes it possible to check two things at once. The busy client should run out of tokens, and it should leave the others’ balances alone.
