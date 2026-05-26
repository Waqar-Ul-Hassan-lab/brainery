// Brainery in-page recall overlay (⌘⇧K)
(function () {
  if (window.__brainery_loaded) return;
  window.__brainery_loaded = true;

  let overlay = null;

  function open() {
    if (overlay) return close();
    overlay = document.createElement("div");
    overlay.id = "brainery-overlay";
    overlay.innerHTML = `
      <div class="brainery-card" role="dialog" aria-label="Brainery recall">
        <input id="brainery-q" placeholder="ask your brain…" autocomplete="off" />
        <ul id="brainery-results"></ul>
        <div class="brainery-hint">esc to close</div>
      </div>
    `;
    document.documentElement.appendChild(overlay);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
    const input = overlay.querySelector("#brainery-q");
    input.addEventListener("input", search);
    input.focus();
    search();
  }

  function close() {
    overlay?.remove();
    overlay = null;
  }

  function search() {
    const q = overlay.querySelector("#brainery-q").value;
    chrome.runtime.sendMessage({ type: "BRAINERY_SEARCH", q }, (resp) => {
      const ul = overlay?.querySelector("#brainery-results");
      if (!ul || !resp) return;
      ul.innerHTML = "";
      for (const s of resp.results || []) {
        const li = document.createElement("li");
        const t = document.createElement("div"); t.className = "t"; t.textContent = s.title || s.url;
        const u = document.createElement("div"); u.className = "u"; u.textContent = s.url;
        li.append(t, u);
        li.addEventListener("click", () => { window.open(s.url, "_blank"); close(); });
        ul.appendChild(li);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay) close();
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "k") {
      e.preventDefault(); open();
    }
  });

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg?.type === "BRAINERY_OPEN_RECALL") open();
  });
})();
