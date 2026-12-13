---
title: dsh desktop vs the official app
headTitle: dsh desktop vs the official DeepSeek Harness app
description: How dsh desktop differs from the official DeepSeek Harness desktop app across supported platforms, installer size, shortcuts, phone access, importing settings, AI repair and license, and which one to pick for your situation.
order: 6
---

DeepSeek ships an official DeepSeek Harness desktop app (currently in preview). dsh desktop is a separate, community-made client with no affiliation with DeepSeek. You can install both on the same computer.

## Comparison

The official-app column is taken from the [DeepSeek Harness website](https://www.deepseek.com/harness/); installer sizes are those of the files at its download links on December 12, 2026. If the website has changed since, it takes precedence.

| | dsh desktop | Official desktop app |
| --- | --- | --- |
| Made by | Community (third party, open source) | DeepSeek |
| Status | Stable release | Preview |
| Windows | Yes (x64) | Yes (64-bit) |
| macOS | Yes (universal: Apple Silicon and Intel) | Yes (Apple silicon, macOS 13 or later) |
| Linux | Yes (.deb / .AppImage) | x64 AppImage builds via update channels; not offered on the download page |
| Installer size | About 2.7 MB on Windows, 6.7 MB on macOS, 4.4 MB on Debian | About 297 MB on Windows, 273 MB on macOS |
| Phone access | Yes: LAN, Tailscale and Cloudflare tunnel, plus a connection portal and device management | Yes (web remote connection built into 0.3: QR code, login link, device pairing) |
| Import settings from the official app | Yes (since v0.1.31: lists what can be imported at launch, adds without overwriting, backs up first) | — |
| Quick Ask & global shortcuts | Yes (Quick Ask overlay, window toggle, instant paste) | Not listed on the website (in-app menu shortcuts only) |
| Workspace integration | Yes (right-click folders, dsh-desktop:// protocol; CLI on Linux) | Not listed on the website |
| Keep-awake during runs | Yes (prevents sleep during active turns) | Not listed on the website |
| Tray session management | Yes (lists active/waiting sessions, icon status badges) | Not listed on the website |
| Plugins | Yes, plus a desktop panel (DSH Market among the presets), local-folder link and .tgz installs | Yes |
| AI repair (Beta) | Yes (the model you configured diagnoses a failed start; report is scrubbed first, every change backed up and undoable) | Not listed on the website |
| License | MIT (since v0.1.34) | MIT |

## How dsh desktop works

dsh desktop does not modify dsh. It starts a local `dsh web` in the background and embeds that page in a native window, so the interface and features are those of the dsh web version you have installed. dsh's sessions, credentials and config live in `$DSH_HOME` (default `~/.dsh`), shared with the dsh CLI.

Both use the same config directory but a different profile: the official app runs on `profiles/desktop`, dsh desktop on `profiles/web`. Sessions and credentials are shared, while custom models, theme, language and plugin settings are kept separately — so they do not show up automatically when you switch. Since v0.1.31 the app lists what it can import at launch and asks first (it only adds, backs up before importing, and restores if dsh cannot read the result).

This also decides which features come "built in". Anything dsh web already has, dsh desktop has too — and so does the official desktop app, since it runs the same dsh web:

- The plugin system, including "creation mode" that builds plugins through conversation
- Scheduled and automated tasks
- Finishing all kinds of tasks (documents, spreadsheets, code, local file read/write, background runs)
- Terminal, the agent loop, sub-agents, and developer tools such as execution traces
- Experimental: agent teams, auto-authorization review, voice input

The following are what dsh desktop adds on top of the native window. Opening dsh web in a browser gives you none of these, and they are the main differences from the official desktop app:

- Tray session management and status badges
- Quick Ask and global shortcuts
- Right-click folder access and the `dsh-desktop://` protocol
- Keep-awake during runs
- A terminal with dsh on PATH
- Importing settings from the official desktop app
- AI repair (Beta): a failed start is diagnosed with your configured model — runs only when you click it, scrubs the report first, and backs up every change

Phone access needs its own sentence: since dsh 0.3, dsh web itself has a web remote connection (QR code, login link, device pairing), so connecting a phone is no longer exclusive to the desktop app. On top of that, dsh desktop offers three channels (LAN, Tailscale, Cloudflare), a connection portal, and pairing-code and device management.

It uses the system WebView (WebView2 on Windows, WebKit on macOS, WebKitGTK on Linux) rather than bundling a browser engine, which is why the installers are a few MB. The Linux AppImage bundles WebKit and is larger.

## Which one to pick

- You want the client made by DeepSeek itself: use the [official desktop app](https://www.deepseek.com/harness/).
- You want to choose a phone channel (LAN, Tailscale, Cloudflare), Quick Ask & global shortcuts, right-clicking folders to open workspaces, keep-awake, or care about installer size: use dsh desktop.

Both work alongside the `dsh` in your terminal. For more details, see [Shortcuts & Workspaces](../shortcuts/) and [Phone connection](../phone-connection/).
