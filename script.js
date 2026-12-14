(function () {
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

  /* 2. Interactive Grace AI receptionist call preview */
  const promptButtons = document.querySelectorAll(".prompt-btn");
  const replyText = document.getElementById("grace-reply-text");
  const outcomeText = document.getElementById("grace-outcome-text");

  const graceResponses = {
    book: {
      reply: "“I have 11:00 AM and 2:30 PM open tomorrow. Which suits you best, and what name should I put on the booking?”",
      outcome: "Outcome: Slot reserved and confirmation sent."
    },
    hours: {
      reply: "“Yes, we are open Saturday from 9:00 AM to 4:00 PM. Would you like me to hold a slot for you?”",
      outcome: "Outcome: Common question answered in seconds."
    },
    price: {
      reply: "“A standard consultation takes 30 minutes. I can book you in this week and send the details straight to your phone.”",
      outcome: "Outcome: Caller informed and booked while you work."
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

  /* 3. Scroll wayfinding: mark current nav item with aria-current */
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
