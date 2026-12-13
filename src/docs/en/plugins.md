---
title: Plugins
headTitle: "DeepSeek Harness Desktop Plugins: Setup Guide"
description: How plugins work in dsh desktop, from one-click presets (including DSH Market) to local folders and .tgz archives, update notices, Safe Mode for ruling out a plugin that is misbehaving, and AI repair (Beta) for a failed start.
order: 4
---

The desktop app does not modify a single line of dsh. Every desktop capability ships as a plugin — remove them and you are back to plain dsh.

## Install and manage

The plugin management panel supports multiple installation sources (the panel is split into Installed / Available / Updates tabs, with search on top):

- **Presets & Marketplace**: Install in one click from curated presets (which include [DSH Market](https://dshmarket.com) itself), then open the market inside dsh to browse, search and install community plugins.
- **Local folders & archives**: Click “Folder…” or “.tgz…” to select local files via the system picker. Folders install as `link:` references to the folder itself, so edits take effect after the next dsh restart — ideal for local plugin authoring and testing; a `.tgz` is unpacked and recorded as a `file:` path, so keep the archive where it is (a reinstall reads it again).
- **Package specifier**: Enter an npm package name or a GitHub repo directly (e.g. `github:owner/repo`).

## Update notifications

The app checks for plugin updates in the background on launch and when visiting the plugin panel. When updates are found, a red dot appears on the titlebar menu button and on the “Plugins…” row inside the menu; the panel has an “Updates” tab, a count with “Update all” above the list, and an “Update to x.x.x” button on each row.

## Safe Mode

Plugins load before dsh web binds its port. If one crashes and the app stalls on the loading page, the loading page offers “Start without plugins”: user plugins are set aside, the app starts cleanly, and you can uninstall the culprit from the panel. “Reload plugins” in the menu puts the rest back.

## AI repair (Beta)

Startup trouble is not always a plugin, and you no longer have to read the logs yourself. The error page carries an “AI repair (Beta)” card: click it and a diagnostic report goes to your configured model (or another one you choose on the card), which explains what is likely broken and how to fix it.

- **It appears only on the error page and runs only when you click it.** It never runs in the background or uploads anything from a clean start.
- **The report is cleaned first.** Known secrets such as API keys and tokens are stripped before it is sent.
- **Every file change is announced and can be undone.** By default it only diagnoses and suggests; asking it to actually edit files prompts once more, backs each file up beforehand, and can be rolled back.
- It is a Beta feature, and the model's advice is not always right — read what it is about to do before confirming anything that deletes files or edits config.

## Terminal with dsh on PATH

Menu → Open Terminal opens your terminal app with the app's own Node and dsh first on PATH — handy for debugging. It does not edit your shell config or the global PATH.

## github: plugins blocked during install

pnpm blocks build scripts from git sources by default. If installing a `github:` plugin errors out, follow the panel’s prompt and allow that package in this file:

```text
$DSH_HOME/profiles/web/pnpm-workspace.yaml
```
