(function () {
  /* Mobile menu toggle */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", open ? "false" : "true");
      menuToggle.textContent = open ? "Menu" : "Close";
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
        mobileNav.hidden = true;
      });
    });
  }

  /* 0. Interactive hero phone booking preview */
  const heroDays = document.querySelectorAll(".cal-btn");
  const heroSlots = document.querySelectorAll(".phone-slot");
  const heroDateLabel = document.getElementById("hero-date-label");
  const heroMeta = document.getElementById("hero-booking-meta");
  let heroSlotTime = "1:00 PM";

  heroDays.forEach(function (btn) {
    btn.addEventListener("click", function () {
      heroDays.forEach(function (b) {
        const isCurrent = b === btn;
        b.classList.toggle("is-selected", isCurrent);
        b.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });
      if (heroDateLabel) {
        heroDateLabel.textContent = btn.getAttribute("data-hero-day") || "Thursday 24 December";
      }
    });
  });

  heroSlots.forEach(function (btn) {
    btn.addEventListener("click", function () {
      heroSlotTime = btn.getAttribute("data-hero-slot") || "1:00 PM";
      heroSlots.forEach(function (b) {
        const isCurrent = b === btn;
        b.classList.toggle("is-selected", isCurrent);
        b.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });
      if (heroMeta) {
        heroMeta.textContent = "Bridal Glam, wedding day (3h) — " + heroSlotTime;
      }
    });
  });

  /* 1. Interactive booking slot preview */
  const dayTabs = document.querySelectorAll(".day-tab");
  const slotButtons = document.querySelectorAll(".slot-choice");
  const slotStatus = document.getElementById("slot-status-text");
  const slotsByDay = {
    Thu: ["1:00 PM", "1:15 PM", "2:00 PM", "3:30 PM"],
    Fri: ["9:30 AM", "11:00 AM", "1:00 PM", "4:00 PM"],
    Sat: ["10:00 AM", "11:30 AM", "1:30 PM", "3:00 PM"]
  };
  let activeDay = "Thu";
  let activeTime = "1:15 PM";

  function updateSlotStatus() {
    if (slotStatus) {
      slotStatus.textContent = activeDay + " at " + activeTime + " — booked without a single DM.";
    }
  }

  dayTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const day = tab.getAttribute("data-day");
      if (!day || !slotsByDay[day]) return;
      activeDay = day;
      dayTabs.forEach(function (t) {
        const isCurrent = t === tab;
        t.classList.toggle("is-active", isCurrent);
        t.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });
      const times = slotsByDay[day];
      slotButtons.forEach(function (btn, idx) {
        const label = times[idx] || times[0];
        btn.textContent = label;
        btn.setAttribute("data-time", label);
        const isSelected = idx === 1;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
        if (isSelected) activeTime = label;
      });
      updateSlotStatus();
    });
  });

  slotButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeTime = btn.getAttribute("data-time") || btn.textContent;
      slotButtons.forEach(function (b) {
        const isSelected = b === btn;
        b.classList.toggle("is-active", isSelected);
        b.setAttribute("aria-pressed", isSelected ? "true" : "false");
      });
      updateSlotStatus();
    });
  });

  /* 2. Interactive Grace call preview (grounded in BrightSmile Dental demo) */
  const promptButtons = document.querySelectorAll(".prompt-btn");
  const replyText = document.getElementById("grace-reply-text");
  const outcomeText = document.getElementById("grace-outcome-text");
  const graceResponses = {
    braces: {
      reply: "“Metal braces start from 650,000 naira and usually take 12 to 24 months. A consultation of 15,000 naira comes first. Would you like me to book that for you?”",
      outcome: "Outcome: Question answered clearly and caller guided straight to booking."
    },
    book: {
      reply: "“Next Tuesday is the 8th of December, and 11:00 AM is within our opening hours. May I take your full name and phone number to confirm your consultation?”",
      outcome: "Outcome: Appointment request recorded with full caller details."
    },
    hours: {
      reply: "“Yes, we are open Saturday from 9:00 AM to 4:00 PM. Would you like me to hold a slot for you?”",
      outcome: "Outcome: Common question answered live with zero missed call."
    }
  };

  promptButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-prompt");
      const entry = graceResponses[key];
      if (!entry) return;
      promptButtons.forEach(function (b) {
        const isSelected = b === btn;
        b.classList.toggle("is-active", isSelected);
        b.setAttribute("aria-pressed", isSelected ? "true" : "false");
      });
      if (replyText) replyText.textContent = entry.reply;
      if (outcomeText) outcomeText.textContent = entry.outcome;
    });
  });

  /* 3. Single-open FAQ accordion */
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      faqTriggers.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        const panelId = other.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.hidden = true;
      });
      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.hidden = false;
      }
    });
  });

  /* 4. BrightSmile Dental demo transcript modal */
  const openModalBtn = document.getElementById("open-call-modal");
  const closeModalBtn = document.getElementById("close-call-modal");
  const callModal = document.getElementById("call-modal");
  const demoAudio = document.getElementById("demo-audio");
  const demoAudioBox = document.getElementById("demo-audio-box");

  if (demoAudio && demoAudioBox) {
    demoAudio.addEventListener("error", function () {
      demoAudioBox.hidden = true;
    });
  }

  function closeModal() {
    if (!callModal) return;
    if (demoAudio && !demoAudio.paused) demoAudio.pause();
    callModal.hidden = true;
    if (openModalBtn) openModalBtn.focus();
  }

  if (openModalBtn && callModal) {
    openModalBtn.addEventListener("click", function () {
      callModal.hidden = false;
      if (closeModalBtn) closeModalBtn.focus();
    });
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", closeModal);
    }
    callModal.addEventListener("click", function (e) {
      if (e.target === callModal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !callModal.hidden) closeModal();
    });
  }

  /* 5. Floating scroll-to-top button */
  const topBtn = document.getElementById("scroll-top-btn");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      topBtn.hidden = window.scrollY < 500;
    }, { passive: true });
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 6. Scroll wayfinding: mark current nav item with aria-current */
  const navLinks = document.querySelectorAll(".site-nav a");
  const sections = Array.from(navLinks)
    .map(function (link) {
      const id = link.getAttribute("href");
      return id ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeId = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            if (link.getAttribute("href") === activeId) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }
})();
