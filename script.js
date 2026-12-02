(() => {
  const config = window.PORTFOLIO_CONFIG || { email: "aashish.gupta.mails@gmail.com", links: {} };

  const DETAIL_ITEMS = {
    earnbyapps: {
      eyebrow: "Live Web Product",
      title: "EarnByApps.com",
      linkKey: "earnByApps",
      linkLabel: "Visit EarnByApps.com ↗",
      summary:
        "End-to-end reward and user engagement platform engineered with a focus on onboarding conversion, automated payout workflows, and reliable peak-traffic performance.",
      highlights: [
        "Designed and implemented end-to-end features like user onboarding and automated payout tracking to drive growth and retention.",
        "Integrated third-party APIs to streamline reward distribution and real-time user activity monitoring.",
        "Optimized database queries to improve platform response time during peak traffic periods.",
      ],
      capabilities: ["User Onboarding", "Automated Payouts", "Third-Party API Integration", "SQL & Query Optimization"],
    },
    ipopreipo: {
      eyebrow: "Active Product Build",
      title: "IPO & Pre-IPO Intelligence Platform",
      linkKey: "ipopreipo",
      linkLabel: "Open ipopreipo.vercel.app ↗",
      summary:
        "Real-time IPO intelligence platform consolidating broker research, market news, and regulatory filing extraction to support faster pre-IPO asset analysis.",
      highlights: [
        "Developing a real-time IPO intelligence platform with integrated broker research and news tracking.",
        "Building financial tool specifications to simplify investor decision-making and pre-IPO asset analysis.",
        "Implementing automated data extraction from regulatory filings for real-time valuation updates.",
      ],
      capabilities: ["Product Specifications", "FinTech Workflows", "Automated Data Extraction", "Real-Time Intelligence"],
    },
    grandtest: {
      eyebrow: "Live Web Product",
      title: "GrandTest — Mock Tests & Live Rankings",
      linkKey: "grandtest",
      linkLabel: "Open grandtestt.vercel.app ↗",
      summary:
        "Full-featured exam preparation and cohort testing platform covering 704 national and state exam portals, PDF/DOCX test authoring, and timed 1v1 peer challenges.",
      highlights: [
        "Built a realistic CBT simulator supporting 704 exam portals (NEET-PG, SSC CGL, IBPS PO, UPSC CSE, JEE Main, etc.) with authentic timers, question palettes, mark-for-review flags, and exact negative marking rules (+4/−1, +2/−0.50, +1/−0.33).",
        "Created an educator workflow to import 200-question PDF or DOCX sheets with diagram paste support, automatic answer key checks, and shareable test codes.",
        "Delivered instant percentile rankings with speed tie-breakers, server-side answer key protection until submission, auto-saved responses, and 5-question 1v1 drills.",
      ],
      capabilities: ["704 Exam Portals", "PDF/DOCX Ingestion", "CBT & Marking Engine", "Live Percentile Rankings", "1v1 Peer Drills"],
    },
    arani: {
      eyebrow: "PM Case Study · 01",
      title: "Arani Marketplace",
      linkKey: "araniCaseStudy",
      linkLabel: "Open Full Case Study ↗",
      summary:
        "A handmade marketplace product strategy grounded in end-to-end Product Lifecycle Management (PLM), user research, and low-fidelity wireframing.",
      highlights: [
        "Executed a full 6-phase Product Lifecycle Management (PLM) process including comprehensive user research.",
        "Developed a user-centric handmade marketplace strategy supported by low-fidelity Figma prototypes.",
      ],
      capabilities: ["6-Phase PLM", "User Research", "Marketplace Strategy", "Figma Prototyping"],
    },
    "amazon-music": {
      eyebrow: "PM Case Study · 02",
      title: "Amazon Music Strategy",
      linkKey: "amazonMusicCaseStudy",
      linkLabel: "Open Full Case Study ↗",
      summary:
        "Product-Led Growth (PLG) strategy and roadmap focused on acquisition and retention levers within the Indian music streaming landscape.",
      highlights: [
        "Designed a Product-Led Growth (PLG) strategy and roadmap using in-depth market analysis.",
        "Identified high-impact acquisition and retention levers tailored for the Indian music streaming market.",
      ],
      capabilities: ["Product-Led Growth", "Market Analysis", "Acquisition & Retention", "Roadmap Planning"],
    },
    whatsapp: {
      eyebrow: "PM Case Study · 03",
      title: "WhatsApp Monetization",
      linkKey: "whatsappCaseStudy",
      linkLabel: "Open Full Case Study ↗",
      summary:
        "Strategic monetization roadmap exploring sustainable subscription models and measurable success metrics without compromising user sentiment.",
      highlights: [
        "Formulated a strategic monetization roadmap incorporating sustainable subscription models.",
        "Defined key success metrics while balancing revenue generation goals with positive user sentiment.",
      ],
      capabilities: ["Monetization Strategy", "Subscription Models", "Success Metrics", "User Sentiment Balance"],
    },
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
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Active nav highlighting
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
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

    modalBody.append(summarySection, highlightsSection, capsSection);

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
    trigger.addEventListener("click", () => {
      openModal(trigger.getAttribute("data-modal-target"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) closeModal();
      setMobileNav(false);
    }
  });

  // Contact form mailto composer
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const subject = document.getElementById("sender-subject").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      const mailSubject = encodeURIComponent(`[Portfolio] ${subject} — ${name}`);
      const mailBody = encodeURIComponent(`Hi Ashish,\n\n${message}\n\nBest regards,\n${name}`);
      window.location.href = `mailto:${config.email}?subject=${mailSubject}&body=${mailBody}`;
      showToast("Opening your email client...");
    });
  }
})();
