# Contributing to Video to MP3 Converter

First off, thank you for considering contributing to Video to MP3 Converter! It's people like you that make this tool better for everyone.

## Code of Conduct

This project and everyone participating in it is governed by our commitment to providing a welcoming and inspiring community for all.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if relevant**
- **Note your browser version and OS**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List some examples of how it would be used**

### Pull Requests

1. Fork the repo and create your branch from `main`
2. If you've added code that should be tested, add tests
3. If you've changed APIs, update the documentation
4. Ensure the test suite passes
5. Make sure your code lints
6. Issue that pull request!

## Development Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/video-to-mp3.git
   cd video-to-mp3
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Run the development server**

   ```bash
   yarn dev
   ```

4. **Run tests**
   ```bash
   yarn test
   ```

## Coding Guidelines

### TypeScript

- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid using `any` type unless absolutely necessary
- Use meaningful variable and function names

### React Components

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use proper prop typing with TypeScript

### Testing

- Write tests for all new features
- Maintain or improve code coverage
- Use descriptive test names
- Follow the Arrange-Act-Assert pattern

### Code Style

- Follow the existing code style
- Use Prettier for formatting (it runs automatically)
- Use ESLint and fix all linting errors
- Write meaningful commit messages

### Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally

Examples:

```
Add video format validation
Fix conversion progress bar update
Update README with new features
```

## Project Structure

```
video-to-mp3/
├── app/              # Next.js app directory (pages and layouts)
├── components/       # React components
│   └── ui/          # shadcn/ui components
├── lib/             # Utility functions and helpers
├── __tests__/       # Test files
└── public/          # Static assets
```

## Running Tests

```bash
# Run all tests
yarn test

# Run tests in watch mode
yarn test:watch

# Run tests with coverage
yarn test:coverage
```

## Adding New Dependencies

Before adding a new dependency, consider:

- Is it really necessary?
- Is it well-maintained?
- What's the bundle size impact?
- Are there lighter alternatives?

Always use `yarn add` to ensure the lockfile is updated:

```bash
yarn add package-name
yarn add -D package-name  # for dev dependencies
```

## Questions?

Feel free to open an issue with the question label, or reach out to the maintainers directly.

Thank you for contributing! 🎉
