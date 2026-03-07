# Code Quality and Indentation Rules

## Stack Standard
- Frontend: React + TypeScript (recommended)
- Backend: Node.js + Express
- Database: MySQL (via Prisma ORM)
- Package manager: npm

## Clean Code Rules
1. Keep components small and single-purpose.
2. Move API calls to service layer (`src/services`), not inside UI components.
3. Avoid duplicate logic; extract reusable hooks and utilities.
4. Use clear naming: `ProductCard`, `useCart`, `createOrder`.
5. Keep business logic testable and framework-light where possible.

## Indentation and Formatting
1. Use 2 spaces for indentation.
2. Use UTF-8 and LF line endings.
3. Max line length: 100 characters.
4. Always use semicolons.
5. Use single quotes in JS/TS unless escaping requires double quotes.
6. Trailing commas in multiline objects/arrays.

## React Conventions
1. Functional components only.
2. One component per file (except tiny local helper components).
3. Use `PascalCase` for component files and names.
4. Use `camelCase` for functions and variables.
5. Keep page-level state in page containers; global state only when needed.

## Folder Structure (Frontend)
- `src/components`
- `src/pages`
- `src/features`
- `src/services`
- `src/hooks`
- `src/store`
- `src/types`
- `src/utils`
- `src/styles`

## Theme and Styling Rules
1. Keep global theme files separate:
   - `src/styles/tokens.css`
   - `src/styles/theme.css`
   - `src/styles/global.css`
2. Define all brand colors, font sizes, spacing, and radius in CSS variables.
3. Import global styles once in app entry (for example `src/main.tsx`).
4. Component styles must use semantic variables (example: `var(--color-text-primary)`).
5. Avoid hardcoded style values that block future theme updates.

## Lint/Format Tooling
- ESLint with React + TypeScript rules.
- Prettier for formatting.
- Add scripts:
  - `npm run lint`
  - `npm run format`
  - `npm run typecheck`

## Git Standards
1. Branch naming:
   - `feature/<name>`
   - `fix/<name>`
2. Commit format:
   - `feat: add wishlist page`
   - `fix: resolve checkout total bug`
3. Pull requests must include:
   - summary
   - screenshots for UI changes
   - test notes
