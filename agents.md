# AGENTS Guide

This file helps coding agents work effectively in this repository.

## Repository Layout

- Workspace root: `web-chapter-hiring-challenges-master-cards_and_transactions`
- Frontend app root: `cards_and_transactions/`
- Main source folder: `cards_and_transactions/src/`

Important: The actual frontend application lives in `cards_and_transactions/`. Most commands must be run from that directory.

## Working Directory Rules

Before running app or test commands, switch to the frontend directory:

```bash
cd cards_and_transactions
```

If you run commands from the workspace root, tools like Yarn will fail because `package.json` is inside `cards_and_transactions/`.

## Install Dependencies

From `cards_and_transactions/`:

```bash
yarn install
```

## Run the Frontend App

From `cards_and_transactions/`:

```bash
yarn dev
```

This starts the Vite development server.

## Run Tests

From `cards_and_transactions/`:

- Watch mode:

```bash
yarn test
```

- CI/non-watch mode:

```bash
yarn test:ci
```

## Build

From `cards_and_transactions/`:

```bash
yarn build
```

## Lint

From `cards_and_transactions/`:

```bash
yarn lint
```

## Agent Notes

- Keep changes scoped and minimal.
- Follow existing TypeScript + React patterns in `src/`.
- Add or update tests for behavior changes when possible.
- Prefer running `yarn test:ci` after modifying logic to confirm everything passes.

## Testing Guidelines

- For interaction tests, prefer `@testing-library/user-event` over `fireEvent`.
- Use `const user = userEvent.setup()` and `await user.click(...)` for click flows.
- Keep assertions focused on user-visible behavior instead of implementation details.
