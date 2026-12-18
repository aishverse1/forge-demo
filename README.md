# mathkit

Small arithmetic helpers (`add`, `subtract`, `multiply`, `divide`, `mean`, `percent`).
TypeScript, tests with `node:test`: `npm ci && npm test`.

This is forge's demo target repo. It has one known bug for the demo ticket:

> **divide() returns Infinity instead of throwing**
> `divide(1, 0)` returns `Infinity` (and `percent(5, 0)` too). Dividing by zero should
> throw a `RangeError` so bad input doesn't silently flow through reports.
