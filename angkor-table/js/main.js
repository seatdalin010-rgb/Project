/* ============================================================
   Angkor Table — main.js
   Shared behavior used on every page: mobile nav, cart badge,
   toast messages, localStorage helpers, active nav link.
   ============================================================ */

const CART_KEY = "angkorTableCart";

/* ---------- localStorage cart helpers (shared across pages) ---------- */
function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Could not read cart from storage", e);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function cartItemCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadge() {
  document.querySelectorAll(".cart-badge").forEach(el => {
    el.textContent = cartItemCount();
  });
}

function formatPrice(n) {
  return "$" + n.toFixed(2);
}

/* ---------- toast messages ---------- */
let toastTimer = null;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- mobile nav toggle ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
  }

  // highlight the active nav link based on current file name
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href").split("/").pop();
    if (href === current) a.classList.add("active");
  });
}

/* ---------- restaurant open/closed indicator (bonus feature) ---------- */
function initOpenStatus() {
  const el = document.querySelector("[data-open-status]");
  if (!el) return;
  const hour = new Date().getHours();
  const isOpen = hour >= 10 && hour < 22; // open 10:00–22:00
  el.textContent = isOpen ? "Open now" : "Closed now";
  el.classList.toggle("tag", true);
  el.style.background = isOpen ? "var(--jade)" : "var(--lacquer)";
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  updateCartBadge();
  initOpenStatus();
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
