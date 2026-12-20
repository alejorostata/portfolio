# Hard rules for this portfolio

This site represents Alejo's skills and experience. Every change, however small, must keep all four rules, and they are checked before the change is called done. Meet them without breaking the existing layout or design.

1. **Responsive on every screen.** No horizontal scrolling, overlap, or cut-off text from 320px phones to large desktops, in every language (German, French and Dutch run longest).
2. **Fast, with no flicker.** No layout shift, theme flash or language flash while loading. Don't lower the Lighthouse performance score.
3. **WCAG 2.1 AA.** Zero axe violations and a Lighthouse accessibility score of 100, in light and dark mode and with menus, dialogs and errors open. Automated tools miss a lot, so also check keyboard use, focus, and how a screen reader would announce the change.
4. **Everything translated in all 9 languages.** This includes placeholders, errors, tooltips, `aria-label`, `title` and `alt` text. Add new text to `TranslationSchema` in `types/i18n.ts` and to every file in `data/translations/`; never hard-code it in a component. Don't delete existing translation keys or languages. Brand and technology names stay as they are.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
