# Toastcodex

Next.js 16 with TypeScript, the App Router, Tailwind CSS v4, ESLint, shadcn/ui, and Lucide icons.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000. Edit `src/app/page.tsx` to get started.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Run `npm start` to serve the production build.

## Components

Add shadcn/ui components as needed:

```sh
npx shadcn@latest add button
```

The `@/*` alias resolves to `src/*`. Components use `src/components/ui`, and shared utilities live in `src/lib/utils.ts`.

## Code export

Edit the notification settings, then use Copy configuration in the Code export panel. Save the result as `toast.config.ts`. It exports a standalone `toastConfig` object with inferred literal types and no imports. Only public configuration fields are included.
