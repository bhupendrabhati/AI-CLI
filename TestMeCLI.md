# 🚀 BHUPENDRA (BB-CLI) — Complete User Guide

**BHUPENDRA** is a powerful AI-powered development assistant that runs in your terminal. Chat with AI, generate code, edit files, and manage projects — all from the command line. No Node.js or npm required — just download and run!

---

## 📋 Table of Contents

1. [Download & Quick Start](#-download--quick-start)
2. [CLI Commands](#-cli-commands)
3. [Mode Switching](#-mode-switching-new)
4. [Slash Commands](#-slash-commands)
5. [Code Display & Formatting](#-code-display--formatting)
6. [AI Provider Setup](#-ai-provider-setup)
7. [Configuration Guide](#-configuration-guide)
8. [Session Management](#-session-management)
9. [Test Scenarios](#-test-scenarios)
10. [Troubleshooting](#-troubleshooting)
11. [Quick Reference Card](#-quick-reference-card)

---

## ⚡ Download & Quick Start

### Step 1: Download the right executable for your OS

| OS | File | Size |
|:---|:-----|:----:|
| **macOS** (Apple Silicon / Intel) | `bb-macos` | 63 MB |
| **Linux** (x64) | `bb-linux-x64` | 100 MB |
| **Linux** (ARM64 / Raspberry Pi) | `bb-linux-arm64` | 99 MB |
| **Windows** (x64) | `bb-win-x64.exe` | 115 MB |

### Step 2: Make it executable & run

**macOS / Linux:**
```bash
# Give execute permission
chmod +x bb-macos

# Run it!
./bb-macos
```

**Windows:**
```powershell
# Just double-click or run in terminal
bb-win-x64.exe
```

### Step 3: Set up your API key

The first time you run BHUPENDRA, you'll need to configure an API key.

**Get a free Groq API key:** https://console.groq.com/keys

```bash
# Inside BB-CLI, type:
bb config --set groq.apiKey=gsk_your_key_here
```

Run `bb` again and start chatting!

---

## 🎮 CLI Commands

Run these from your terminal (outside BB-CLI):

| Command | Description | Example |
|:--------|:------------|:--------|
| `bb` | Launch interactive chat mode | `bb` |
| `bb chat` | Start chat mode directly | `bb chat` |
| `bb code` | Launch coding agent | `bb code` |
| `bb edit` | Launch file editor | `bb edit` |
| `bb config --list` | View all configuration | `bb config --list` |
| `bb config --get <key>` | Get a config value | `bb config --get provider` |
| `bb config --set <key>=<value>` | Set a config value | `bb config --set provider=groq` |
| `bb provider --list` | List AI providers | `bb provider --list` |
| `bb provider --set <name>` | Switch provider | `bb provider --set openai` |
| `bb provider --status` | Show provider status | `bb provider --status` |
| `bb session --list` | List saved sessions | `bb session --list` |
| `bb session --delete <id>` | Delete a session | `bb session --delete abc123` |
| `bb about` | About BHUPENDRA | `bb about` |
| `bb --help` | Show help | `bb --help` |
| `bb --version` | Show version | `bb --version` |

---

## 🔄 Mode Switching (NEW!)

**You can now switch between modes without exiting the program!** 🎉

While in any mode, just type one of these commands:

| Current Mode | Type this | Switches To |
|:-------------|:----------|:------------|
| 💬 **Chat** | `/code` | 💻 Coding Agent |
| 💬 **Chat** | `/edit` | 📝 File Editor |
| 💻 **Coding Agent** | `/chat` | 💬 Chat Mode |
| 💻 **Coding Agent** | `/edit` | 📝 File Editor |
| 📝 **File Editor** | `/chat` | 💬 Chat Mode |
| 📝 **File Editor** | `/code` | 💻 Coding Agent |

### Example: Chat → Code → Chat

```
$ bb

╔══════════════════════════════════════════╗
║      🤖 BHUPENDRA Chat Mode             ║
╚══════════════════════════════════════════╝

You: Write a Python function to reverse a string
🤖 BHUPENDRA: [formatted code in styled box]
📋 Copied to clipboard

You: /code
🔄 Switching to Coding Agent...

╔══════════════════════════════════════════╗
║      💻 BHUPENDRA Coding Agent           ║
╚══════════════════════════════════════════╝

Coding Task: /chat
🔄 Switching to Chat Mode...

You: hello again!
```

---

## 💬 Slash Commands

Commands you can use inside interactive chat mode:

| Command | Description |
|:--------|:------------|
| `/help` | Show all available commands in a styled table |
| `/about` | About BHUPENDRA |
| `/version` | Show version information |
| `/cloud` | Cloud integration info (coming soon) |
| `/devops` | DevOps tools info (coming soon) |
| `/new` | Create a new conversation session |
| `/save` | Save the current session |
| `/load` | Load a saved session |
| `/clear` | Clear all messages in current session |
| `/code` | 🔄 Switch to Coding Agent |
| `/edit` | 🔄 Switch to File Editor |
| `/exit` or `/quit` | Exit BHUPENDRA |

---

## 🎨 Code Display & Formatting (NEW!)

When the AI generates code, it's now displayed in a **beautiful styled box** with:

```
┌── 📄 Python ─────────────────────────────────┐
│                                              │
│   def reverse_string(s):                     │
│       return s[::-1]                         │
│                                              │
│   print(reverse_string("hello"))             │
│                                              │
└──────────────────────────────────────────────┘
📋 Copied to clipboard!
```

**Features:**
- 🏷️ **Language label** (JavaScript, Python, Go, Rust, etc.)
- 🎨 **Syntax highlighting** (cyan keywords, green strings, yellow numbers, gray comments)
- 📋 **Auto-copy to clipboard** — code is automatically copied when displayed
- 📦 **Styled table** for `/help` and structured data
- 📐 **Info cards** for version/about info

### 🧠 Smart Table & Text Wrapping

Markdown tables, lists, and code from AI responses are now displayed **without broken formatting**:

```
| Region           | Time zone | Offset |
|------------------|-----------|--------|
| Perth            | AWST      | +8:00  |
| Sydney/Melbourne | AEST      | +10:00 |
| Adelaide         | ACST      | +9:30  |
```

**What's preserved:**
- 📊 Markdown tables (`| column | column |`)
- 📋 Bullet lists and numbered lists
- 🏷️ Headings (`#`, `##`, etc.)
- ➖ Horizontal rules
- 🔲 Code fences (`` ``` ``)
- Regular paragraphs are smart-wrapped to fit your terminal width

**Supported languages with syntax highlighting:**

JavaScript, TypeScript, Python, Go, Rust, Java, C++, C, C#, Ruby, PHP, Swift, Kotlin, Shell/Bash, PowerShell, HTML, CSS, JSON, XML, YAML, Markdown, SQL, Dockerfile, Diff, and more.

---

## 🔌 AI Provider Setup

### Groq (Default — Free & Fast)
Best for getting started. Sign up at [console.groq.com](https://console.groq.com/keys).

```bash
bb config --set provider=groq
bb config --set groq.apiKey=gsk_your_key_here
bb config --set groq.model=openai/gpt-oss-20b
```

**Current supported models:** `openai/gpt-oss-20b` (1000 t/s, recommended), `openai/gpt-oss-120b` (500 t/s, more capable)

### OpenAI
```bash
bb config --set provider=openai
bb config --set openai.apiKey=sk-your-key-here
bb config --set openai.model=gpt-4
```

**Models:** `gpt-4`, `gpt-4-turbo`, `gpt-3.5-turbo`

### Anthropic Claude
```bash
bb config --set provider=claude
bb config --set claude.apiKey=sk-ant-your-key-here
bb config --set claude.model=claude-3-opus-20240229
```

**Models:** `claude-3-opus-20240229`, `claude-3-sonnet-20240229`

### Google Gemini
```bash
bb config --set provider=gemini
bb config --set gemini.apiKey=your-gemini-key
bb config --set gemini.model=gemini-pro
```

### Alibaba Qwen
```bash
bb config --set provider=qwen
bb config --set qwen.apiKey=your-qwen-key
bb config --set qwen.model=qwen-max
```

---

## ⚙️ Configuration Guide

Configuration is stored in `~/.bhupendra/config.json`. You can also manage it via CLI:

```bash
bb config --list              # View all settings
bb config --get provider      # Get current provider
bb config --set theme=dark    # Set a value
bb config --set groq.apiKey=gsk_your_key   # Set provider-specific key
```

### All Configuration Options

| Key | Type | Default | Description |
|:----|:-----|:--------|:------------|
| `provider` | string | `groq` | Active AI provider |
| `apiKey` | string | `""` | Fallback API key |
| `model` | string | `openai/gpt-oss-20b` | Fallback model |
| `theme` | string | `dark` | UI theme |
| `autoSave` | boolean | `true` | Auto-save sessions |
| `maxHistory` | number | `100` | Max messages to keep |
| `groq.apiKey` | string | `""` | Groq-specific API key |
| `groq.model` | string | `openai/gpt-oss-20b` | Groq-specific model |
| `openai.apiKey` | string | `""` | OpenAI-specific API key |
| `openai.model` | string | `gpt-4` | OpenAI-specific model |
| `claude.apiKey` | string | `""` | Claude-specific API key |
| `claude.model` | string | `claude-3-opus-20240229` | Claude-specific model |
| `gemini.apiKey` | string | `""` | Gemini-specific API key |
| `gemini.model` | string | `gemini-pro` | Gemini-specific model |
| `qwen.apiKey` | string | `""` | Qwen-specific API key |
| `qwen.model` | string | `qwen-max` | Qwen-specific model |

---

## 🧪 Test Scenarios

### Scenario 1: Basic Chat
```bash
./bb-macos

# Wait for banner and prompt
# Type: "hello"
# Expected: AI responds with greeting
# Type: /help
# Expected: Shows all available commands in a styled table
# Type: /about
# Expected: Shows about info in a bordered card
# Type: /exit
```

### Scenario 2: Code Generation with Formatting
```bash
./bb-macos

# Type: "Write a Python function to reverse a string"
# Expected: Code displayed in a styled box with:
#   - Python language label
#   - Syntax highlighting
#   - "📋 Copied to clipboard!" message
#   - Option to save to file

# Type: "Write a JavaScript arrow function"
# Expected: JavaScript code in styled box with different color

# Type: /exit
```

### Scenario 3: Mode Switching (Chat → Code → Chat)
```bash
./bb-macos

# In Chat Mode, type: /code
# Expected: 🔄 Switching to Coding Agent...

# In Coding Agent, type: "Write a REST API endpoint"
# Expected: Code generated in formatted box

# Type: /chat
# Expected: 🔄 Switching to Chat Mode...

# Type: "What did you generate?"
# Expected: AI continues conversation
# Type: /exit
```

### Scenario 4: Mode Switching (Chat → File Editor → Chat)
```bash
./bb-macos

# In Chat Mode, type: /edit
# Expected: 🔄 Switching to File Editor...

# In File Editor:
# File path: test.txt
# When asked "Create new file?" → type y
# Edit content, save, and close
# Expected: ✓ File saved: test.txt

# Type: /chat
# Expected: 🔄 Switching to Chat Mode...
# Type: /exit
```

### Scenario 5: Coding Agent with File Save
```bash
./bb-code

# Type: "Write a Go HTTP server"
# Expected: Code in styled Go box with syntax highlighting
#            Auto-copied to clipboard

# When asked "Save this code to a file?" → type y
# Filename: server.go
# Directory: . (or a full path like /Users/yourname/Desktop)
# Expected: ✓ Code saved to: /path/to/server.go
# Type: /exit
```

### Scenario 6: Provider Switching
```bash
# Check available providers
bb provider --list
# Expected: openai, qwen, gemini, claude, groq

# Check status
bb provider --status
# Expected: Shows which provider is active, which have keys

# Switch provider
bb provider --set groq
# Expected: ✓ Switched to provider: groq
```

### Scenario 7: Configuration Management
```bash
# View all settings
bb config --list

# Get a single setting
bb config --get provider

# Set provider-specific API key
bb config --set groq.apiKey=gsk_your_key

# Set model
bb config --set groq.model=openai/gpt-oss-20b

# Verify
bb config --list
```

### Scenario 8: Session Management
```bash
# Start chat
./bb-macos
# Send a few messages
# Type: /save
# Expected: "Session saved"
# Type: /new test-session
# Expected: "New session created"
# Type: /exit

# List sessions
bb session --list
# Expected: Shows your saved sessions
```

### Scenario 9: Full Workflow Demo
```bash
./bb-macos

# 1. Chat about a problem
You: "I need to parse JSON in Python"

# 2. Switch to coding agent to generate the code
You: /code
Coding Task: "Create a Python script that reads a JSON file and prints keys"

# 3. Save the generated code
Save? y
Filename: json_parser.py

# 4. Switch back to chat
Coding Task: /chat
You: "Explain how the code works"

# 5. Switch to file editor to edit the saved file
You: /edit
File path: json_parser.py
# Edit and save

# 6. Exit
You: /exit
```

---

## ❗ Troubleshooting

### Executable won't run (macOS/Linux)
```bash
# Make sure it's executable
chmod +x bb-macos
chmod +x bb-linux-x64
```

### "API Authentication failed" (401)
Your API key is invalid or expired.
```bash
# Get a new key from:
# Groq: https://console.groq.com/keys

# Update in BB-CLI:
bb config --set groq.apiKey=gsk_your_new_key
```

### "Model decommissioned" (400)
The model you're using has been deprecated.
```bash
# Update to a current model
bb config --set groq.model=openai/gpt-oss-20b
```

### "Provider not configured" warning
```bash
# Check your config
bb config --list

# Set API key
bb config --set groq.apiKey=gsk_your_key
```

### Rate limit error (429)
You've hit the API rate limit. Wait a moment and try again.

### Clipboard not working
Code auto-copy requires clipboard utility:
- **macOS**: `pbcopy` (built-in) ✅
- **Windows**: `clip` (built-in) ✅
- **Linux**: Install `xclip` or `xsel`
  ```bash
  sudo apt install xclip   # Debian/Ubuntu
  sudo dnf install xclip   # Fedora
  ```

### Executable is slow to start
First launch may take a few seconds as the Bun runtime initializes. Subsequent launches will be faster.

---

## 📝 Quick Reference Card

```bash
# ─────────────────────────────────────────────
# BHUPENDRA CLI — QUICK REFERENCE
# ─────────────────────────────────────────────

# STARTING
./bb-macos                    # Launch interactive mode

# MODE SWITCHING (inside interactive mode)
/chat                         # Switch to Chat Mode
/code                         # Switch to Coding Agent
/edit                         # Switch to File Editor

# COMMANDS
bb chat                       # Start in chat mode
bb code                       # Start in coding mode
bb edit                       # Start in file editor mode
bb config --list              # View configuration
bb config --set key=value     # Set configuration
bb provider --list            # List AI providers
bb provider --set name        # Switch AI provider
bb provider --status          # Provider status
bb about                      # About BHUPENDRA

# INTERACTIVE COMMANDS (inside BB-CLI)
/help     /about    /version
/cloud    /devops
/new      /save     /load
/clear    /exit     /quit
/code     /chat     /edit

# FEATURES
# 🎨 Styled code boxes with syntax highlighting
# 📋 Auto-copy code to clipboard
# 🔄 Switch modes without restarting
# 📊 Styled tables for help & data
# 💾 Save/load conversation sessions
```

---

**Made with ❤️ by BHUPENDRA BHATI** — Happy coding! 🚀
