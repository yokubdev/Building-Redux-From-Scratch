# Contributing to Building Redux From Scratch

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/Building-Redux-From-Scratch.git
   cd Building-Redux-From-Scratch
   ```
3. Install dependencies:
   ```bash
   yarn install
   ```

## Development

### Project Structure

```
src/
├── createStore.ts       # Core store implementation
├── applyMiddleware.ts   # Middleware support + logger
├── compose.ts           # Function composition utility
├── utils.ts             # Action creators, combiners, equality helpers
├── index.ts             # Public API exports
└── react/
    ├── Provider.tsx     # React context provider
    ├── StoreContext.ts  # Store context definition
    ├── useStore.ts      # useStore hook
    ├── useDispatch.ts   # useDispatch hook
    └── useSelector.ts   # useSelector hook
```

### Building

```bash
yarn build
```

This runs `tsc` and outputs compiled files to `dist/`.

## Making Changes

1. Create a new branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Make your changes
3. Build the project to verify there are no TypeScript errors:
   ```bash
   yarn build
   ```
4. Commit your changes with a clear message:
   ```bash
   git commit -m "feat: add your feature description"
   ```
5. Push your branch and open a pull request

## Commit Message Format

Use the following prefixes:

- `feat:` — new feature
- `fix:` — bug fix
- `docs:` — documentation changes
- `refactor:` — code refactoring without behavior change
- `test:` — adding or updating tests
- `chore:` — maintenance tasks

## Pull Request Guidelines

- Keep PRs focused — one feature or fix per PR
- Update the `README.md` if your change affects the public API
- Ensure `yarn build` passes before submitting
- Describe what your PR does and why in the PR description

## Reporting Issues

When reporting a bug, please include:

- A clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- TypeScript/Node.js version if relevant

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./README.md#license).
