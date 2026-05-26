const $ = (id) => document.getElementById(id);

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function getSaves() {
  const { brainery_saves = [] } = await chrome.storage.local.get("brainery_saves");
  return brainery_saves;
}

async function setSaves(saves) {
  await chrome.storage.local.set({ brainery_saves: saves });
}

async function init() {
  const tab = await getActiveTab();
  $("tab-title").textContent = tab?.title || "—";
  $("tab-url").textContent = tab?.url || "—";

  $("save").addEventListener("click", async () => {
    const saves = await getSaves();
    const entry = {
      id: crypto.randomUUID(),
      title: tab.title,
      url: tab.url,
      favicon: tab.favIconUrl || "",
      note: $("note").value.trim(),
      tags: $("tags").value.split(",").map((t) => t.trim()).filter(Boolean),
      savedAt: Date.now(),
    };
    saves.unshift(entry);
    await setSaves(saves);
    const btn = $("save");
    btn.textContent = "✓ Saved to Brainery";
    btn.classList.add("saved");
    $("status").textContent = `${saves.length} saved`;
    setTimeout(() => {
      btn.textContent = "Save to Brainery";
      btn.classList.remove("saved");
    }, 1500);
    renderResults($("q").value);
  });

  $("q").addEventListener("input", (e) => renderResults(e.target.value));
  $("open-all").addEventListener("click", (e) => {
    e.preventDefault();
    chrome.tabs.create({ url: chrome.runtime.getURL("popup.html") + "?view=all" });
  });

  const saves = await getSaves();
  $("status").textContent = `${saves.length} saved`;
  renderResults("");
}

async function renderResults(q) {
  const saves = await getSaves();
  const term = q.trim().toLowerCase();
  const list = !term
    ? saves.slice(0, 6)
    : saves
        .map((s) => ({ s, score: scoreEntry(s, term) }))
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
        .map((r) => r.s);

  const ul = $("results");
  ul.innerHTML = "";
  for (const s of list) {
    const li = document.createElement("li");
    li.innerHTML = `<div class="t"></div><div class="u"></div>`;
    li.querySelector(".t").textContent = s.title || s.url;
    li.querySelector(".u").textContent = s.url;
    li.addEventListener("click", () => chrome.tabs.create({ url: s.url }));
    ul.appendChild(li);
  }
}

function scoreEntry(s, term) {
  const hay = `${s.title} ${s.url} ${s.note} ${(s.tags || []).join(" ")}`.toLowerCase();
  if (!hay.includes(term[0])) return 0;
  let score = 0;
  for (const word of term.split(/\s+/)) {
    if (!word) continue;
    if (hay.includes(word)) score += 2;
    if (s.title?.toLowerCase().includes(word)) score += 3;
    if ((s.tags || []).some((t) => t.toLowerCase().includes(word))) score += 4;
  }
  return score;
}

init();
