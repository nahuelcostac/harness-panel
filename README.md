# Harness Panel

[![CI](https://github.com/nahuelcostac/harness-panel/actions/workflows/ci.yml/badge.svg)](https://github.com/nahuelcostac/harness-panel/actions/workflows/ci.yml)

A local, visual control panel for managing the **skills** and **MCP servers** of your AI coding tools (**Claude Code** and **Codex** in the MVP; more tools later) without editing JSON or TOML files by hand.

> **MVP (0.x):** works on macOS and Linux for the user scope of Claude Code and Codex.

![Harness Panel skills catalog, with the state of each skill in Claude Code and Codex](docs/images/cover.jpg)

## What Harness Panel does

- **Unified dashboard:** detects which harnesses you have installed, their version, where they keep their configuration and how many skills and MCP servers each one has.
- **Skill management:** browse all your skills (managed and external), install new ones from GitHub or a local folder (copy or symlink mode) and enable or disable them per tool using each tool's native mechanisms.
- **MCP server management:** list, import, create, edit and enable/disable `stdio` and `http` servers in both harnesses from a single form, with safe handling of secrets.
- **Review before writing:** every action produces a plan with the exact diff of each affected file (secrets masked). Nothing is changed until you press **`Apply`**.
- **Automatic backups:** before any change is applied, a local snapshot is saved that you can inspect and restore with one click.
- **Careful editing:** keeps TOML comments, unknown keys, order and indentation, and never touches credentials, sessions or histories.

## Screenshots

| Dashboard | Skills |
|---|---|
| ![Dashboard with the detected harnesses and their counters](docs/images/dashboard.png) | ![Skills catalog with activation per harness](docs/images/skills-catalog.png) |
| **Skill detail** | **Installing skills** |
| ![Skill detail: state per harness, source and files](docs/images/skill-detail.png) | ![Skill install wizard, Inspect step](docs/images/skill-install.png) |
| **MCP servers** | **Adding an MCP server** |
| ![Managed and external MCP servers](docs/images/mcp-servers.png) | ![Form for adding an MCP server](docs/images/mcp-form.png) |
| **Reviewing changes** | **Changes & backups** |
| ![Review changes dialog with a unified diff](docs/images/change-review.png) | ![Changes and backups with restore](docs/images/changes-backups.png) |

## Requirements

- **Node.js ≥ 22** (macOS or Linux).
- **Git** (optional; needed to install skills from GitHub repositories).

## Installation and first run

### From version `0.1.0` (npx)

Once version `0.1.0` is published on npm (tracked in [#44](https://github.com/nahuelcostac/harness-panel/issues/44)), you will be able to start Harness Panel directly, without installing anything globally:

```bash
npx harness-panel
```

To try it without touching your real configuration, start it in **sandbox mode** pointing at a temporary folder:

```bash
npx harness-panel --home /tmp/harness-panel-sandbox
```

### From source (right now)

Requires `pnpm` 10 (`corepack enable` or `npm i -g pnpm@10`):

```bash
git clone https://github.com/nahuelcostac/harness-panel.git
cd harness-panel
pnpm install
pnpm build
pnpm start
```

To start it in sandbox mode on a temporary folder (without touching your real `HOME`):

```bash
pnpm start -- --home /tmp/harness-panel-sandbox
```

On startup, Harness Panel:
1. Starts a local HTTP server bound only to `http://127.0.0.1:4519` (or the next free port), protected with a random session token.
2. Prints the URL in the terminal and opens the browser automatically (use `--no-open` to turn this off).
3. Shows the **`Sandbox mode`** indicator in the header (**`On`** if you used `--home`, **`Off`** if it works on your real `HOME`).

## User documentation

These guides are currently in Spanish.

- **[User guide](docs/user-guide.md):** first run, sandbox mode, dashboard, installing and managing skills, MCP servers, reviewing changes, backups and troubleshooting.
- **[Security and FAQ](docs/security.md):** which files Harness Panel may change and which it never touches, how it protects your secrets, the local server model, backups/rollback and frequently asked questions.

## Development

If you want to contribute or work on the source code:

```bash
pnpm install
pnpm dev            # server + live SPA against a sandbox HOME (.sandbox/)
pnpm check          # lint (Biome + check-env-access), typecheck and tests
```

- Product (PRD): [docs/PRD.md](docs/PRD.md)
- Architecture: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Interfaces (normative contracts): [docs/INTERFACES.md](docs/INTERFACES.md)
- Plan and dependency graph: [docs/PLAN.md](docs/PLAN.md)
- Native harness formats: [docs/research/harness-formats.md](docs/research/harness-formats.md)
- How to contribute: [CONTRIBUTING.md](CONTRIBUTING.md) · [AGENTS.md](AGENTS.md) · [docs/ORCHESTRATION.md](docs/ORCHESTRATION.md)
- Regenerate the documentation screenshots (in a sandbox): [docs/images/capture.mjs](docs/images/capture.mjs)

The project documentation under `docs/` is written in Spanish.

## License

[MIT](LICENSE)
