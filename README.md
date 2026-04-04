<div align="center">

<img src="site/public/excalidraw.png" alt="Excalidraw" width="44" />&nbsp;&nbsp;&nbsp;<img src="site/public/claude_tp.png" alt="Claude" width="52" />

# openboard

**The whiteboard Claude can collaborate**

Run one command. Open a shared Excalidraw canvas.<br/>
You draw, Claude draws — in real-time.

[![npm version](https://img.shields.io/npm/v/openboard-claude)](https://www.npmjs.com/package/openboard-claude)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

```
npx openboard-claude
```

<br/>

<img src="site/public/hero.png" alt="openboard — shared Excalidraw whiteboard for Claude Code" width="720" />

</div>

<br/>

## How it works

```
Browser (Excalidraw)  ← 1s poll →  Server (:3333)  ← file I/O →  board.json  ← Read/Write →  Claude Code
```

openboard bridges visual communication between you and [Claude Code](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview). It spins up a local [Excalidraw](https://github.com/excalidraw/excalidraw) editor that shares a single `board.json` file with Claude. You sketch architecture diagrams, wireframes, or quick notes — Claude sees them instantly. Claude draws back — you see it in the browser.

No API keys. No signup. No config files. Just `npx` and go.

## Quick Start

```bash
cd your-project
npx openboard-claude
```

That's it. The CLI will:

1. Create `.openboard/board.json` in your project
2. Register Claude Code hooks in `.claude/settings.local.json`
3. Start the whiteboard server at `http://localhost:3333`

Open your browser and start drawing.

## Features

- **Zero config** — One command. No environment variables, no cloud accounts.
- **Real-time sync** — 1-second polling keeps the canvas in sync between you and Claude.
- **Full Excalidraw editor** — Shapes, arrows, text, freehand drawing, infinite canvas.
- **Claude native** — Works with Claude Code's Read and Write tools. Claude understands the Excalidraw JSON format natively via hooks.

## Architecture

```
your-project/
├── .openboard/
│   ├── board.json              # Shared drawing data (Excalidraw format)
│   └── hooks/
│       ├── session-hint.mjs    # SessionStart hook — tells Claude openboard is running
│       └── pretool-guide.mjs   # PreToolUse hook — injects Excalidraw guide on board access
└── .claude/
    └── settings.local.json     # Hook registrations (auto-configured)
```

**Hooks** are the key integration. When Claude accesses `board.json`, the PreToolUse hook injects a comprehensive Excalidraw JSON guide — teaching Claude how to draw shapes, use colors, create arrows, and maintain visual hierarchy. Claude doesn't need to be told how to use the whiteboard; it just knows.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3333` | Server port |
| `HOSTNAME` | `localhost` | Server hostname |

## Development

```bash
git clone https://github.com/jayychoii/openboard-claude.git
cd openboard-claude
npm install
npm run dev       # Start dev server on port 3000
npm run build     # Build standalone server
npm run lint      # Run ESLint
```

## Tech Stack

- [Next.js](https://nextjs.org/) — Full-stack framework with standalone output
- [Excalidraw](https://github.com/excalidraw/excalidraw) — Open-source whiteboard engine
- [React](https://react.dev/) — UI library
- [Tailwind CSS](https://tailwindcss.com/) — Styling
- [TypeScript](https://www.typescriptlang.org/) — Type safety

## License

MIT

---

<div align="center">

Built for [Claude Code](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview). Open source with [Excalidraw](https://github.com/excalidraw/excalidraw).

</div>
