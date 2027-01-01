# Backend Learning Log

> Node.js + Express roadmap · React Native → Full-Stack Mobile App Developer
> Started: 6th October, 2026 · Target: 26 weeks · 1.5–2 h/day, 5–6 days/week

---

## How to use this log

- **Every study day:** copy the *Daily entry* template below, fill it in during the last 5–10 minutes.
- **Day 1 (start of each session):** answer *Recall* **before** looking at yesterday's entry, then check.
- **End of each week:** fill in a *Weekly review*.
- **At each checkpoint (Weeks 3, 6, 9, 12, 18, 26):** fill in a *Checkpoint* entry.
- Newest entries go at the **top** of the Log section.
- Keep entries short. Three honest lines beat a page of copied notes.

---

## Progress tracker

| Stage | Weeks | Status | Project | Repo / link |
| --- | --- | --- | --- | --- |
| 0 · JS + HTTP refresher | 1 | Done | Promise playground | exercises/week-01 |
| 1 · Node.js fundamentals | 2–3 | Done (1a README unfilled · 1b RN client deferred) | 1a Asset Audit CLI · 1b App Config Server | projects/01-asset-audit-cli · projects/02-app-config-server |
| 2 · Express fundamentals | 4–5 | In progress (Week 4 Day 4 done) | 2a Notes API · 2b Recipes API + RN client | exercises/week-04 |
| 3 · TypeScript, validation, errors | 6 | Not started | 2b in TypeScript + Zod | |
| 4 · PostgreSQL + Prisma | 7–9 | Not started | 3 Spendly CRUD API (first deploy) | |
| 5 · Auth & security | 10–12 | Not started | 4 Spendly auth | |
| 6 · React Native integration | 13–14 | Not started | Spendly app: receipts, realtime, push | |
| 7 · Testing | 15–16 | Not started | Spendly test suite | |
| 8 · Architecture & production | 17–18 | Not started | 5 Production-style Spendly | |
| 9 · Deployment & DevOps | 19–20 | Not started | Spendly in production | |
| 10 · Capstone | 21–25 | Not started | 6 SwapSpot | |
| Buffer + interview prep | 26 | Not started | Portfolio polish | |

Status values: `Not started` · `In progress` · `Done` · `Revisit`

---

## Revision checkpoints

| Week | Checkpoint | Passed? | Date | Notes |
| --- | --- | --- | --- | --- |
| 3 | Explain V8 vs libuv, microtasks vs macrotasks, CommonJS vs ESM, why `readFileSync` in a handler is bad — without notes | Partial | 2026-10-16 | Solid: Q1, Q7, Q8 · Partial: Q2, Q4, Q9 · Revisit: Q3 (blocking), Q5 (fs/promises vs Sync), Q6 (shared module state), Q10 (fetch + res.ok) |
| 6 | Rebuild a CRUD API from a blank folder in < 90 min, no tutorial | ☐ | | |
| 9 | Design a food-delivery schema on paper + SQL for "top 5 dishes this month" | ☐ | | |
| 12 | Whiteboard login → refresh → reuse detection; explain sessions vs JWT in 2 min | ☐ | | |
| 18 | Explain where "free users can have max 3 budgets" belongs, and why | ☐ | | |
| 26 | Complete the job-ready checklist | ☐ | | |

---

## Concepts I can now explain without notes

Add a concept only when you can explain it out loud in under 2 minutes.

- [ ] Event loop (microtasks vs macrotasks)
- [ ] Why blocking the event loop affects every user
- [x] Params vs query vs body
- [ ] Middleware order and `next()`
- [ ] 401 vs 403, 400 vs 422
- [ ] Offset vs cursor pagination
- [ ] Transactions and ACID
- [ ] When to add an index
- [ ] N+1 queries
- [ ] Hashing vs encryption
- [ ] Sessions vs JWT
- [ ] Access vs refresh tokens + rotation
- [ ] Why CORS/CSRF matter less for native apps
- [ ] Controller vs service vs repository
- [ ] WebSocket vs push notification
- [ ] Unit vs integration vs API tests
- [ ] Docker image vs container
- [ ] Logging vs monitoring vs error tracking

---

## Errors & fixes (my personal debugging cookbook)

| Date | Error / symptom | Cause | Fix | Lesson |
| --- | --- | --- | --- | --- |
| 2026-10-08 | Promise stays pending forever | Never called `resolve()` | Call `resolve(value)` when the work finishes | resolve/reject are functions I call, not conditions |
| 2026-10-12 | `process.env.API_KEY` is undefined | Ran `node env.js` without loading `.env` | `node --env-file=.env env.js` or an npm script | Node doesn't read `.env` by itself |
| 2026-10-13 | `SyntaxError: Unexpected end of JSON input` | `JSON.parse` on an empty file | Handle empty/missing file, fall back to `[]` | Always guard `JSON.parse` on file input |
| 2026-10-13 | `path.resolve` undefined | Wrong import of `node:path` | `import path from "node:path"` | Check default vs named imports |
| 2026-10-15 | `ERR_HTTP_HEADERS_SENT` | Sent a response, then code kept running and sent another | `return res...` | Every response that isn't last needs `return` |
| 2026-10-16 | `?code=SAVE10` total wrong (bug hunt) | Loop started at `i = 1`, missing `await`, env value is a string (`"30"` concatenated) | `i = 0`, `await getDiscount()`, `Number(...)` | Env vars are always strings; an un-awaited async call is a Promise |
| 2026-10-16 | `TypeError: res.json is not a function` | Handler written as `(res, req)` | `(req, res)`: order is by position, not name | Express passes args by position |
| 2026-10-16 | HTML error page with stack trace | No custom error handler | `app.use((err, req, res, next) => ...)` at the end | Always add a JSON error handler |
| 2026-10-19 | maxPrice filter "not working" | Old server running without `--watch` | Restart / use `npm run products` | Check the server restarted before debugging |
| 2026-10-19 | `Cannot destructure property 'name' of 'req.body'` | No `express.json()` / no Content-Type header | `app.use(express.json())` + `req.body ?? {}` | The body is undefined until something parses it |
| 2026-12-31 | `does not provide an export named 'healthRouter'` | `import { x }` for an `export default` | `import healthRouter from ...` | Default → no braces; named → braces |
| 2026-12-31 | Route found at `/health/health` | Router path repeated the mount prefix | `router.get("/")` | Router paths are relative to `app.use(prefix)` |
| 2026-12-31 | `?sort=price` returned 400 | Two separate `if`s instead of `if / else if` | One chain | Read conditions aloud |
| 2026-12-31 | Plain `/products` came back reordered | `products.sort()` mutates the real array | Sort the copy `result` | `.sort()` mutates |
| 2026-12-31 | Price `-5` accepted, `0` rejected by accident | `!Number.isFinite(price \|\| price <= 0)`: bracket in the wrong place | `!Number.isFinite(price) \|\| price <= 0` | Test 0 AND negatives; a pass can be accidental |
| 2026-12-31 | `zsh: no matches found` with curl | `?` is a zsh wildcard | Quote the URL | Quote URLs containing `?` or `&` |
| 2027-01-01 | POST without key → 500 `res is not a function` | `res(401)` instead of `res.status(401)` | `res.status(401).json(...)` | `res` is an object; call its methods |
| 2027-01-01 | 🔒 POST without key saved a product when `.env` wasn't loaded | `undefined != undefined` is false, so the check passed | Reject if `API_KEY` or the header is missing, use `!==` | Security checks must fail closed |
| 2027-01-01 | No log lines for any request | `app.use(logger)` placed after the routes | Put logger at the top | Middleware runs top to bottom; a response ends the trip |
| 2027-01-01 | Log showed `undefined` status and `NaN` ms | `req.statusCode` and `Date.now - start` | `res.statusCode` and `Date.now()` | Status belongs to `res`; call functions with `()` |
| 2027-01-01 | Request hangs, curl times out with 0 bytes | Middleware without `next()` or a response | Call `next()` | Every middleware must call `next()` OR send a response |
| 2027-01-01 | Always 401 even with a "key" | Sent `X-Request-Id` instead of `x-api-key` | Use the right header name | Request headers (client sends) ≠ response headers (server sends) |

---

## Questions backlog

Open questions to resolve later. Move to *Resolved* with the answer.

**Open**

- [ ] Checkpoint 1 revisit: re-run `blocking.js`, `shared.js`, `http-fetch.js` and re-answer Q3, Q5, Q6, Q10
- [ ] Week 3 Day 5 Part B: connect my bare React Native app (real phone) to the App Config Server (before Week 5)
- [ ] Fill the 8 ✍️ sections in `projects/01-asset-audit-cli/README.md`

**Resolved**

- Q: Why does `node --env-file=.env env.js` work but `node env.js` doesn't? — A: Node never reads `.env` automatically; `--env-file` loads it.
- Q: `process.exitCode(1)` or `process.exitCode = 1`? — A: `process.exitCode = 1`. It's a property, not a function.
- Q: Why check `req.query.maxPrice !== undefined` before converting? — A: `Number(undefined)` is `NaN` and `Number("")` is `0`, so a missing param must be handled separately from an invalid one.
- Q: When should I use `?.`? — A: Only when the value can really be missing (e.g. `req.body ?? {}`). Elsewhere it hides bugs.
- Q: What is `.DS_Store`? — A: A hidden macOS Finder file. Ignore it in `.gitignore`.
- Q: `console.log` vs `console.error`? — A: stdout vs stderr. Errors go to stderr so hosting tools can flag them.
- Q: Should auth or validation run first? — A: Auth first. Otherwise strangers learn the validation rules, and the server does work for people who aren't allowed in.
- Q: Why does `ps` show my server without `--watch`? — A: `--watch` starts an inner process that runs the code; only the outer one shows the flag.

---

## Templates (copy, don't edit here)

### Daily entry

```markdown
### YYYY-MM-DD · Week N · Day N · Stage N — <topic>

**Time:** __ min (recall __ · learn __ · build __ · log __)

**Recall (before checking yesterday's notes):**
-

**Learned today:**
-

**Built / committed:**
- <what> — <commit link or hash>

**Confused me:**
-

**One question:**
-

**React Native connection:** (how does this relate to something I already know?)
-
```

### Weekly review

```markdown
## Week N review · YYYY-MM-DD → YYYY-MM-DD · Stage N

**Hours this week:** __ / target 9–11

**Deliverable:** <project / feature> — Done / Partial / Not done

**Three things I can now do:**
1.
2.
3.

**Rebuild-from-scratch drill (Day 5):** what I rebuilt, how long it took, where I got stuck:
-

**Still fuzzy (revisit next week):**
-

**Mistakes I made (and won't repeat):**
-

**Next week's focus:**
-
```

### Checkpoint

```markdown
## Checkpoint N · Week N · YYYY-MM-DD

**Task:**

**Result:** Passed / Not yet

**What I explained or built (summary):**
-

**Gaps found:**
-

**Plan if not passed:** (e.g. repeat Weeks X–Y with a different domain)
-
```

### Project retro (end of each project)

```markdown
## Project retro · <Project name> · YYYY-MM-DD

**Repo:** <link> · **Live URL:** <link or n/a>

**What it does (2 lines):**

**Skills practised:**
-

**Hardest part and how I solved it:**
-

**What I'd do differently:**
-

**Decisions & tradeoffs (interview material):**
- Decision: — Why: — Alternative considered:
```

---

## Log

<!-- Newest entry first. Paste a Daily entry template below and fill it in. -->

### 2027-01-01 · Week 4 · Day 4 · Stage 2 — Middleware

**Time:** __ min

**Learned today:**
- A middleware is `(req, res, next)`. It must either call `next()` or send a response
- Order matters: Express runs `app.use` top to bottom and stops at the first response
- 3 places to plug one in: app-level (`app.use`), router-level (`router.use`), route-level (`router.post("/", a, b, handler)`)
- A middleware can add things to `req` (`req.id`, `req.product`) for later ones to use
- The logger uses `res.on("finish")` because the status code isn't known until the response is sent
- Security checks must fail closed; auth before validation

**Built / committed:**
- router/middleware: requestId.js, logger.js, requireApiKey.js, validateProduct.js — "Week 4 Day 4: middleware" (e62b66a)

**Experiments (break it on purpose):**
1. Removed `next()` from requestId → curl timed out with 0 bytes, no log line. Why? →
2. Logger below the 404 → responses normal but no log lines. Why? →
3. `validateProduct` before `requireApiKey` → 400 instead of 401 without a key. Which order is better and why? →

**Confused me:**
- Always getting 401: I sent `X-Request-Id` (a response header) instead of `x-api-key`

**React Native connection:**
- Like an axios interceptor that runs before every request; a middleware that forgets `next()` = a spinner that never stops

**Log questions:**
1. What are the two things a middleware must do, one or the other? →
2. Why does the logger use `res.on("finish")`? →
3. Why should `requireApiKey` run before `validateProduct`? →

### 2026-12-31 · Week 4 · Day 3 · Stage 2 — express.Router

**Time:** __ min

**Learned today:**
- `app` is the reception, a Router is a department: `app.use("/products", router)` plugs it in at an address
- Router paths are relative (`"/"`, `"/:id"`). The prefix comes from `app.use`
- `export default x` → `import x` (no braces); `export const x` → `import { x }`
- Keep data in its own file and expose functions (`addProduct`), because an imported `let` can't be reassigned
- `.sort()` mutates the original array, so sort a copy

**Built / committed:**
- exercises/week-04/router: server.js, routes/products.js, routes/health.js, data/products.js — "Week 4 Day 3: express.Router"

**Confused me:**
- Why `?sort=price` gave a 400 (two `if`s instead of one `if / else if` chain)
- Why `-5` passed but `0` failed (a bracket in the wrong place)

**My mistake patterns to watch:**
- Half-finished changes (fixing one line but not the others) → Cmd+F for the old word
- Losing code when moving it → copy the working block, then edit
- Testing only the happy path → 1 good + 2 bad inputs per check
- Unneeded `?.` and leftover debug logs

**React Native connection:**
- Like splitting screens into separate files with one navigator in `App.tsx`

**Log questions:**
1. Why doesn't the router say `/products` in its own paths? →
2. Why does `data/products.js` export `addProduct()` instead of `nextId`? →
3. To add `/orders`, which files would I create, and what one line goes in `server.js`? →

### 2026-12-30 · Week 4 · Day 2 · Stage 2 — params, query, body

**Learned today:**
- params = which item (`/products/3`), query = filter/sort (`?category=drinks`), body = data to create (JSON)
- params and query are always strings, so convert and validate them; repeated query keys become arrays
- `express.json()` parses the body, rejects invalid JSON with 400 and enforces a size limit (100 KB default)
- After creating something, return the saved record with its id and status 201
- Only save fields I validated myself (never the whole `req.body`)

**Built / committed:**
- exercises/week-04/products.js — GET with filters + sort, GET /:id, POST with validation

**Log questions:**
1. Params vs query vs body: when do I use each? →
2. Why convert `req.params.id` before comparing? →
3. Three jobs `express.json()` does that I did by hand in `readJsonBody`? →

### 2026-10-16 · Week 4 · Day 1 · Stage 2 — First Express server

**Learned today:**
- `app.get/post`, `res.json`, `res.status`
- First matching route wins, so put `/users/me` before `/users/:id`
- A JSON 404 with `app.use` at the end; a 4-argument error handler `(err, req, res, next)`
- Express 5 catches errors in async routes (500 instead of a crash)

**Built / committed:**
- exercises/week-04/server.js

### 2026-10-12 → 2026-10-16 · Weeks 2–3 · Stage 1 — Node.js fundamentals (catch-up summary)

**Learned:**
- `process` (argv, env, exitCode), env vars are always strings, `--env-file`, npm scripts
- ESM imports need the `.js` extension; modules are cached, so module-level state is shared by everyone
- fs/promises vs Sync, `path.join/resolve`, `import.meta.dirname`
- EventEmitter, Buffers vs strings, streams + `pipeline` (152 MB → 6 MB memory)
- The raw `http` module, reading a JSON body by hand with a size limit
- Debugging with breakpoints in VS Code

**Built / committed:**
- Project 1a: Asset Audit CLI · Project 1b: App Config Server (GET /app-config, POST /feedback)
- Week 3 Day 6: bug hunt + Checkpoint 1

### 2026-10-08 → 2026-10-12 · Week 1 · Stage 0 — JS + HTTP refresher (catch-up summary)

**Learned:**
- Microtasks run before macrotasks; blocking code freezes every request
- `fetch` doesn't throw on 404, so check `res.ok`
- Timeouts with `AbortSignal.timeout`, retries, `Promise.allSettled` summaries

**Built / committed:**
- exercises/week-01: event-loop puzzles, http-fetch.js, playground.js

### 2026-10-08 · Week 1 · Day 1 · Stage 0 — Promises & async/await

**Time:** 120 min (recall 0 · learn 35 · build 70 · log 15)

**Recall (before checking yesterday's notes):**
- First day — nothing to recall yet.

**Learned today:**
- resolve/reject are functions I CALL when the work is done/failed — not conditions to check with `if`
- A function doing slow work must RETURN the Promise, otherwise nobody can await it
- Sequential awaits add up (3s); Promise.all takes only as long as the slowest call (1.5s)
- Promise.all = all or nothing; allSettled = report every result, never throws

**Built / committed:**
- exercises/week-01: sleep.js, timings.js, errors.js

**Confused me:**
- Why my Promises stayed pending — I never called resolve()

**One question:**
- 

**React Native connection:**
- My useEffect with 3 awaits in a row is sequential — could use Promise.all to load the screen faster

**Check questions:**
1. Why did Part 1 lose the user result? →
2. Home screen API: all or allSettled? →
3. Which crash-output line points to my code? →
