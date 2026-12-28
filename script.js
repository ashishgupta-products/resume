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

  // Play 2-part intro (Part 1: video with its own audio; Part 2: audio + guided site tour)
  const playResumeBtn = document.getElementById("play-resume-btn");
  const heroPortraitImg = document.getElementById("hero-portrait-img");
  const heroIntroVideo = document.getElementById("hero-intro-video");
  const heroIntroAudio = document.getElementById("hero-intro-audio");
  const playBtnLabel = playResumeBtn ? playResumeBtn.querySelector("span") : null;
  let introPart = 1;
  let lastCueIndex = -1;
  let activeGuideEl = null;
  let isSeeking = false;
  let wakeLock = null;

  async function requestWakeLock() {
    if (!("wakeLock" in navigator) || wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => { wakeLock = null; });
    } catch (_) {}
  }

  function releaseWakeLock() {
    if (!wakeLock) return;
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && playResumeBtn && playResumeBtn.getAttribute("aria-pressed") === "true") {
      requestWakeLock();
    }
  });

  function activeMedia() {
    return introPart === 1 ? heroIntroVideo : heroIntroAudio;
  }

  const guideCursor = document.createElement("div");
  guideCursor.className = "audio-guide-cursor";
  guideCursor.setAttribute("aria-hidden", "true");
  document.body.appendChild(guideCursor);

  const captionPill = document.createElement("div");
  captionPill.className = "audio-caption-pill";
  captionPill.setAttribute("aria-live", "polite");
  document.body.appendChild(captionPill);

  const timelineBar = document.createElement("div");
  timelineBar.className = "audio-timeline-bar";
  timelineBar.innerHTML = `
    <button type="button" class="audio-tl-btn" id="audio-tl-toggle" aria-label="Pause audio">❚❚</button>
    <span class="audio-tl-part" id="audio-tl-part">Part 1</span>
    <div class="audio-jump-pills" aria-label="Jump to section">
      <button type="button" class="audio-jump-chip" data-jump="0">Exp</button>
      <button type="button" class="audio-jump-chip" data-jump="86">Projects</button>
      <button type="button" class="audio-jump-chip" data-jump="172">Cases</button>
      <button type="button" class="audio-jump-chip" data-jump="258">Skills</button>
    </div>
    <input type="range" class="audio-tl-range" id="audio-tl-range" min="0" max="100" value="0" step="0.1" aria-label="Audio timeline" />
    <span class="audio-tl-time" id="audio-tl-time">0:00 / 0:00</span>
    <button type="button" class="audio-tl-btn is-ghost" id="audio-tl-stop" aria-label="Stop audio">✕</button>
  `;
  document.body.appendChild(timelineBar);

  const tlToggle = document.getElementById("audio-tl-toggle");
  const tlPart = document.getElementById("audio-tl-part");
  const tlRange = document.getElementById("audio-tl-range");
  const tlTime = document.getElementById("audio-tl-time");
  const tlStop = document.getElementById("audio-tl-stop");

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function updateTimelineUI() {
    const media = activeMedia();
    if (!media || !tlRange || !tlTime || !tlPart || !tlToggle) return;
    const dur = media.duration || 0;
    const cur = media.currentTime || 0;
    tlPart.textContent = introPart === 1 ? "Part 1 · Intro" : "Part 2 · Tour";
    tlToggle.textContent = media.paused ? "▶" : "❚❚";
    if (!isSeeking) {
      tlRange.max = dur > 0 ? dur : 100;
      tlRange.value = cur;
    }
    tlTime.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
  }

  const PART2_CUES = [
    { time: 0, selector: "#experience .timeline-item:nth-child(1) .timeline-card", bullet: 0, caption: "PrepLadder (EdTech): Translating user feedback & bugs into PRDs." },
    { time: 15, selector: "#experience .timeline-item:nth-child(1) .timeline-card", bullet: 1, caption: "Recognized as Top Bug Hunter & optimized resolution workflows." },
    { time: 30, selector: "#experience .timeline-item:nth-child(2) .timeline-card", bullet: 0, caption: "Ionizer (Roblox Gaming): Forensic analysis for Trust & Safety." },
    { time: 41, selector: "#experience .timeline-item:nth-child(2) .timeline-card", bullet: 1, caption: "Streamlined account recovery & identity verification flows." },
    { time: 49, selector: "#experience .timeline-item:nth-child(3) .timeline-card", bullet: 0, caption: "GreedyGame Media: Reduced turnaround time by 20% across teams." },
    { time: 59, selector: "#experience .timeline-item:nth-child(3) .timeline-card", bullet: 1, caption: "Turned SDK & integration feedback into product improvements." },
    { time: 68, selector: "#experience .timeline-item:nth-child(4) .timeline-card", bullet: 0, caption: "Masai School: Identified 50+ high-potential hiring partners/month." },
    { time: 79, selector: "#experience .timeline-item:nth-child(4) .timeline-card", bullet: 1, caption: "Analyzed funnel conversion metrics to sharpen ICP targeting." },
    { time: 86, selector: "#projects", caption: "5 Live Web Products shipped end-to-end." },
    { time: 91, selector: "#projects .project-card:nth-child(1)", caption: "EarnByApps: Conversion & referral platform with Android app." },
    { time: 107, selector: "#projects .project-card:nth-child(2)", caption: "Jellykit: 560+ local browser tools across 23 languages." },
    { time: 126, selector: "#projects .project-card:nth-child(3)", caption: "Jobser: Direct job-hunting & outreach workspace." },
    { time: 146, selector: "#projects .project-card:nth-child(4)", caption: "IPO & Pre-IPO Intelligence: Fintech research platform." },
    { time: 158, selector: "#projects .project-card:nth-child(5)", caption: "GrandTest: Medical exam prep with live percentile rankings." },
    { time: 172, selector: "#case-studies", caption: "5 Product Management Case Studies." },
    { time: 179, selector: "#case-studies .case-card:nth-child(1)", caption: "Arani Marketplace: 6-phase PLM & Figma prototypes." },
    { time: 194, selector: "#case-studies .case-card:nth-child(2)", caption: "Amazon Music India: Product-led growth & retention roadmap." },
    { time: 208, selector: "#case-studies .case-card:nth-child(3)", caption: "WhatsApp Monetization: Subscription PRD & guardrail metrics." },
    { time: 221, selector: "#case-studies .case-card:nth-child(4)", caption: "LinkedIn Mentorship: 5-stage design thinking & prototypes." },
    { time: 236, selector: "#case-studies .case-card:nth-child(5)", caption: "Metaverse in Education: TAM/SAM/SOM & competitive benchmarking." },
    { time: 258, selector: "#skills", caption: "Skills: Product strategy, UX research, SQL & API workflows." },
    { time: 268, selector: "#tools", caption: "Tools: Figma, Jira, Notion, GA, Excel, Postman, GitHub, Vercel." },
    { time: 275, selector: "#education", caption: "B.Tech in Computer Science & Engineering (8.2 CGPA)." },
    { time: 281, selector: "#certifications", caption: "Certifications in Product Management, Digital Marketing & DSA." },
    { time: 292, selector: ".nav-resume-btn, #about", caption: "Download or view my resume right from this page." },
    { time: 296, selector: 'a[href^="mailto:"]', caption: "Let's connect over Email..." },
    { time: 297.5, selector: 'a[data-config-link="linkedin"]', caption: "LinkedIn..." },
    { time: 299, selector: 'a[data-config-link="whatsapp"]', caption: "or WhatsApp!" },
  ];

  let activeBulletEl = null;

  function clearGuideState() {
    lastCueIndex = -1;
    guideCursor.classList.remove("is-visible");
    captionPill.classList.remove("is-visible");
    if (activeGuideEl) {
      activeGuideEl.classList.remove("audio-guide-active");
      activeGuideEl = null;
    }
    if (activeBulletEl) {
      activeBulletEl.classList.remove("audio-bullet-active");
      activeBulletEl = null;
    }
  }

  function pointCursorAt(el, cue) {
    if (!el) return;
    if (activeGuideEl && activeGuideEl !== el) {
      activeGuideEl.classList.remove("audio-guide-active");
    }
    if (activeBulletEl) {
      activeBulletEl.classList.remove("audio-bullet-active");
      activeBulletEl = null;
    }
    activeGuideEl = el;
    el.classList.add("audio-guide-active");
    const expandBtn = el.querySelector(".timeline-expand-btn");
    if (expandBtn && expandBtn.getAttribute("aria-expanded") === "false") {
      expandBtn.click();
    }
    if (cue && typeof cue.bullet === "number") {
      const bullets = el.querySelectorAll(".bullet-list li");
      if (bullets[cue.bullet]) {
        activeBulletEl = bullets[cue.bullet];
        activeBulletEl.classList.add("audio-bullet-active");
      }
    }
    if (cue && cue.caption) {
      captionPill.textContent = cue.caption;
      captionPill.classList.add("is-visible");
    }
    el.scrollIntoView({ behavior: "smooth", block: "center" });

    window.setTimeout(() => {
      if (introPart !== 2) return;
      const rect = el.getBoundingClientRect();
      const x = Math.max(16, Math.min(window.innerWidth - 36, rect.left + Math.min(rect.width * 0.25, 80)));
      const y = Math.max(76, Math.min(window.innerHeight - 36, rect.top + Math.min(rect.height * 0.25, 48)));
      guideCursor.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
      guideCursor.classList.add("is-visible");
    }, 320);
  }

  function setPortraitVisible(visible) {
    if (!heroPortraitImg) return;
    heroPortraitImg.hidden = !visible;
    heroPortraitImg.style.display = visible ? "" : "none";
  }

  function setVideoVisible(visible) {
    if (!heroIntroVideo) return;
    heroIntroVideo.hidden = !visible;
    heroIntroVideo.style.display = visible ? "block" : "none";
  }

  function stopHeroIntro() {
    if (!playResumeBtn) return;
    if (heroIntroVideo) {
      heroIntroVideo.pause();
      heroIntroVideo.currentTime = 0;
    }
    if (heroIntroAudio) {
      heroIntroAudio.pause();
      heroIntroAudio.currentTime = 0;
    }
    introPart = 1;
    clearGuideState();
    releaseWakeLock();
    timelineBar.classList.remove("is-visible");
    setVideoVisible(false);
    setPortraitVisible(true);
    playResumeBtn.setAttribute("aria-pressed", "false");
    playResumeBtn.style.display = "";
    if (playBtnLabel) playBtnLabel.textContent = "Play";
    updateTimelineUI();
  }

  if (playResumeBtn && heroIntroVideo && heroIntroAudio) {
    playResumeBtn.addEventListener("click", () => {
      const isPlaying = playResumeBtn.getAttribute("aria-pressed") === "true";
      if (isPlaying) {
        stopHeroIntro();
        return;
      }
      introPart = 1;
      clearGuideState();
      setPortraitVisible(false);
      setVideoVisible(true);
      requestWakeLock();
      playResumeBtn.setAttribute("aria-pressed", "true");
      playResumeBtn.style.display = "none";
      if (playBtnLabel) playBtnLabel.textContent = "Stop";
      timelineBar.classList.add("is-visible");
      heroIntroVideo.play().catch(() => { });
      updateTimelineUI();
    });

    if (tlToggle) {
      tlToggle.addEventListener("click", () => {
        const media = activeMedia();
        if (!media) return;
        if (media.paused) {
          media.play().catch(() => { });
        } else {
          media.pause();
        }
        updateTimelineUI();
      });
    }

    if (tlStop) {
      tlStop.addEventListener("click", stopHeroIntro);
    }

    timelineBar.querySelectorAll(".audio-jump-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const jumpSec = Number(chip.getAttribute("data-jump")) || 0;
        if (introPart === 1) {
          heroIntroVideo.pause();
          introPart = 2;
          setVideoVisible(false);
          setPortraitVisible(true);
        }
        lastCueIndex = -1;
        heroIntroAudio.currentTime = jumpSec;
        heroIntroAudio.play().catch(() => {});
        updateTimelineUI();
      });
    });

    if (tlRange) {
      tlRange.addEventListener("pointerdown", () => { isSeeking = true; });
      tlRange.addEventListener("pointerup", () => { isSeeking = false; });
      tlRange.addEventListener("input", () => {
        const media = activeMedia();
        if (!media) return;
        media.currentTime = Number(tlRange.value) || 0;
        tlTime.textContent = `${fmtTime(media.currentTime)} / ${fmtTime(media.duration || 0)}`;
      });
      tlRange.addEventListener("change", () => {
        isSeeking = false;
        updateTimelineUI();
      });
    }

    [heroIntroVideo, heroIntroAudio].forEach((media) => {
      media.addEventListener("loadedmetadata", updateTimelineUI);
      media.addEventListener("play", updateTimelineUI);
      media.addEventListener("pause", updateTimelineUI);
    });

    heroIntroVideo.addEventListener("timeupdate", updateTimelineUI);

    heroIntroVideo.addEventListener("ended", () => {
      introPart = 2;
      lastCueIndex = 0;
      setVideoVisible(false);
      setPortraitVisible(true);
      const firstTarget = document.querySelector(PART2_CUES[0].selector);
      pointCursorAt(firstTarget, PART2_CUES[0]);
      heroIntroAudio.currentTime = 0;
      heroIntroAudio.play().catch(() => { });
      updateTimelineUI();
    });

    heroIntroAudio.addEventListener("timeupdate", () => {
      updateTimelineUI();
      if (introPart !== 2) return;
      const t = heroIntroAudio.currentTime;
      let idx = -1;
      for (let i = 0; i < PART2_CUES.length; i++) {
        if (t >= PART2_CUES[i].time) idx = i;
      }
      if (idx !== -1 && idx !== lastCueIndex) {
        lastCueIndex = idx;
        const cue = PART2_CUES[idx];
        const target = document.querySelector(cue.selector);
        pointCursorAt(target, cue);
      }
    });

    heroIntroAudio.addEventListener("ended", stopHeroIntro);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) closeModal();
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
