(function () {
  /* Scroll progress bar + sticky header elevation + floating top button */
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("site-header");
  const topBtn = document.getElementById("scroll-top-btn");

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = Math.min(100, (scrollY / docHeight) * 100) + "%";
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 12);
    }
    if (topBtn) {
      topBtn.hidden = scrollY < 450;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Scroll-triggered reveal animations */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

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

  /* Interactive Booking Phone + Service Selector */
  const servicePills = document.querySelectorAll(".service-pill");
  const heroDays = document.querySelectorAll(".cal-btn");
  const heroSlots = document.querySelectorAll(".phone-slot");
  const heroDateLabel = document.getElementById("hero-date-label");
  const heroPriceLabel = document.getElementById("hero-price-label");
  const heroMeta = document.getElementById("hero-booking-meta");
  const heroConfirmBtn = document.getElementById("hero-confirm-btn");
  const heroToast = document.getElementById("hero-phone-toast");
  const heroToastDetail = document.getElementById("hero-toast-detail");
  const heroToastReset = document.getElementById("hero-toast-reset");

  let activeService = "Bridal Glam, wedding day (3h)";
  let heroDayText = "Thursday 24 December";
  let heroSlotTime = "1:00 PM";

  function updatePhoneMeta() {
    if (heroMeta) {
      heroMeta.textContent = activeService + " — " + heroSlotTime;
    }
  }

  servicePills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      activeService = pill.getAttribute("data-sim-service") || activeService;
      const price = pill.getAttribute("data-sim-price");
      servicePills.forEach(function (p) {
        const c = p === pill;
        p.classList.toggle("is-active", c);
        p.setAttribute("aria-pressed", c ? "true" : "false");
      });
      if (heroPriceLabel && price) heroPriceLabel.textContent = price;
      updatePhoneMeta();
    });
  });

  heroDays.forEach(function (btn) {
    btn.addEventListener("click", function () {
      heroDayText = btn.getAttribute("data-hero-day") || heroDayText;
      heroDays.forEach(function (b) {
        const c = b === btn;
        b.classList.toggle("is-selected", c);
        b.setAttribute("aria-pressed", c ? "true" : "false");
      });
      if (heroDateLabel) heroDateLabel.textContent = heroDayText;
    });
  });

  heroSlots.forEach(function (btn) {
    btn.addEventListener("click", function () {
      heroSlotTime = btn.getAttribute("data-hero-slot") || heroSlotTime;
      heroSlots.forEach(function (b) {
        const c = b === btn;
        b.classList.toggle("is-selected", c);
        b.setAttribute("aria-pressed", c ? "true" : "false");
      });
      updatePhoneMeta();
    });
  });

  if (heroConfirmBtn && heroToast) {
    heroConfirmBtn.addEventListener("click", function () {
      if (heroToastDetail) {
        heroToastDetail.textContent = activeService + " · " + heroDayText + " at " + heroSlotTime;
      }
      heroToast.hidden = false;
    });
  }
  if (heroToastReset && heroToast) {
    heroToastReset.addEventListener("click", function () {
      heroToast.hidden = true;
    });
  }

  /* Interactive Grace call preview + voice playback + live equalizer */
  const promptButtons = document.querySelectorAll(".prompt-btn");
  const replyText = document.getElementById("grace-reply-text");
  const outcomeText = document.getElementById("grace-outcome-text");
  const callBars = document.getElementById("call-bars");
  const speakBtn = document.getElementById("speak-grace-btn");

  const graceResponses = {
    braces: {
      reply: "We offer metal braces from 650,000 naira and clear aligners from 1,200,000 naira. Treatment takes 12 to 24 months, and a 15,000 naira consultation comes first. Would you like to book?",
      outcome: "Outcome: Both options quoted accurately and caller guided straight to booking."
    },
    book: {
      reply: "The 10th of December is a Thursday, and 10:30 in the morning is within our opening hours. May I take your full name and phone number to confirm?",
      outcome: "Outcome: Opening hours checked and Thursday 10 Dec 10:30 AM logged."
    },
    hours: {
      reply: "No problem — thank you for correcting me. Let me read your name spelling and phone number back slowly to be 100% sure I have them right.",
      outcome: "Outcome: Self-corrects gracefully and confirms accurate caller details."
    }
  };
  let activePromptKey = "braces";

  function flashWaveform() {
    if (!callBars) return;
    callBars.classList.add("is-speaking");
    window.clearTimeout(callBars._timer);
    callBars._timer = window.setTimeout(function () {
      callBars.classList.remove("is-speaking");
    }, 2400);
  }

  promptButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-prompt");
      const entry = graceResponses[key];
      if (!entry) return;
      activePromptKey = key;
      promptButtons.forEach(function (b) {
        const s = b === btn;
        b.classList.toggle("is-active", s);
        b.setAttribute("aria-pressed", s ? "true" : "false");
      });
      if (replyText) replyText.textContent = "“" + entry.reply + "”";
      if (outcomeText) outcomeText.textContent = entry.outcome;
      flashWaveform();
    });
  });

  if (speakBtn) {
    speakBtn.addEventListener("click", function () {
      const entry = graceResponses[activePromptKey];
      if (!entry) return;
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(entry.reply);
        utter.rate = 0.98;
        if (callBars) callBars.classList.add("is-speaking");
        utter.onend = function () {
          if (callBars) callBars.classList.remove("is-speaking");
        };
        window.speechSynthesis.speak(utter);
      } else {
        flashWaveform();
      }
    });
  }

  /* Sliding Workday Carousel (With Charis vs Before Charis) */
  const modeBtns = document.querySelectorAll(".mode-btn");
  const dayTimeline = document.getElementById("day-timeline");
  const slidePrev = document.getElementById("slide-prev");
  const slideNext = document.getElementById("slide-next");
  const sliderDots = document.getElementById("slider-dots");

  const timelineData = {
    with: [
      { time: "9:15 AM", title: "Client sends an Instagram DM", desc: "They tap your bio link, see your prices and open times, and book Friday 1:15 PM in under a minute." },
      { time: "12:30 PM", title: "Phone rings while you are with a client", desc: "Grace answers on the first ring, explains consultation pricing, and captures their Tuesday 11:00 AM booking." },
      { time: "3:40 PM", title: "Two clients want the same afternoon", desc: "Your calendar locks taken slots automatically — zero double bookings and zero awkward apology texts." },
      { time: "6:30 PM", title: "You finish for the day", desc: "Your next day's appointments are already confirmed on your calendar without an hour of evening DM replies." }
    ],
    before: [
      { time: "9:15 AM", title: "Client sends an Instagram DM", desc: "Your hands are full. By the time you reply three hours later, they already booked someone else." },
      { time: "12:30 PM", title: "Phone rings while you are with a client", desc: "It rings out to voicemail. The caller hangs up and calls the next business on Google." },
      { time: "3:40 PM", title: "Two clients want the same afternoon", desc: "One is in WhatsApp, one is in your paper diary — you only spot the clash the night before." },
      { time: "6:30 PM", title: "You finish for the day", desc: "You spend your evening replying to price enquiries and chasing confirmations manually." }
    ]
  };

  let currentMode = "with";
  let slideIndex = 0;

  function maxSlideIndex() {
    const items = timelineData[currentMode];
    const perView = window.innerWidth >= 900 ? 2 : 1;
    return Math.max(0, items.length - perView);
  }

  function updateSliderPosition() {
    if (!dayTimeline) return;
    const maxIdx = maxSlideIndex();
    if (slideIndex > maxIdx) slideIndex = maxIdx;
    const firstCard = dayTimeline.querySelector(".day-event");
    const stepPx = firstCard ? firstCard.getBoundingClientRect().width + 24 : 0;
    dayTimeline.style.transform = "translateX(" + -(slideIndex * stepPx) + "px)";

    if (sliderDots) {
      sliderDots.querySelectorAll(".slider-dot").forEach(function (dot, idx) {
        const active = idx === slideIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
    }
  }

  function renderSlides() {
    if (!dayTimeline) return;
    const items = timelineData[currentMode];
    dayTimeline.innerHTML = items
      .map(function (it) {
        return (
          '<article class="day-event">' +
          '<span class="day-time tabular">' + it.time + "</span>" +
          '<h3 class="day-title">' + it.title + "</h3>" +
          '<p class="day-desc">' + it.desc + "</p>" +
          "</article>"
        );
      })
      .join("");

    if (sliderDots) {
      const count = maxSlideIndex() + 1;
      sliderDots.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider-dot" + (i === slideIndex ? " is-active" : "");
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", "Go to slide " + (i + 1));
        dot.setAttribute("aria-selected", i === slideIndex ? "true" : "false");
        dot.addEventListener("click", function () {
          slideIndex = i;
          updateSliderPosition();
        });
        sliderDots.appendChild(dot);
      }
    }
    updateSliderPosition();
  }

  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-mode");
      if (!timelineData[mode]) return;
      currentMode = mode;
      slideIndex = 0;
      modeBtns.forEach(function (b) {
        const c = b === btn;
        b.classList.toggle("is-active", c);
        b.setAttribute("aria-selected", c ? "true" : "false");
      });
      renderSlides();
    });
  });

  if (slidePrev) {
    slidePrev.addEventListener("click", function () {
      slideIndex = slideIndex <= 0 ? maxSlideIndex() : slideIndex - 1;
      updateSliderPosition();
    });
  }
  if (slideNext) {
    slideNext.addEventListener("click", function () {
      slideIndex = slideIndex >= maxSlideIndex() ? 0 : slideIndex + 1;
      updateSliderPosition();
    });
  }
  window.addEventListener("resize", renderSlides);
  renderSlides();

  /* Smooth single-open FAQ accordion */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      const wasOpen = item.classList.contains("is-open");
      faqItems.forEach(function (other) {
        other.classList.remove("is-open");
        const t = other.querySelector(".faq-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* BrightSmile Dental real demo call modal */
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
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
    callModal.addEventListener("click", function (e) {
      if (e.target === callModal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !callModal.hidden) closeModal();
    });
  }

  /* Scroll wayfinding */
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
