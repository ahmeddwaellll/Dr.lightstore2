# Clash Royale Store

A storefront for Clash Royale accounts and trophy boosting, built with Next.js 14, TypeScript and Tailwind CSS.

## What it does

- Browse and filter accounts, and see each one's deck
- Price a trophy or league boost
- Build an 8-card deck with levels and evolutions
- Keep a cart between visits
- Review orders on `/admin`

Accounts and orders are sample data. Sign in, deck submission, payments and the database are not connected yet.

To open `/admin`, set `ADMIN_PASSWORD` in `.env.local` or in your host. Any username works. Without it, the page stays locked.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## License

MIT
