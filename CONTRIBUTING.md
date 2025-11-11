# Contributing to Amagi Multi-View Stream Stitching Platform

Thank you for your interest in contributing to this project! 🎉

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Message Guidelines](#commit-message-guidelines)

## 📜 Code of Conduct

This project adheres to a Code of Conduct. By participating, you are expected to uphold this code.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```powershell
   git clone https://github.com/YOUR_USERNAME/amagi-stream-stitching.git
   cd amagi-stream-stitching
   ```

3. **Install dependencies**:
   ```powershell
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

4. **Set up environment**:
   ```powershell
   # Copy .env.example to .env
   cd backend
   cp .env.example .env
   ```

5. **Create a feature branch**:
   ```powershell
   git checkout -b feature/your-feature-name
   ```

## 🔄 Development Workflow

1. Make your changes in your feature branch
2. Test your changes locally
3. Commit your changes (see commit guidelines below)
4. Push to your fork
5. Submit a pull request

### Running Tests

```powershell
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Running Development Servers

```powershell
# Backend (Terminal 1)
cd backend
npm run dev

# Frontend (Terminal 2)
cd frontend
npm run dev
```

## 🔀 Pull Request Process

1. **Update documentation** if you've made changes to APIs or configurations
2. **Add tests** for new features
3. **Ensure all tests pass** before submitting
4. **Update README.md** with details of changes if applicable
5. **Follow the PR template** (will be provided when you create a PR)
6. **Request review** from maintainers

### PR Title Format

```
[Type] Brief description

Examples:
[Feature] Add RTSP stream support
[Fix] Resolve FFmpeg memory leak
[Docs] Update installation guide
[Refactor] Improve stream service architecture
```

## 💻 Coding Standards

### JavaScript/Node.js

- Use **ES6+ features**
- Follow **ESLint** configuration
- Use **async/await** for asynchronous code
- Add **JSDoc comments** for functions
- Keep functions **small and focused**

Example:
```javascript
/**
 * Test stream connection using FFprobe
 * @param {string} streamUrl - The URL of the stream to test
 * @returns {Promise<Object>} Stream connection result
 */
exports.testStreamConnection = async (streamUrl) => {
  // Implementation
};
```

### React/Frontend

- Use **functional components** with hooks
- Follow **React best practices**
- Use **meaningful component names**
- Keep components **focused and reusable**
- Add **PropTypes** or TypeScript types

Example:
```javascript
const StreamCard = ({ stream, onTest, onDelete }) => {
  // Component implementation
};

StreamCard.propTypes = {
  stream: PropTypes.object.isRequired,
  onTest: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
```

## 📝 Commit Message Guidelines

We follow the **Conventional Commits** specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat(stream): add RTSP protocol support

- Implemented RTSP stream handling in stream service
- Added RTSP transport configuration
- Updated stream validation logic

Closes #123
```

```
fix(ffmpeg): resolve memory leak in stitching service

The FFmpeg process was not being properly terminated,
causing memory leaks during long-running sessions.

Fixes #456
```

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Description** of the issue
2. **Steps to reproduce**
3. **Expected behavior**
4. **Actual behavior**
5. **System information** (OS, Node.js version, FFmpeg version)
6. **Screenshots** if applicable
7. **Error logs**

## 💡 Feature Requests

When requesting features, please include:

1. **Clear description** of the feature
2. **Use case** and benefits
3. **Possible implementation** approach
4. **Alternatives** you've considered

## 🔍 Code Review Process

All submissions require review. We use GitHub pull requests for this purpose.

Reviewers will check:
- Code quality and standards
- Test coverage
- Documentation
- Performance implications
- Security considerations

## 📞 Getting Help

- **Issues**: Use GitHub Issues for bugs and feature requests
- **Discussions**: Use GitHub Discussions for questions and ideas
- **Email**: Contact maintainers at support@amagi.com

## 🙏 Thank You!

Your contributions make this project better for everyone. We appreciate your time and effort! 🌟
