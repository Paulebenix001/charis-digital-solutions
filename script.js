(function () {
  const cfg = window.CHARIS_CONFIG || {};

  /* Populate centralised prices, email & founder links from config.js */
  document.querySelectorAll("[data-price]").forEach(function (el) {
    const key = el.getAttribute("data-price");
    if (cfg.prices && cfg.prices[key]) el.textContent = cfg.prices[key];
  });
  document.querySelectorAll("[data-founder-link]").forEach(function (el) {
    if (cfg.founderSiteUrl) el.setAttribute("href", cfg.founderSiteUrl);
  });
  document.querySelectorAll("[data-charis-email]").forEach(function (el) {
    if (cfg.email) {
      el.textContent = cfg.email;
      if (el.tagName === "A") el.setAttribute("href", "mailto:" + cfg.email);
    }
  });
  document.querySelectorAll("[data-wa-link]").forEach(function (el) {
    if (cfg.whatsappBaseUrl) el.setAttribute("href", cfg.whatsappBaseUrl);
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

  /* Generic Modal System (Voice, SamTos Prototype, Photography Prototype, Workflow Simulator) */
  const demoAudio = document.getElementById("demo-audio");
  function closeAllModals() {
    if (demoAudio && !demoAudio.paused) demoAudio.pause();
    document.querySelectorAll(".modal-backdrop").forEach(function (m) { m.hidden = true; });
  }
  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const id = btn.getAttribute("data-open-modal");
      const modal = document.getElementById(id);
      if (modal) {
        closeAllModals();
        modal.hidden = false;
        const closeBtn = modal.querySelector("[data-close-modal]");
        if (closeBtn) closeBtn.focus();
      }
    });
  });
  /* Keep backwards compatibility with data-open-voice-modal */
  document.querySelectorAll("[data-open-voice-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const modal = document.getElementById("voice-modal");
      if (modal) {
        closeAllModals();
        modal.hidden = false;
        const closeBtn = modal.querySelector(".modal-close");
        if (closeBtn) closeBtn.focus();
      }
    });
  });
  document.querySelectorAll("[data-close-modal], #close-voice-modal").forEach(function (btn) {
    btn.addEventListener("click", closeAllModals);
  });
  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closeAllModals(); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAllModals(); });

  /* Interactive Booking Prototype Modals (SamTos Hair Salon & Photography) */
  document.querySelectorAll("[data-proto-form]").forEach(function (wrap) {
    const groups = wrap.querySelectorAll("[data-proto-group]");
    const confirmBtn = wrap.querySelector("[data-proto-confirm]");
    const resultEl = wrap.querySelector("[data-proto-result]");

    groups.forEach(function (group) {
      const buttons = group.querySelectorAll(".proto-btn");
      buttons.forEach(function (b) {
        b.addEventListener("click", function () {
          buttons.forEach(function (x) { x.classList.remove("is-active"); });
          b.classList.add("is-active");
          if (resultEl) resultEl.hidden = true;
        });
      });
    });

    if (confirmBtn && resultEl) {
      confirmBtn.addEventListener("click", function () {
        const chosen = [];
        groups.forEach(function (group) {
          const active = group.querySelector(".proto-btn.is-active");
          if (active) chosen.push(active.getAttribute("data-val") || active.textContent.trim());
        });
        resultEl.textContent = "Prototype confirmation: " + chosen.join(" · ") + ". Automated confirmation & reminder would be sent to the customer.";
        resultEl.hidden = false;
      });
    }
  });

  /* Interactive Workflow Simulator Modal */
  const wfRunBtn = document.getElementById("wf-sim-run");
  const wfResetBtn = document.getElementById("wf-sim-reset");
  const wfSteps = document.querySelectorAll("#wf-sim-list .wf-sim-step");
  if (wfRunBtn && wfSteps.length) {
    wfRunBtn.addEventListener("click", function () {
      wfSteps.forEach(function (s) {
        s.classList.remove("is-done");
        const st = s.querySelector(".wf-status");
        if (st) st.textContent = "Pending";
      });
      wfSteps.forEach(function (s, idx) {
        setTimeout(function () {
          s.classList.add("is-done");
          const st = s.querySelector(".wf-status");
          if (st) st.textContent = "Completed";
        }, idx * 240);
      });
    });
  }
  if (wfResetBtn && wfSteps.length) {
    wfResetBtn.addEventListener("click", function () {
      wfSteps.forEach(function (s) {
        s.classList.remove("is-done");
        const st = s.querySelector(".wf-status");
        if (st) st.textContent = "Pending";
      });
    });
  }

  /* Contact & Consultation Form */
  const contactForm = document.getElementById("charis-contact-form");
  if (contactForm) {
    const serviceSelect = document.getElementById("f-service");
    const errEl = document.getElementById("form-error");
    const okEl = document.getElementById("form-success");
    const emailBtn = document.getElementById("contact-email-btn");

    /* Sync package select labels with config.js prices */
    if (serviceSelect && cfg.prices) {
      Array.from(serviceSelect.options).forEach(function (opt) {
        const key = opt.getAttribute("data-price-option");
        if (key && cfg.prices[key]) {
          const base = opt.getAttribute("data-base-label") || opt.textContent;
          opt.textContent = base + " (" + cfg.prices[key] + ")";
          opt.value = opt.textContent;
        }
      });

      /* Preselect service from ?package= URL query parameter */
      const params = new URLSearchParams(window.location.search);
      const pkg = (params.get("package") || "").toLowerCase();
      if (pkg) {
        const match = Array.from(serviceSelect.options).find(function (opt) {
          return opt.value.toLowerCase().includes(pkg) || opt.textContent.toLowerCase().includes(pkg);
        });
        if (match) serviceSelect.value = match.value;
      }
    }

    function readAndValidate() {
      const name = (document.getElementById("f-name")?.value || "").trim();
      const biz = (document.getElementById("f-business")?.value || "").trim();
      const email = (document.getElementById("f-email")?.value || "").trim();
      const type = document.getElementById("f-type")?.value || "";
      const service = document.getElementById("f-service")?.value || "";
      const notes = (document.getElementById("f-notes")?.value || "").trim();

      if (!name || !email || !email.includes("@")) {
        if (errEl) { errEl.textContent = "Please enter your name and a valid email address."; errEl.hidden = false; }
        if (okEl) okEl.hidden = true;
        return null;
      }
      if (errEl) errEl.hidden = true;
      const msg =
        "Hi Charis Digital Solutions, I'd like to book a free consultation.\n" +
        "Name: " + name + (biz ? " (" + biz + ")" : "") + "\n" +
        "Email: " + email + "\n" +
        "Business type: " + type + "\n" +
        "Service required: " + service +
        (notes ? "\nBrief description: " + notes : "");
      return { name: name, biz: biz, email: email, type: type, service: service, notes: notes, msg: msg };
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const data = readAndValidate();
      if (!data) return;
      const waUrl = (cfg.whatsappBaseUrl || "https://wa.me/447586275299") + "?text=" + encodeURIComponent(data.msg);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      if (okEl) {
        okEl.innerHTML = 'Your enquiry has been formatted for WhatsApp. If WhatsApp did not open automatically, <a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">click here to open WhatsApp</a>.';
        okEl.hidden = false;
      }
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        const data = readAndValidate();
        if (!data) return;
        const to = cfg.email || "hello@charisdigitalsolutions.com";
        const subject = encodeURIComponent("Consultation Enquiry — " + data.service + (data.biz ? " (" + data.biz + ")" : ""));
        const body = encodeURIComponent(data.msg);
        window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
        if (okEl) {
          okEl.textContent = "Opening your email app with your enquiry pre-filled to " + to + ".";
          okEl.hidden = false;
        }
      });
    }
  }
})();
