(function () {
  const cfg = window.CHARIS_CONFIG || {};

  /* Populate centralised prices & links from config.js */
  document.querySelectorAll("[data-price]").forEach(function (el) {
    const key = el.getAttribute("data-price");
    if (cfg.prices && cfg.prices[key]) el.textContent = cfg.prices[key];
  });
  document.querySelectorAll("[data-founder-link]").forEach(function (el) {
    if (cfg.founderSiteUrl) el.setAttribute("href", cfg.founderSiteUrl);
  });

  /* Progress bar + sticky header + back to top */
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("site-header");
  const topBtn = document.getElementById("scroll-top-btn");
  function onScroll() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && h > 0) progressBar.style.width = Math.min(100, (y / h) * 100) + "%";
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (topBtn) topBtn.hidden = y < 420;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (topBtn) topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Reveal on scroll */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); ro.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Mobile menu */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", open ? "false" : "true");
      menuToggle.textContent = open ? "Menu" : "Close";
      mobileNav.hidden = open;
    });
  }

  /* Interactive Hero Booking Phone */
  const svcBtns = document.querySelectorAll(".phone-svc-btn");
  const slotBtns = document.querySelectorAll(".phone-slot-btn");
  const phoneSummary = document.getElementById("phone-summary-label");
  const phonePrice = document.getElementById("phone-price-label");
  const phoneConfirmBtn = document.getElementById("phone-confirm-btn");
  const phoneToast = document.getElementById("phone-toast");
  const phoneToastText = document.getElementById("phone-toast-text");
  const phoneResetBtn = document.getElementById("phone-reset-btn");

  let selSvc = "Wash, Blowdry & Silk Press";
  let selPrice = "£55";
  let selSlot = "11:00 AM";

  function updatePhone() {
    if (phoneSummary) phoneSummary.textContent = selSvc + " · " + selSlot;
    if (phonePrice) phonePrice.textContent = selPrice;
  }

  svcBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selSvc = btn.getAttribute("data-svc") || selSvc;
      selPrice = btn.getAttribute("data-svc-price") || selPrice;
      svcBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      updatePhone();
    });
  });
  slotBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selSlot = btn.getAttribute("data-slot") || selSlot;
      slotBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      updatePhone();
    });
  });
  if (phoneConfirmBtn && phoneToast) {
    phoneConfirmBtn.addEventListener("click", function () {
      if (phoneToastText) phoneToastText.textContent = selSvc + " at " + selSlot + " — confirmation & reminder scheduled.";
      phoneToast.hidden = false;
    });
  }
  if (phoneResetBtn && phoneToast) {
    phoneResetBtn.addEventListener("click", function () { phoneToast.hidden = true; });
  }

  /* FAQ Accordion */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      const wasOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach(function (other) {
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

  /* Voice Demo Modal */
  const openVoice = document.querySelectorAll("[data-open-voice-modal]");
  const voiceModal = document.getElementById("voice-modal");
  const closeVoice = document.getElementById("close-voice-modal");
  const demoAudio = document.getElementById("demo-audio");
  function hideVoice() {
    if (!voiceModal) return;
    if (demoAudio && !demoAudio.paused) demoAudio.pause();
    voiceModal.hidden = true;
  }
  openVoice.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (voiceModal) { voiceModal.hidden = false; if (closeVoice) closeVoice.focus(); }
    });
  });
  if (closeVoice) closeVoice.addEventListener("click", hideVoice);
  if (voiceModal) voiceModal.addEventListener("click", function (e) { if (e.target === voiceModal) hideVoice(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && voiceModal && !voiceModal.hidden) hideVoice(); });

  /* Contact & Consultation Form (validates and routes to WhatsApp or configured endpoint) */
  const contactForm = document.getElementById("charis-contact-form");
  if (contactForm) {
    const errEl = document.getElementById("form-error");
    const okEl = document.getElementById("form-success");
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = (document.getElementById("f-name")?.value || "").trim();
      const biz = (document.getElementById("f-business")?.value || "").trim();
      const email = (document.getElementById("f-email")?.value || "").trim();
      const type = document.getElementById("f-type")?.value || "";
      const service = document.getElementById("f-service")?.value || "";
      const notes = (document.getElementById("f-notes")?.value || "").trim();

      if (!name || !email || !email.includes("@")) {
        if (errEl) { errEl.textContent = "Please enter your name and a valid email address."; errEl.hidden = false; }
        if (okEl) okEl.hidden = true;
        return;
      }
      if (errEl) errEl.hidden = true;
      const msg =
        "Hi Charis Digital Solutions, I'd like to book a free consultation.\n" +
        "Name: " + name + (biz ? " (" + biz + ")" : "") + "\n" +
        "Email: " + email + "\n" +
        "Business type: " + type + "\n" +
        "Service: " + service +
        (notes ? "\nDetails: " + notes : "");
      const waUrl = (cfg.whatsappBaseUrl || "https://wa.me/447586275299") + "?text=" + encodeURIComponent(msg);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      if (okEl) {
        okEl.textContent = "Your enquiry has been formatted in WhatsApp — send the message there and we will reply promptly.";
        okEl.hidden = false;
      }
    });
  }
})();
