(() => {
  const config = window.PORTFOLIO_CONFIG || { links: {} };
  const data = window.PORTFOLIO_DATA || { caseStudies: {} };
  const studies = data.caseStudies || {};

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id") || "arani";
  const current = studies[requestedId] || studies.arani;

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  if (!current) return;

  document.title = `${current.title} — Case Study | Ashish Gupta`;
  document.getElementById("case-eyebrow").textContent = current.eyebrow;
  document.getElementById("case-title").textContent = current.title;
  document.getElementById("case-summary").textContent = current.summary;

  // Bind Google Drive deck links
  const deckUrl = config.links && config.links[current.linkKey];
  ["case-deck-top", "case-deck-bottom"].forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.textContent = current.linkLabel || "Open Full Case Deck ↗";
    if (deckUrl) {
      btn.setAttribute("href", deckUrl);
    } else {
      btn.setAttribute("href", "#");
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("Deck URL not configured yet — add it in config.js");
      });
    }
  });

  // Render metadata grid
  const metaContainer = document.getElementById("case-meta");
  if (metaContainer && Array.isArray(current.meta)) {
    metaContainer.innerHTML = "";
    current.meta.forEach((m) => {
      const cell = document.createElement("div");
      cell.className = "modal-meta-item";
      const lbl = document.createElement("span");
      lbl.className = "modal-meta-label";
      lbl.textContent = m.label;
      const val = document.createElement("span");
      val.className = "modal-meta-val";
      val.textContent = m.value;
      cell.append(lbl, val);
      metaContainer.appendChild(cell);
    });
  }

  // Render execution bullets
  const highlightsEl = document.getElementById("case-highlights");
  if (highlightsEl && Array.isArray(current.highlights)) {
    highlightsEl.innerHTML = "";
    current.highlights.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      highlightsEl.appendChild(li);
    });
  }

  // Render capabilities pills
  const capsEl = document.getElementById("case-capabilities");
  if (capsEl && Array.isArray(current.capabilities)) {
    capsEl.innerHTML = "";
    current.capabilities.forEach((cap) => {
      const pill = document.createElement("span");
      pill.className = "skill-pill";
      pill.textContent = cap;
      capsEl.appendChild(pill);
    });
  }

  // Render other case studies cards
  const otherEl = document.getElementById("other-cases");
  if (otherEl) {
    otherEl.innerHTML = "";
    Object.values(studies)
      .filter((item) => item.id !== current.id)
      .forEach((item) => {
        const card = document.createElement("a");
        card.href = `case-study.html?id=${encodeURIComponent(item.id)}`;
        card.className = "card case-card compact-card";

        const top = document.createElement("div");
        top.className = "case-compact-top";

        const idx = document.createElement("span");
        idx.className = "case-index";
        idx.textContent = item.index;

        const meta = document.createElement("div");
        meta.className = "card-meta";
        (item.tags || []).forEach((tagText) => {
          const tag = document.createElement("span");
          tag.className = "tag";
          tag.textContent = tagText;
          meta.appendChild(tag);
        });
        top.append(idx, meta);

        const title = document.createElement("h3");
        title.className = "card-title";
        title.textContent = item.title;

        const sub = document.createElement("p");
        sub.className = "compact-card-sub";
        sub.textContent = item.shortDesc;

        const cta = document.createElement("span");
        cta.className = "compact-card-cta";
        cta.innerHTML = 'Open Case Study <span class="cta-arrow" aria-hidden="true">→</span>';

        card.append(top, title, sub, cta);
        otherEl.appendChild(card);
      });
  }
})();
