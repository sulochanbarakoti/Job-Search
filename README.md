# Next.js Full-Stack Starter

Next.js App Router starter with TypeScript, Tailwind CSS, ESLint, Drizzle ORM, Neon PostgreSQL, and NextAuth Credentials authentication.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to a Neon PostgreSQL connection string and `AUTH_SECRET` to a secret value.

3. Generate and apply the database migration:

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

The app runs at [http://localhost:3000](http://localhost:3000). Accounts can be created at `/signup` and authenticated at `/login`.

## Checks

```bash
npm run lint
npm run build
```
