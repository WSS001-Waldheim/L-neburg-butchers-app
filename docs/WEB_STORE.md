# Lüneburg web store

Holiday orders open on the web in early December 2026. Customers along the Joburg – Piet Retief – Sodwana / Kosi Bay route order Drakensberger steaks, espetadas, and biltong, pay with Yoco, and collect at an approved pickup point. The first live point is **Ultimate Outdoor, 18 Smit Street, Piet Retief**. The native App Store release follows at the end of January.

The same Expo app is the shop. With no Supabase keys it keeps using the in-memory catalogue in `src/data/seed.ts`, so the demo still runs. With `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` set, catalogue, pickup points, orders, and accounts come from Postgres.

## What is live in this build

- Postgres schema, row level security, and seed catalogue in `supabase/setup.sql` (paste into the SQL editor) and `supabase/migrations`.
- Shop, cart, and checkout read that data when the public env vars are set, and the seed otherwise.
- Yoco hosted checkout is the only payment method: card, and Apple Pay in Safari on iPhone. There is no pay-on-collection. The secret never ships in the client. Starts in test mode (`pk_test_` / `sk_test_`, `EXPO_PUBLIC_PAYMENTS_MODE=sandbox`).
- A customer can pay without an account. Checkout collects a name, mobile number, email (for the receipt) and a pickup point. Signing in is optional and attaches the order to that account.
- `create-checkout` creates the order with the service role, stores only a hash of a random order token, and returns the token once. A guest opens the confirmation with that token. Anonymous users cannot list orders.
- `yoco-webhook` checks the Standard Webhooks signature and marks the order **paid**, including a guest order. Karl confirms it in admin before it leaves the butchery.
- Pickup only. The first live point is Ultimate Outdoor. The price on the product is the full price. There is no delivery option and no separate travel charge.
- There is no order cut-off. The shop says the order is packed in a box and waiting at the pickup point, and the customer collects whenever it suits them.
- Cold-chain no-returns rule on checkout, with the pack-check still required.
- Admin screens for products (price, pack size, photo, stock, next arrival), order status, and pickup-point approve / activate.
- Pickup-point screen: orders assigned to that point, collected only with the collection code.
- Low and out-of-stock cuts keep showing the next arrival date. The line “Scarcity is part of the brand” is not used.

## What still needs Karl’s accounts

Nothing here can charge a card or persist an order until the project, keys, and domain exist. Push notifications are still the in-app stub. Native Apple Pay (the merchant entitlement) is unchanged; on the web, Apple Pay is Yoco’s hosted page in Safari. Weigh-in price adjustments after packing are not sent back to Yoco yet.

## Keys and accounts Karl must supply

| Item | Where it goes | Notes |
| --- | --- | --- |
| Supabase project `hnhmfnundobuarvfbaae` | Already created (eu-central-1) | For a new database, paste `supabase/setup.sql`. On the hosted project, run the migrations named below. Do not paste `setup.sql` again. |
| `EXPO_PUBLIC_SUPABASE_URL` | Vercel | `https://hnhmfnundobuarvfbaae.supabase.co` |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Vercel | Publishable anon key. Not the service role. |
| `EXPO_PUBLIC_YOCO_PUBLIC_KEY` | Vercel | The `YOCO_PUBLIC_KEY` value. Start with `pk_test_…`. |
| `EXPO_PUBLIC_PAYMENTS_MODE` | Vercel | `sandbox` for test. `live` only after the live keys. |
| `YOCO_SECRET_KEY` | Supabase secret, not Vercel | `sk_test_…` to start. |
| `YOCO_WEBHOOK_SECRET` | Supabase secret, not Vercel | `whsec_…` from the test webhook. |
| Service role key | Injected into Edge Functions | Never put it in Vercel or git. |
| Domain | Vercel or Netlify, then Yoco return URLs | HTTPS. Add it to `ALLOWED_RETURN_ORIGINS` if you set that secret. |
| Admin user | Supabase Auth, then SQL below | Email/password. Turn off “Confirm email” for the pilot, or confirm Karl’s address by hand. |
| Ultimate Outdoor login | Same, role `pop` | Only after you want the shop to hand over with a real account. |

Copy `.env.example` to `.env` for local Expo. Do not commit `.env`.

## Database

The project is `hnhmfnundobuarvfbaae`. Open the SQL editor and paste `supabase/setup.sql` in one go. Or, with the CLI:

```bash
npx supabase link --project-ref hnhmfnundobuarvfbaae
npx supabase db push
npx supabase secrets set YOCO_SECRET_KEY=sk_test_... YOCO_WEBHOOK_SECRET=whsec_...
npx supabase functions deploy create-checkout
npx supabase functions deploy yoco-webhook
```

`create-checkout` accepts the anon key (guest) or a signed-in access token. `yoco-webhook` does not use a Supabase JWT; the Yoco signature is the check (`verify_jwt = false` in `supabase/config.toml`).

### What to run on the hosted database

The shop project is already past `supabase/setup.sql`. Do **not** paste `setup.sql` again.

If `supabase/migrations/20261117140000_guest_checkout.sql` is not on the database yet, run that file first. Then run:

`supabase/migrations/20261214120000_real_price_list.sql`

That file replaces the sample catalogue with the 15-item price list (Steaks, Espetadas, Biltong, Patties & Sosaties), removes the seeded demo order, and changes the product category check. Real order lines are kept: `order_items.product_id` is not a foreign key. No Edge Function needs a redeploy for this change. Running the file again sets those 15 products' stock back to 10.

The earlier guest-checkout migration, if it is not on the database yet, also:

- adds `orders.guest_token_hash` and `orders.client_request_id`
- adds `order_by_guest_token(text)` for anon and authenticated, and does not grant anon `select` on `orders`
- renames the farm spelling Ouderdam to Ouderdom on existing carcass rows
- removes the Buddhawurst product
- updates pickup-point collection instructions

Redeploy `create-checkout` only if that guest-checkout function has not been deployed yet. The price-list migration does not change any Edge Function. `yoco-webhook` does not need a redeploy. `mark_order_paid` already updates by order id and does not require `customer_id`, so a guest order is marked paid the same way.

With the CLI, `npx supabase db push` applies the new migration instead of pasting it.

Register the webhook in the Yoco Business Portal (test mode first):

`https://hnhmfnundobuarvfbaae.supabase.co/functions/v1/yoco-webhook`

Subscribe it to `payment.succeeded` and `payment.failed`. Save the `whsec_` secret immediately.

Promote yourself to admin after signing up once in the app (that creates the profile row):

```sql
update public.profiles
set role = 'admin'
where email = 'karl@wssfarming.co.za';
```

Give Ultimate Outdoor their own login, then:

```sql
update public.profiles
set role = 'pop', pop_id = 'ultimate-outdoor-piet-retief'
where email = 'ultimate-outdoor@example.co.za';
```

Pickup points start as `pending`. Admin approves (`approved`, still hidden), then activates (`active`). Only `active` points appear at checkout. Ultimate Outdoor is seeded as `active`. Brooks in the Park and Heidelberg are `pending`.

## Order statuses

`pending_payment` → `paid` (Yoco webhook, or an admin marking an offline payment) → `confirmed` (butchery) → `left_butchery` → `at_pop` (collection code is issued here) → `collected`. `cancelled` is only before the order leaves the butchery.

Customers with an account can read their own orders. A guest can read only the order whose token they were given, through `order_by_guest_token`. A POP account can read orders for its `pop_id` and can only move `at_pop` to `collected`. Admins can read and update everything. A customer cannot set their own order to paid; the row guard rejects that. New orders are created by `create-checkout`, not by the browser.

## Switching Yoco from test to live

1. In the Yoco Business Portal, copy the **live** secret (`sk_live_…`) and public key (`pk_live_…`).
2. `npx supabase secrets set YOCO_SECRET_KEY=sk_live_…`
3. Set `EXPO_PUBLIC_YOCO_PUBLIC_KEY=pk_live_…` on the host and rebuild.
4. Register the webhook again in **live** mode. The secret is new. `npx supabase secrets set YOCO_WEBHOOK_SECRET=whsec_…`
5. Set `EXPO_PUBLIC_PAYMENTS_MODE=live` and redeploy the site.

Test and live secrets are not interchangeable. Keep `EXPO_PUBLIC_PAYMENTS_MODE=sandbox` while the `sk_test_` key is installed. Payments under R2.00 are rejected by Yoco. Yoco is the only checkout method.

The success, cancel, and failure pages are `/checkout/success`, `/checkout/cancel`, and `/checkout/failure`. Do not treat the success page as proof of payment. The webhook is the receipt.

## Web build

```bash
npx expo export --platform web
npx serve dist
```

`app.json` sets `web.output` to `single`. That export is one `dist/index.html` plus assets. Order numbers are created at checkout, so they cannot be pre-rendered. Vercel (`vercel.json`) and Netlify (`public/_redirects`, copied into `dist`) send unknown paths back to that file. Static files are still served as themselves.

### Vercel

`vercel.json` already sets this. In the project settings, confirm:

| Setting | Value |
| --- | --- |
| Framework preset | Other |
| Install command | `npm install` |
| Build command | `npx expo export --platform web` |
| Output directory | `dist` |

Vercel environment variables (all public, baked in at build time):

- `EXPO_PUBLIC_SUPABASE_URL` = `https://hnhmfnundobuarvfbaae.supabase.co`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` = the anon key from Supabase → Project Settings → API
- `EXPO_PUBLIC_YOCO_PUBLIC_KEY` = `YOCO_PUBLIC_KEY` (`pk_test_…` to start)
- `EXPO_PUBLIC_PAYMENTS_MODE` = `sandbox`
- `EXPO_PUBLIC_WEB_STORE_URL` = `https://butchery.wssfarming.co.za`

`EXPO_PUBLIC_ORDER_CUTOFF` is unused. Orders have no cut-off.

Do not add `YOCO_SECRET_KEY`, `YOCO_WEBHOOK_SECRET`, or the service role key to Vercel. Those stay on Supabase. If the Edge Function secret `ALLOWED_RETURN_ORIGINS` is set, include both `https://butchery.wssfarming.co.za` and `https://luneburg-shop.vercel.app`.

### Netlify

Build command `npx expo export --platform web`. Publish directory `dist`. Same public env vars. `public/_redirects` is copied into the publish directory by the export.

## Admin login

The portal is [https://butchery.wssfarming.co.za/admin](https://butchery.wssfarming.co.za/admin). [https://luneburg-shop.vercel.app/admin](https://luneburg-shop.vercel.app/admin) opens the same deployment. Only a Supabase user whose `profiles.role` is `admin` sees orders, prices, stock, and the status buttons.

Run `supabase/admin-karl.sql` in the SQL editor. It does not create a password. It marks `karl@wssfarming.co.za` as admin on signup, and upgrades the profile if that email has already signed in.

In the Supabase dashboard, Authentication → URL configuration:

- Site URL: `https://butchery.wssfarming.co.za`
- Redirect URLs: `https://butchery.wssfarming.co.za/**` and `https://luneburg-shop.vercel.app/**`

Keep the vercel.app redirect. Invite and reset links use whichever host the person is on, and both must be allowed. Authentication → Providers → Email stays on. Supabase’s built-in mail is rate-limited.

Karl is invited from the dashboard (no password is created in the app):

1. Open the invite email on the phone, or go to https://butchery.wssfarming.co.za/admin, enter `karl@wssfarming.co.za`, and tap **Email me a link to set/reset my password**.
2. The link opens **New password** (even when Supabase first sends the browser to the shop home).
3. Type a password, confirm it, tap **Save password**. Admin opens, signed in.
4. Next visit: **Sign in** with that email and password.

An expired link shows Supabase’s message, such as `otp_expired`, on that page.

## Local demo without keys

Without the anon key and the Yoco public key, the catalogue stays on the seed data and the Pay with Yoco button waits for those keys. It does not invent a successful card payment.

```bash
npm install
npx expo start --web
```

The menu (development builds) can switch Customer / POP / Admin. The existing demo order is on the admin list. Move it to “Left the butchery”, then “Ready at pickup” (that shows the collection code). Sign in as the POP partner and mark it collected with that code. A new customer order is marked paid only after the Yoco webhook.

Low stock and out-of-stock cuts show the next cut date. Checkout is pickup only, with Yoco, and a guest can pay without an account. The cold-chain rule is on the shop and on checkout.
