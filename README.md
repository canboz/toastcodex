# Toast Builder

A browser-local toast configuration tool built with Next.js 16, React 19, strict TypeScript, Tailwind CSS v4, shadcn/ui, and Lucide icons. The toast renderer, animations, and lifecycle are implemented without a toast library.

## Run locally

Use Node.js 24.13.1 or a compatible newer version and npm. The committed lockfile pins the dependency tree.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Use the builder

1. Choose success, error, warning, or info. Changing type resets its background to the type color.
2. Edit the title, multiline message, six-digit hex colors, icon, close button, position, and animation.
3. Set duration from 1 to 10 seconds in 500 ms increments, or enable Persistent. Disabling persistence restores 3 seconds.
4. Click **Show Notification** to preview a snapshot. Subsequent edits affect new notifications and exported configuration; existing notifications keep their settings.
5. Dismiss a notification using its close button, or use **Clear notifications** to remove every notification, including persistent notifications without close buttons.
6. Enter a preset name and press Enter or click **Save preset**. Apply and Delete are separate actions. Duplicate names are allowed.
7. Click **Copy configuration** and save the result as `toast.config.ts`.

The preview starts empty and stays inside its canvas. Fade and slide take 400 ms; bounce takes 500 ms. Reduced-motion preferences disable transitions. There is no always-visible sample.

## Presets and theme

Presets are saved in this browser under `toast-presets`; reference-project presets using `duration` are supported. The theme uses the `theme` key, falls back to the system preference, and is initialized before first paint. There is no account, server storage, or cross-device synchronization.

Invalid preset entries are skipped with feedback. Corrupt stored data is not overwritten merely by opening the app. Storage failures keep presets usable for the current visit and show a nonblocking message. Clearing browser data removes saved presets and theme preferences.

## Configuration export

Export produces only a standalone `toast.config.ts` module with a `toastConfig` object, inferred literal types, and no imports. It updates immediately as valid configuration changes. Only public configuration fields are included, with `durationMs` in milliseconds; zero means persistent.

The export contains configuration, not a notification renderer. Import it into your own implementation, or use it with this project's toast hook and viewport. Arbitrary toast libraries may use a different configuration API.

Clipboard copying requires browser permission and a secure context such as HTTPS or localhost. If copying fails, select the code in the focusable code panel and copy manually.

## Project organization

- `src/app`: Server Component page/layout, metadata, and global theme styles.
- `src/components/ui`: shadcn/ui primitives.
- `src/components/toast-builder`: configuration, preview, presets, and code export.
- `src/hooks`: builder state, toast lifecycle, storage, theme, and clipboard behavior.
- `src/types`, `src/constants`, and `src/lib/toast`: domain contracts, defaults, validation, reducer, and pure utilities.
- `tests`: domain, component, persistence, lifecycle, export, and full-workflow regression tests.

The `@/*` alias resolves to `src/*`. Keep browser APIs in client boundaries and follow `AGENTS.md` for project conventions.

## Validation

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

`npm run test:watch` runs tests during development. Tests use Vitest and React Testing Library with jsdom, mocked storage/clipboard, and fake timers where appropriate. Export tests also type-check the generated standalone module. The integration test covers configure, save, remount, apply, trigger, snapshot preservation, copy, dismissal, and deletion.

After major UI changes, check the production build in a real browser:

- At 320/375 px and desktop widths: no page-level horizontal overflow; long titles, messages, and preset names wrap. Oversized toast stacks scroll inside the preview.
- Keyboard: radio selection, slider increments, checkboxes, preset submission, copy, dismissal, and focus restoration. The preview and code panels can receive focus for scrolling.
- All six positions and all three animations; multiple independent notifications; persistent notifications without close buttons; Clear notifications.
- Light/dark themes, reload persistence, system preference, reduced motion, and clipboard denial.
- Accessible names, associated labels, visible focus, and polite notification announcements; perform assistive-technology checks when a screen reader is available.
- No hydration errors or browser console errors.

User-selected toast colors are preserved as entered; choose background and text colors with sufficient contrast.
