# Legacy Warranty Portal

Buyers of homes renovated by GGRE Team Investments can see their remaining
coverage, submit claims, and follow them. The team manages properties and claims
in an admin page.

## Before it can go live

> **Known blocker: `--no-engine`.** `package.json` runs
> `prisma generate --no-engine` in `build` and `postinstall`. With the installed
> Prisma 6.19.3, a client generated that way refuses the Neon adapter used in
> `src/lib/prisma.ts` ("Prisma Client was configured to use the `adapter` option
> but `prisma generate` was run with `--no-engine`"). **Every database call then
> fails, including the estimate form, even with `DATABASE_URL` set.** Remove
> `--no-engine` from both scripts to fix it.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | **Neon** Postgres connection string. The Neon adapter connects over WebSocket, so an ordinary Postgres server, including Railway's own, will not work without changing `src/lib/prisma.ts`. |
| `WARRANTY_ADMIN_PASSWORD` | Yes | Team admin password. Use a long random one. If unset, admin login is disabled. |
| `WARRANTY_SESSION_SECRET` | Recommended | Signs session cookies. If unset, a key is derived from the admin password, so changing that password signs everyone out. If neither is set, nobody can sign in. |

Without these the public site still works. The portal shows "Portal not
configured yet" or "Portal temporarily unavailable — call (702) 339-2150".

## Team workflow

1. Open `/legacy-warranty/admin` (linked at the bottom of `/legacy-warranty`).
2. Create a property. The username is suggested as `GalindoGroup` + house number
   (`3338 Mission Creek Court` gives `GalindoGroup3338`) and can be edited. Two
   homes with the same house number need different usernames. Blank generates a
   random `LW-XXXXXX` code.
   - **Initial password blank (normal):** the property shows **Pending Buyer
     Setup**. Give the buyer only the username.
   - **Initial password set (8+ characters):** the property is activated at once
     and the password is shown **once**; only a hash of it is stored.
3. As claims arrive, set the status, labor hours, materials cost, and team notes.
   **Team notes are visible to the buyer.** Property notes are internal.
4. Saving sets the deduction to labor hours × $50 + materials. A save that would
   push the property past its coverage cap is rejected. Costs entered on a Denied
   claim still deduct, so leave them blank.

After activation the property card shows the buyer's email and phone as links.
**Reset Password** generates a new one-time password. **Reset Activation** returns
the property to pending, ends open buyer sessions, and keeps contact details and
claims.

There are no email notifications. Check the admin page for new claims.

## Buyer sign-in and activation

1. The buyer enters their username at `/legacy-warranty#portal-login`.
   Capitalization and spaces do not matter. Older `LW-` codes still work.
2. If the property is pending, they confirm their name, enter their email and
   phone, and create a password. They go straight into the portal.
3. If it is already activated, they enter their password.

A property is pending while `passwordHash` is null. `activatedAt` is informational:
it is empty for properties that had a password before this flow existed. The
database column for the username is still `loginCode`.

Without JavaScript the same steps run as plain forms: the server redirects to
`?activate=<username>` or `?username=<username>`. Posting a username (`code`) and
`password` together to the login endpoint also still works.

## Rules in the code

- Usernames may contain only letters, numbers, dots, and hyphens (60 characters
  at most) and are unique regardless of capitalization. The character limit is
  also a security rule: case-insensitive lookups use SQL `ILIKE`, where `%` and
  `_` are wildcards.
- Activation writes only while `passwordHash` is still null, so it can never
  overwrite an existing password.

- The warranty expires 6 calendar months after Close of Escrow, clamped to month
  end (August 31 becomes February 28 or 29). The expiration date is the last
  covered day, using Las Vegas time.
- New claims are accepted only during the term. Expired properties can still sign
  in and see their history.
- Late notice (over 7 days after discovery) is not blocked. Admin shows both the
  discovery and submission dates so the team can decide.
- Money is calculated in integer cents.
- Up to 4 photos per claim, 5 MB each, JPG/PNG/WEBP/HEIC. The type is checked from
  file contents. Photos are stored in the database.

## Routes

| Route | Access |
| --- | --- |
| `GET /legacy-warranty` | Public: terms and login form |
| `GET /legacy-warranty/portal` | Property session |
| `GET /legacy-warranty/admin` | Login form, or dashboard with an admin session |
| `POST /api/legacy-warranty/login`, `/logout` | Public |
| `POST /api/legacy-warranty/check-username` | Public: says whether a username exists and needs activation |
| `POST /api/legacy-warranty/activate` | Public: sets the first password on a pending property |
| `POST /api/legacy-warranty/claims` | Property session |
| `GET /api/legacy-warranty/photos/[id]` | Owning property session, or admin |
| `POST /api/legacy-warranty/admin/login`, `/admin/logout` | Public |
| `POST /api/legacy-warranty/admin/properties` | Admin: create |
| `POST /api/legacy-warranty/admin/properties/[id]` | Admin: `intent` = `edit`, `reset-password`, `reset-activation`, `deactivate`, `reactivate` |
| `POST /api/legacy-warranty/admin/claims/[id]` | Admin: update a claim |

Code: `src/lib/warranty.ts` (rules, messages), `src/lib/warranty-login.ts`
(username lookup), `src/lib/warranty-auth.ts`
(passwords, sessions, throttling), `src/components/warranty/` (UI).

## Security notes

- Sessions are signed, HTTP-only cookies lasting 12 hours. Deactivating a property
  ends its access immediately. Resetting a password does **not** end a session that
  is already open; deactivate the property if access must stop now.
- **Usernames are guessable.** Until the buyer activates, anyone who enters the
  username sees the address and buyer name and can claim the portal. Have buyers
  activate promptly. If the wrong person did, use Reset Activation, or set a
  password with Reset Password and give it to the buyer directly.
- 8 failures from one IP within 15 minutes blocks further attempts. Wrong
  passwords and unknown usernames both count. This
  counter, and the one-time password display, are held in memory per server
  instance: they reset on restart and assume a single Railway replica.

## Database sync on deploy

`npm start` runs `scripts/db-sync.mjs` before `next start`:

- `DATABASE_URL` unset: logs a message and skips.
- Set: runs `prisma db push --skip-generate`, with a 60-second limit. If it fails,
  the error is logged and the site starts anyway.
- It never uses `--accept-data-loss` or `--force-reset`. A schema change that would
  lose data is refused and needs a manual migration.

The build does not need a database.
