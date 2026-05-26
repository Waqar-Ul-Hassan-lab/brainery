# Brainery Extension

Manifest V3 browser extension for Chrome / Edge / Brave / Arc.

## Features
- One-click save of the current tab to your local second brain
- Tags + notes per save
- ⌘⇧S to save · ⌘⇧K to open the recall overlay on any page
- Context menu: right-click a page, selection, or link → "Save page to Brainery"
- All data stored locally via `chrome.storage.local`

## Install (unpacked)
1. Download and unzip `brainery-extension.zip` (or use this folder directly)
2. Open `chrome://extensions`
3. Toggle **Developer mode** (top-right)
4. Click **Load unpacked** and select this folder

## Files
- `manifest.json` — MV3 manifest, permissions, commands
- `background.js` — service worker (save/search/context menu)
- `popup.html|css|js` — toolbar popup UI
- `content.js|css` — in-page ⌘⇧K recall overlay
- `icon.png` — toolbar icon
