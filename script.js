(() => {
  const config = window.PORTFOLIO_CONFIG || { email: "aashish.gupta.mails@gmail.com", links: {} };
  const portfolioData = window.PORTFOLIO_DATA || { projects: {}, caseStudies: {} };
  const DETAIL_ITEMS = {
    ...(portfolioData.projects || {}),
    ...(portfolioData.caseStudies || {}),
  };

  // Toast helper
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

  // Hydrate external links from PORTFOLIO_CONFIG
  document.querySelectorAll("[data-config-link]").forEach((anchor) => {
    const key = anchor.getAttribute("data-config-link");
    const url = config.links && config.links[key];

    if (url) {
      anchor.setAttribute("href", url);
      anchor.removeAttribute("data-unlinked");
    } else {
      anchor.setAttribute("href", "#");
      anchor.setAttribute("data-unlinked", "true");
      anchor.addEventListener("click", (event) => {
        event.preventDefault();
        showToast("URL not configured yet — add it in config.js");
      });
    }
  });

  // Footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function setMobileNav(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileNav(!isExpanded);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileNav(false));
    });
  }

  // Scroll reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Active nav highlighting
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  }

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
          setActiveNav(sections[sections.length - 1].getAttribute("id"));
          return;
        }
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActiveNav(entry.target.getAttribute("id"));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));

    window.addEventListener(
      "scroll",
      () => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
          setActiveNav(sections[sections.length - 1].getAttribute("id"));
        }
      },
      { passive: true }
    );
  }

  // Copy-to-clipboard buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = "Copied";
        showToast(`Copied ${value}`);
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        showToast("Copy failed — please copy manually");
      }
    });
  });

  // Detail modal
  const modal = document.getElementById("detail-modal");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");
  const modalClose = document.getElementById("modal-close");
  let lastFocusedEl = null;

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openModal(itemKey) {
    const item = DETAIL_ITEMS[itemKey];
    if (!item || !modal) return;

    lastFocusedEl = document.activeElement;
    modalEyebrow.textContent = item.eyebrow;
    modalTitle.textContent = item.title;

    modalBody.innerHTML = "";

    const summarySection = document.createElement("div");
    summarySection.className = "modal-section";
    const summaryHeading = document.createElement("h4");
    summaryHeading.textContent = "Overview";
    const summaryPara = document.createElement("p");
    summaryPara.textContent = item.summary;
    summarySection.append(summaryHeading, summaryPara);

    const highlightsSection = document.createElement("div");
    highlightsSection.className = "modal-section";
    const highlightsHeading = document.createElement("h4");
    highlightsHeading.textContent = "Key Execution & Outcomes";
    const list = document.createElement("ul");
    list.className = "bullet-list";
    item.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      list.appendChild(li);
    });
    highlightsSection.append(highlightsHeading, list);

    const capsSection = document.createElement("div");
    capsSection.className = "modal-section";
    const capsHeading = document.createElement("h4");
    capsHeading.textContent = "Focus Areas";
    const pillWrap = document.createElement("div");
    pillWrap.className = "pill-wrap";
    item.capabilities.forEach((cap) => {
      const pill = document.createElement("span");
      pill.className = "skill-pill";
      pill.textContent = cap;
      pillWrap.appendChild(pill);
    });
    capsSection.append(capsHeading, pillWrap);

    modalBody.append(summarySection);

    if (Array.isArray(item.meta) && item.meta.length) {
      const metaGrid = document.createElement("div");
      metaGrid.className = "modal-meta-grid";
      item.meta.forEach((m) => {
        const cell = document.createElement("div");
        cell.className = "modal-meta-item";
        const lbl = document.createElement("span");
        lbl.className = "modal-meta-label";
        lbl.textContent = m.label;
        const val = document.createElement("span");
        val.className = "modal-meta-val";
        val.textContent = m.value;
        cell.append(lbl, val);
        metaGrid.appendChild(cell);
      });
      modalBody.appendChild(metaGrid);
    }

    modalBody.append(highlightsSection, capsSection);

    modalFooter.innerHTML = "";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-secondary btn-sm";
    closeBtn.textContent = "Close";
    closeBtn.addEventListener("click", closeModal);
    modalFooter.appendChild(closeBtn);

    const extUrl = config.links && config.links[item.linkKey];
    if (extUrl) {
      const extLink = document.createElement("a");
      extLink.href = extUrl;
      extLink.target = "_blank";
      extLink.rel = "noopener noreferrer";
      extLink.className = "btn btn-primary btn-sm";
      extLink.textContent = item.linkLabel;
      modalFooter.appendChild(extLink);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  document.querySelectorAll("[data-modal-target]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      openModal(trigger.getAttribute("data-modal-target"));
    });

    if (trigger.tagName !== "BUTTON") {
      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          if (document.activeElement && document.activeElement.tagName === "A") return;
          event.preventDefault();
          openModal(trigger.getAttribute("data-modal-target"));
        }
      });
    }
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  // Play Resume audio intro modal
  const playResumeBtn = document.getElementById("play-resume-btn");
  const introModal = document.getElementById("intro-player-modal");
  const introModalClose = document.getElementById("intro-modal-close");
  const introAudio = document.getElementById("intro-audio");

  function closeIntroModal() {
    if (!introModal) return;
    if (introAudio) {
      introAudio.pause();
      introAudio.currentTime = 0;
    }
    introModal.hidden = true;
    document.body.style.overflow = "";
    if (playResumeBtn) playResumeBtn.focus();
  }

  if (playResumeBtn && introModal) {
    playResumeBtn.addEventListener("click", () => {
      introModal.hidden = false;
      document.body.style.overflow = "hidden";
      if (introAudio) {
        introAudio.play().catch(() => {});
      }
      if (introModalClose) introModalClose.focus();
    });
  }

  if (introModalClose) {
    introModalClose.addEventListener("click", closeIntroModal);
  }

  if (introModal) {
    introModal.addEventListener("click", (event) => {
      if (event.target === introModal) closeIntroModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) closeModal();
      if (introModal && !introModal.hidden) closeIntroModal();
      setMobileNav(false);
    }
  });

  // Expandable Work Experience bullet lists (collapsed directly under company header)
  document.querySelectorAll(".timeline-card .bullet-list").forEach((list) => {
    const items = Array.from(list.children).filter((el) => el.tagName === "LI");
    if (!items.length) return;

    list.classList.add("timeline-list-collapsed");

    const card = list.closest(".timeline-card");
    let toggleBtn = card ? card.querySelector(".timeline-expand-btn") : list.nextElementSibling;
    if (!toggleBtn || !toggleBtn.classList.contains("timeline-expand-btn")) {
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "timeline-expand-btn";
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "Read more";
      list.insertAdjacentElement("afterend", toggleBtn);
    }

    toggleBtn.addEventListener("click", () => {
      const isCollapsed = list.classList.toggle("timeline-list-collapsed");
      const expanded = !isCollapsed;
      toggleBtn.setAttribute("aria-expanded", String(expanded));
      toggleBtn.textContent = expanded ? "Show less" : "Read more";
    });
  });

  // Hybrid project card preview toggle (instant screenshot <-> scaled live iframe)
  const LIVE_FRAME_WIDTH = 1280;
  const LIVE_LOAD_TIMEOUT_MS = 8000;

  function scaleLivePreview(viewport) {
    const iframe = viewport.querySelector(".project-preview-iframe");
    if (!iframe) return;
    const scale = viewport.clientWidth / LIVE_FRAME_WIDTH;
    iframe.style.transform = `scale(${scale})`;
  }

  document.querySelectorAll(".project-preview-frame").forEach((card) => {
    const liveBtn = card.querySelector(".preview-live-btn");
    const viewport = card.querySelector(".project-preview-viewport");
    const shotLink = card.querySelector(".project-preview-shot-link");
    const labelEl = liveBtn ? liveBtn.querySelector(".live-btn-label") : null;
    if (!liveBtn || !viewport || !shotLink) return;

    const liveUrl = liveBtn.getAttribute("data-live-url");
    const liveTitle = liveBtn.getAttribute("data-live-title") || "Live website preview";
    let iframe = null;
    let loadingEl = null;
    let fallbackEl = null;
    let liveBarEl = null;
    let loadTimer = null;
    let hasFailed = false;

    function clearLoadTimer() {
      if (loadTimer !== null) {
        window.clearTimeout(loadTimer);
        loadTimer = null;
      }
    }

    function showStaticView() {
      clearLoadTimer();
      liveBtn.setAttribute("aria-pressed", "false");
      if (labelEl) labelEl.textContent = "Live";
      if (iframe) iframe.hidden = true;
      if (loadingEl) loadingEl.hidden = true;
      if (fallbackEl) fallbackEl.hidden = true;
      if (liveBarEl) liveBarEl.hidden = true;
      shotLink.hidden = false;
    }

    function showFallback() {
      clearLoadTimer();
      hasFailed = true;
      if (loadingEl) loadingEl.hidden = true;
      if (liveBarEl) liveBarEl.hidden = true;
      if (iframe) iframe.hidden = true;
      if (fallbackEl) fallbackEl.hidden = false;
    }

    function startLoadTimer() {
      clearLoadTimer();
      loadTimer = window.setTimeout(() => {
        showFallback();
      }, LIVE_LOAD_TIMEOUT_MS);
    }

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => scaleLivePreview(viewport));
      ro.observe(viewport);
    } else {
      window.addEventListener("resize", () => scaleLivePreview(viewport));
    }

    liveBtn.addEventListener("click", () => {
      const isActive = liveBtn.getAttribute("aria-pressed") === "true";

      if (isActive) {
        showStaticView();
        return;
      }

      liveBtn.setAttribute("aria-pressed", "true");
      if (labelEl) labelEl.textContent = "Static";
      shotLink.hidden = true;

      if (!iframe) {
        loadingEl = document.createElement("div");
        loadingEl.className = "project-preview-loading";
        loadingEl.textContent = "Loading live site...";

        fallbackEl = document.createElement("div");
        fallbackEl.className = "project-preview-fallback";
        fallbackEl.hidden = true;

        const fallbackMsg = document.createElement("p");
        fallbackMsg.className = "project-preview-fallback-msg";
        fallbackMsg.textContent = "Live preview couldn't load inside this browser or WebView.";

        const fallbackActions = document.createElement("div");
        fallbackActions.className = "project-preview-fallback-actions";

        const openLink = document.createElement("a");
        openLink.className = "project-preview-action-btn primary";
        openLink.href = liveUrl;
        openLink.target = "_blank";
        openLink.rel = "noopener noreferrer";
        openLink.textContent = "Open live site ↗";

        const backBtn = document.createElement("button");
        backBtn.type = "button";
        backBtn.className = "project-preview-action-btn";
        backBtn.textContent = "View screenshot";
        backBtn.addEventListener("click", showStaticView);

        fallbackActions.append(openLink, backBtn);
        fallbackEl.append(fallbackMsg, fallbackActions);

        // Always accessible in Live mode because WebViews may fire `load` on error pages
        liveBarEl = document.createElement("a");
        liveBarEl.className = "project-preview-live-bar";
        liveBarEl.href = liveUrl;
        liveBarEl.target = "_blank";
        liveBarEl.rel = "noopener noreferrer";
        liveBarEl.hidden = true;
        liveBarEl.textContent = "Open live site ↗";

        iframe = document.createElement("iframe");
        iframe.className = "project-preview-iframe";
        iframe.title = liveTitle;
        iframe.loading = "eager";
        iframe.addEventListener("load", () => {
          clearLoadTimer();
          if (loadingEl) loadingEl.hidden = true;
          if (!hasFailed && liveBtn.getAttribute("aria-pressed") === "true") {
            if (liveBarEl) liveBarEl.hidden = false;
          }
        });
        iframe.addEventListener("error", showFallback);
        iframe.src = liveUrl;

        viewport.append(loadingEl, fallbackEl, liveBarEl, iframe);
        startLoadTimer();
      } else if (hasFailed) {
        hasFailed = false;
        fallbackEl.hidden = true;
        loadingEl.hidden = false;
        liveBarEl.hidden = true;
        iframe.hidden = false;
        iframe.src = liveUrl;
        startLoadTimer();
      } else {
        iframe.hidden = false;
        if (loadingEl && loadingEl.hidden && liveBarEl) {
          liveBarEl.hidden = false;
        }
      }

      scaleLivePreview(viewport);
    });
  });

  // Skills category filter tabs
  const skillTabs = Array.from(document.querySelectorAll(".skills-filter-tab"));
  const skillsGrid = document.getElementById("skills-grid");
  const skillGroups = skillsGrid ? Array.from(skillsGrid.querySelectorAll(".skills-group-card")) : [];

  function setSkillFilter(filterKey, focusTab = false) {
    if (!skillsGrid || !skillTabs.length) return;

    skillTabs.forEach((tab) => {
      const isSelected = tab.getAttribute("data-skill-filter") === filterKey;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
      if (isSelected) {
        tab.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
        if (focusTab) tab.focus();
      }
    });

    skillsGrid.classList.toggle("is-filtered", filterKey !== "all");

    skillGroups.forEach((group) => {
      const matches = filterKey === "all" || group.getAttribute("data-skill-category") === filterKey;
      group.classList.remove("is-entering");
      group.hidden = !matches;
      if (matches) {
        void group.offsetWidth;
        group.classList.add("is-entering");
      }
    });
  }

  skillTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      setSkillFilter(tab.getAttribute("data-skill-filter") || "all");
    });

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const nextTab = skillTabs[(index + delta + skillTabs.length) % skillTabs.length];
      setSkillFilter(nextTab.getAttribute("data-skill-filter") || "all", true);
    });
  });

  // Floating Back to Top visibility & smooth scroll (sticky header safe)
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    const syncBackToTop = () => {
      backToTopBtn.hidden = window.scrollY < 360;
    };
    syncBackToTop();
    window.addEventListener("scroll", syncBackToTop, { passive: true });
  }

  document.querySelectorAll('a[href="#top"]').forEach((topLink) => {
    topLink.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
})();
