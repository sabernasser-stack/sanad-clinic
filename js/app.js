/* ==========================================================================
   Sanad Dental Clinic — demo interactions
   Vanilla JS: mobile menu, booking validation, WhatsApp handoff, reveal.
   ========================================================================== */
(function () {
  "use strict";

  // Demo clinic WhatsApp number. Replace with a real one to go live.
  var CLINIC_WHATSAPP = "201000000000";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* --- footer year -------------------------------------------------------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --- mobile menu -------------------------------------------------------- */
  var toggle = $(".nav-toggle");
  var menu = $("#mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "فتح القائمة" : "غلق القائمة");
      menu.hidden = open;
    });
    $$("a", menu).forEach(function (link) {
      link.addEventListener("click", function () {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --- booking form ------------------------------------------------------- */
  var form = $("#booking-form");
  if (!form) return;

  var dateInput = $("#date");
  if (dateInput) {
    var today = new Date();
    var iso = today.toISOString().slice(0, 10);
    dateInput.min = iso;
    dateInput.value = iso;
  }

  function setError(name, message) {
    var field = form.elements[name];
    var slot = $('[data-error-for="' + name + '"]', form);
    if (field) field.classList.toggle("invalid", Boolean(message));
    if (slot) slot.textContent = message || "";
  }

  function validate() {
    var errors = {};
    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.trim().replace(/[\s-]/g, "");
    var service = form.elements.service.value;
    var date = form.elements.date.value;
    var time = form.elements.time.value;

    if (name.length < 3) errors.name = "اكتب الاسم بالكامل (3 حروف على الأقل).";
    if (!/^01[0125][0-9]{8}$/.test(phone)) errors.phone = "رقم موبايل مصري غير صحيح.";
    if (!service) errors.service = "اختار الخدمة المطلوبة.";
    if (!date) errors.date = "اختار اليوم.";
    if (!time) errors.time = "اختار الميعاد.";

    ["name", "phone", "service", "date", "time"].forEach(function (key) {
      setError(key, errors[key]);
    });
    return { ok: Object.keys(errors).length === 0, values: { name: name, phone: phone, service: service, date: date, time: time, note: form.elements.note.value.trim() } };
  }

  function buildMessage(v) {
    var lines = [
      "مرحبًا سند 👋",
      "أنا " + v.name,
      "عايز أحجز: " + v.service,
      "اليوم: " + v.date,
      "الساعة: " + v.time,
      "رقم الموبايل: " + v.phone
    ];
    if (v.note) lines.push("ملاحظات: " + v.note);
    return lines.join("\n");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var result = validate();
    if (!result.ok) {
      var firstInvalid = $(".invalid", form);
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    var url = "https://wa.me/" + CLINIC_WHATSAPP + "?text=" + encodeURIComponent(buildMessage(result.values));
    var link = $("#wa-link");
    if (link) link.href = url;
    var success = $("#success");
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.open(url, "_blank", "noopener");
  });

  /* clear an error as soon as the user fixes the field */
  $$("input, select", form).forEach(function (el) {
    el.addEventListener("input", function () {
      if (el.classList.contains("invalid")) setError(el.name, "");
    });
  });

  /* --- reveal on scroll --------------------------------------------------- */
  var revealTargets = $$(".section-head, .card, .stat, .booking-form, .hours-card, .map-card");
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("in"); });
  }
})();
