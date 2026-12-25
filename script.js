/* ============================================================
   Amudhu Foods — site interactions

   Amudhu Foods (a product of Amudhu Ventures LLP)

   👉 BEFORE LAUNCH: replace the placeholder contact details in
   CONFIG below with the real phone / WhatsApp number and email.
   All call, WhatsApp, email links and the order form read from
   here automatically.
   ============================================================ */

const CONFIG = {
  // Digits only, with country code. e.g. "919876543210"
  whatsappNumber: "919000000000",
  // Shown on the site, e.g. "+91 98765 43210"
  phoneDisplay: "+91 90000 00000",
  // e.g. "hello@amudhufoods.in"
  email: "hello@amudhufoods.example",
  // Short intro used by the quick WhatsApp buttons
  whatsappIntro: "Hi Amudhu Foods! I'd like to order home-style South Indian food (₹99 all-day breakfast combo / lunch / dinner). Please share today's menu and delivery details."
};

const PLACEHOLDER_WA = "919000000000";
const isWhatsAppConfigured = /^\d{10,15}$/.test(CONFIG.whatsappNumber) && CONFIG.whatsappNumber !== PLACEHOLDER_WA;
const isEmailConfigured = !CONFIG.email.includes(".example");

const waUrl = (message) =>
  `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
const telHref = () => `tel:${CONFIG.phoneDisplay.replace(/[^\d+]/g, "")}`;
const mailHref = (subject = "Website enquiry", body = "") =>
  `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/* ---------- Toast ---------- */
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 4200);
}

/* ---------- Fill contact details everywhere ---------- */
document.querySelectorAll("[data-contact]").forEach((el) => {
  const key = el.getAttribute("data-contact");
  if (key === "phone") el.textContent = CONFIG.phoneDisplay;
  if (key === "email") el.textContent = CONFIG.email;
});

document.querySelectorAll("[data-contact-link]").forEach((el) => {
  const type = el.getAttribute("data-contact-link");
  if (type === "tel") el.href = telHref();
  if (type === "email") el.href = mailHref("Hello Amudhu Foods");
});

/* ---------- Quick WhatsApp links ---------- */
document.querySelectorAll(".whatsapp-link").forEach((el) => {
  el.addEventListener("click", (event) => {
    if (!isWhatsAppConfigured) {
      event.preventDefault();
      showToast("Please set your WhatsApp number in script.js to enable this button.");
      return;
    }
    el.href = waUrl(CONFIG.whatsappIntro);
  });
});

/* ---------- Header + mobile menu ---------- */
const header = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("primaryNav");

const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

function closeMenu() {
  header?.classList.remove("nav-open");
  navToggle?.setAttribute("aria-expanded", "false");
  navToggle?.setAttribute("aria-label", "Open menu");
}
navToggle?.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("click", (event) => {
  if (header?.classList.contains("nav-open") && !header.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

/* ---------- Active nav link ---------- */
const navLinks = [...document.querySelectorAll(".primary-nav a[href^='#']")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  sections.forEach((section) => activeObserver.observe(section));
}

/* ---------- Scroll reveal (progressive enhancement + safety fallback) ---------- */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("js-ready");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
  // Safety net: never leave content hidden if the observer misses an element
  setTimeout(() => revealItems.forEach((item) => item.classList.add("is-visible")), 1500);
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* ---------- FAQ accordion (one open at a time) ---------- */
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

/* ---------- Quote form ---------- */
const form = document.getElementById("quoteForm");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const value = (id) => document.getElementById(id).value.trim();
  const lines = [
    "New food order / enquiry — Amudhu Foods",
    "",
    `Name: ${value("fName")}`,
    `Phone / WhatsApp: ${value("fPhone")}`,
    `Ordering as: ${value("fCustomerType")}`,
    `Delivery location: ${value("fLocation")}`,
    `Meal needed: ${value("fMeals")}`,
    `Approx. people: ${value("fQuantity")}`,
    `Preferred time / day: ${value("fTime") || "Not specified"}`,
    `Additional details: ${value("fMessage") || "Not provided"}`
  ];
  const message = lines.join("\n");

  if (!isWhatsAppConfigured) {
    showToast("Please set your WhatsApp number in script.js to enable the quote form.");
    return;
  }

  window.open(waUrl(message), "_blank", "noopener");
  showToast("Opening WhatsApp with your request — just press send.");
});

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
