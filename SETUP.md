# 🛠️ BHUPENDRA (BB-CLI) — Developer Setup Guide

This guide explains how to set up, configure, and contribute to BHUPENDRA after cloning the repository.

---

## 📋 Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **Git**
- **(Optional)** [Bun](https://bun.sh) — for building standalone executables

---

## 🔽 Step 1: Clone & Install

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/bb-cli.git
cd bb-cli

# Install dependencies
npm install

# Build the project
npm run build
```

---

## 🔑 Step 2: Get an API Key

BHUPENDRA connects to AI providers. You need at least one API key to use it.

### Groq (Recommended — Free & Fast)
1. Go to https://console.groq.com/keys
2. Sign up / Log in
3. Click **"Create API Key"**
4. Copy your key (starts with `gsk_...`)

### Other Providers (Optional)
| Provider | Sign Up | Key Prefix |
|:---------|:--------|:-----------|
| OpenAI | https://platform.openai.com/api-keys | `sk-...` |
| Anthropic Claude | https://console.anthropic.com | `sk-ant-...` |
| Google Gemini | https://makersuite.google.com/app/apikey | free form |
| Alibaba Qwen | https://dashscope.aliyun.com | free form |

---

## ⚙️ Step 3: Configure Your API Key

### Option A: Use the CLI (recommended)

```bash
# Run BB-CLI
node dist/index.js

# Inside the interactive session, set your key:
bb config --set groq.apiKey=gsk_your_key_here
bb config --set groq.model=openai/gpt-oss-20b

# Verify it's set
bb config --list
```

### Option B: Edit the config file directly

```bash
# The config file is at:
~/.bhupendra/config.json

# Example config:
{
  "provider": "groq",
  "groq": {
    "apiKey": "gsk_your_key_here",
    "model": "openai/gpt-oss-20b"
  },
  "autoSave": true
}
```

> ⚠️ **Security Note:** The config file is stored in your home directory (`~/.bhupendra/config.json`), **outside** the project folder. It will never be committed to Git. Your API keys are safe.

---

## 🚀 Step 4: Run BHUPENDRA

```bash
# Run interactively
node dist/index.js

# Or with specific mode
node dist/index.js chat     # Chat mode
node dist/index.js code     # Coding agent
node dist/index.js edit     # File editor

# Or make the 'bb' command global
npm link
bb    # Now you can run 'bb' from anywhere!
```

---

## 🎯 Step 5: Start Using It

```bash
bb

# Inside the interactive session:
# Type 'hello' to start chatting
# Type /help to see all commands
# Type /code to switch to coding agent
# Type /edit to switch to file editor
# Type /exit to quit
```

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Check TypeScript compilation
npx tsc --noEmit
```

---

## 📦 Building Standalone Executables

Standalone executables can be shared with friends who don't have Node.js installed.

### Using Bun (recommended — smaller, faster)

```bash
# Install Bun (if not installed)
curl -fsSL https://bun.sh/install | bash

# Build for your platform
bun build --compile dist/index.js --outfile bb-macos          # macOS
bun build --compile dist/index.js --outfile bb-linux-x64      # Linux x64
bun build --compile dist/index.js --outfile bb-linux-arm64    # Linux ARM64
bun build --compile dist/index.js --outfile bb-win-x64.exe    # Windows

# The executable is self-contained — no Node.js required!
./bb-macos
```

### Using pkg (legacy)

```bash
npm run pkg:mac     # macOS
npm run pkg:win     # Windows
npm run pkg:linux   # Linux
npm run pkg:all     # All platforms
```

---

## 🗺️ Project Structure

```
bb-cli/
├── bin/bb                    # Global CLI entry point
├── src/
│   ├── index.ts              # Main entry point
│   ├── cli/                  # CLI command definitions
│   │   ├── commands.ts       # All commands (chat, code, edit, config, etc.)
│   │   └── startup.ts        # Banner display
│   ├── core/                 # Core engine
│   │   ├── engine.ts         # AI engine orchestrator
│   │   ├── session.ts        # Session save/load
│   │   └── context.ts        # Project context loading
│   ├── providers/            # AI provider integrations
│   │   ├── base.ts           # Abstract base provider
│   │   ├── groq.ts           # Groq (default)
│   │   ├── openai.ts         # OpenAI
│   │   ├── claude.ts         # Anthropic Claude
│   │   ├── gemini.ts         # Google Gemini
│   │   ├── qwen.ts           # Alibaba Qwen
│   │   └── provider-factory.ts  # Provider management
│   ├── agents/               # Interactive agents
│   │   ├── chat.ts           # Chat mode
│   │   ├── coding.ts         # Code generation mode
│   │   └── file-editor.ts    # File editor mode
│   ├── utils/                # Utilities
│   │   ├── config.ts         # Config management
│   │   ├── clipboard.ts      # Clipboard operations
│   │   ├── formatter.ts      # Code/table formatting
│   │   ├── logger.ts         # Logging
│   │   └── helpers.ts        # Helper functions
│   └── types/
│       └── index.ts          # TypeScript type definitions
├── tests/
│   ├── unit/                 # Unit tests
│   └── integration/          # Integration tests
├── dist/                     # Compiled output (gitignored)
├── TestMeCLI.md              # User testing guide
├── SETUP.md                  # This file
├── package.json
├── tsconfig.json
└── jest.config.js
```

---

## 📝 Contributing

1. **Fork** the repository
2. **Create a feature branch**: `git checkout -b feature/my-feature`
3. **Make your changes**
4. **Run tests**: `npm test` and `npx tsc --noEmit`
5. **Commit**: `git commit -m "Add my feature"`
6. **Push**: `git push origin feature/my-feature`
7. **Create a Pull Request**

### Code Style
- TypeScript with strict mode
- Follow existing patterns in the codebase
- Run `npm run lint` before committing

---

## ❓ Common Issues

### "Provider not configured"
```bash
# Set your API key
bb config --set groq.apiKey=gsk_your_key_here
```

### "API Authentication failed (401)"
```bash
# Your API key is invalid. Get a new one:
# Groq: https://console.groq.com/keys
bb config --set groq.apiKey=gsk_your_new_key
```

### TypeScript compilation errors
```bash
# Check your TypeScript version
npx tsc --version
npm install
```

---

**Made with ❤️ by BHUPENDRA BHATI**
