// Brainery background service worker
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "brainery-save-page",
    title: "Save page to Brainery",
    contexts: ["page", "selection", "link"],
  });
});

async function saveTab(tab, extra = {}) {
  const { brainery_saves = [] } = await chrome.storage.local.get("brainery_saves");
  brainery_saves.unshift({
    id: crypto.randomUUID(),
    title: tab.title,
    url: extra.url || tab.url,
    favicon: tab.favIconUrl || "",
    note: extra.note || "",
    tags: extra.tags || [],
    savedAt: Date.now(),
  });
  await chrome.storage.local.set({ brainery_saves });
  chrome.action.setBadgeText({ text: String(brainery_saves.length) });
  chrome.action.setBadgeBackgroundColor({ color: "#5db8ff" });
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "brainery-save-page" && tab) {
    await saveTab(tab, { url: info.linkUrl || tab.url, note: info.selectionText || "" });
  }
});

chrome.commands.onCommand.addListener(async (command) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) return;
  if (command === "save-page") await saveTab(tab);
  if (command === "open-recall") {
    chrome.tabs.sendMessage(tab.id, { type: "BRAINERY_OPEN_RECALL" });
  }
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg?.type === "BRAINERY_SEARCH") {
    chrome.storage.local.get("brainery_saves").then(({ brainery_saves = [] }) => {
      const term = (msg.q || "").toLowerCase();
      const results = !term
        ? brainery_saves.slice(0, 8)
        : brainery_saves
            .filter((s) =>
              `${s.title} ${s.url} ${s.note} ${(s.tags || []).join(" ")}`
                .toLowerCase()
                .includes(term)
            )
            .slice(0, 8);
      sendResponse({ results });
    });
    return true;
  }
});
