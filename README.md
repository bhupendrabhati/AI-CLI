# 🚀 BHUPENDRA (BB-CLI)

**AI-Powered Development Assistant** — Chat, generate code, edit files, and manage projects — all from your terminal.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)
[![CI](https://github.com/bhupendrabhati/AI-CLI/actions/workflows/ci.yml/badge.svg)](https://github.com/bhupendrabhati/AI-CLI/actions/workflows/ci.yml)
[![Release](https://github.com/bhupendrabhati/AI-CLI/actions/workflows/release.yml/badge.svg)](https://github.com/bhupendrabhati/AI-CLI/actions/workflows/release.yml)

---

## ✨ Features

| Feature | Description |
|:--------|:------------|
| 🤖 **AI Chat** | Conversational AI assistant for coding help |
| 💻 **Code Generation** | Generate code in any language from natural language |
| 📝 **File Editing** | AI-assisted file editing with your system editor |
| 🔄 **Mode Switching** | Switch between Chat / Code / Edit without restarting |
| 🎨 **Formatted Code** | Code displayed in styled boxes with syntax highlighting + auto-clipboard |
| 📊 **Smart Tables** | Markdown tables, lists, and headings preserved in responses |
| 🖥️ **5 AI Providers** | Groq, OpenAI, Claude, Gemini, Qwen |
| 💾 **Session Management** | Save and reload conversation sessions |
| 🕐 **Live Time Context** | AI knows the current time for accurate answers |
| 📦 **Standalone Binary** | No Node.js needed — distribute as a single executable |

---

## 🚀 Quick Start (for Users — No Node.js Needed)

### 1. Download the executable for your OS

| OS | File |
|:---|:-----|
| **macOS** (Apple Silicon / Intel) | [`bb-macos`](./BB-CLI-Exec/bb-macos) |
| **Linux** (x64) | [`bb-linux-x64`](./BB-CLI-Exec/bb-linux-x64) |
| **Linux** (ARM64) | [`bb-linux-arm64`](./BB-CLI-Exec/bb-linux-arm64) |
| **Windows** (x64) | [`bb-win-x64.exe`](./BB-CLI-Exec/bb-win-x64.exe) |

### 2. Run it

```bash
# macOS / Linux
chmod +x bb-macos
./bb-macos

# Windows
bb-win-x64.exe
```

### 3. Set your API key

Get a **free Groq API key** at https://console.groq.com/keys, then inside BB-CLI:

```bash
bb config --set groq.apiKey=gsk_your_key_here
bb config --set groq.model=openai/gpt-oss-20b
```

That's it! Start chatting. 🎉

> 📖 **Full user guide:** [TestMeCLI.md](./TestMeCLI.md)

---

## 🔧 Quick Start (for Developers)

```bash
# Clone & install
git clone https://github.com/bhupendrabhati/AI-CLI.git
cd bb-cli
npm install
npm run build

# Run
node dist/index.js

# Set your API key (inside the interactive session):
# bb config --set groq.apiKey=gsk_your_key_here
```

> 📖 **Full developer setup:** [SETUP.md](./SETUP.md)

---

## 🎮 Commands

### CLI Commands (from terminal)

| Command | Description |
|:--------|:------------|
| `bb` | Launch interactive chat mode |
| `bb chat` | Start chat mode |
| `bb code` | Launch coding agent |
| `bb edit` | Launch file editor |
| `bb config --list` | View configuration |
| `bb config --set key=value` | Set configuration |
| `bb config --get key` | Get a config value |
| `bb provider --list` | List AI providers |
| `bb provider --set name` | Switch provider |
| `bb provider --status` | Show provider status |
| `bb session --list` | List saved sessions |
| `bb session --delete id` | Delete a session |
| `bb about` | About BHUPENDRA |

### Interactive Slash Commands (inside BB-CLI)

| Command | Description |
|:--------|:------------|
| `/help` | Show all commands |
| `/code` | Switch to Coding Agent |
| `/edit` | Switch to File Editor |
| `/chat` | Switch to Chat Mode |
| `/new` | Create new session |
| `/save` | Save current session |
| `/load` | Load a session |
| `/clear` | Clear messages |
| `/exit` | Exit |

---

## 🔌 AI Providers

| Provider | Setup Command | Get Key |
|:---------|:--------------|:--------|
| **Groq** 🏆 (default) | `bb config --set groq.apiKey=gsk_...` | [console.groq.com/keys](https://console.groq.com/keys) |
| **OpenAI** | `bb config --set openai.apiKey=sk-...` | [platform.openai.com](https://platform.openai.com/api-keys) |
| **Claude** | `bb config --set claude.apiKey=sk-ant-...` | [console.anthropic.com](https://console.anthropic.com) |
| **Gemini** | `bb config --set gemini.apiKey=...` | [makersuite.google.com](https://makersuite.google.com/app/apikey) |
| **Qwen** | `bb config --set qwen.apiKey=...` | [dashscope.aliyun.com](https://dashscope.aliyun.com) |

---

## 🏗️ Project Structure

```
bb-cli/
├── src/                    # TypeScript source code
│   ├── index.ts           # Main entry point
│   ├── cli/               # CLI command definitions
│   ├── core/              # Engine, sessions, context
│   ├── providers/         # AI provider integrations
│   ├── agents/            # Interactive agents (chat, code, edit)
│   ├── utils/             # Utilities (config, clipboard, logger, formatter)
│   └── types/             # TypeScript type definitions
├── tests/                  # Unit & integration tests
├── bin/bb                  # Global CLI entry point
├── TestMeCLI.md            # Complete user testing guide
├── SETUP.md                # Developer setup guide
└── package.json
```

---

## 🧪 Running Tests

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npx tsc --noEmit      # Type check
```

---

## 📦 Building Standalone Executables

```bash
# Using Bun (recommended)
bun build --compile dist/index.js --outfile bb-macos

# Using pkg (legacy)
npm run pkg:mac
```

---

## 🔒 Security

- **API keys** are stored in `~/.bhupendra/config.json` — **outside** the project folder. They will never be committed to Git.
- The `test_config/` directory contains only placeholder keys (`YOUR_GROQ_API_KEY`).
- `.gitignore` excludes all sensitive files.
- Executables in `BB-CLI-Exec/` are gitignored.

---

## 📄 License

MIT — see [LICENSE](./LICENSE) for details.

---

**Made with ❤️ by BHUPENDRA BHATI**
