/* ============================================================
   Angkor Table — reservation.js
   Validates the reservation and contact forms, prevents
   impossible/empty values, and shows success feedback.
   ============================================================ */

function setInvalid(fieldId, invalid) {
  document.getElementById(fieldId).classList.toggle("invalid", invalid);
}

/* ---------- Reservation form ---------- */
const resForm = document.getElementById("reservation-form");
const successBanner = document.getElementById("success-banner");

resForm.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById("res-name").value.trim();
  const phone = document.getElementById("res-phone").value.trim();
  const email = document.getElementById("res-email").value.trim();
  const date = document.getElementById("res-date").value;
  const time = document.getElementById("res-time").value;
  const guests = Number(document.getElementById("res-guests").value);

  const nameOk = name.length >= 2;
  setInvalid("field-name", !nameOk); if (!nameOk) valid = false;

  const phoneOk = /^[0-9+\s-]{7,15}$/.test(phone);
  setInvalid("field-phone", !phoneOk); if (!phoneOk) valid = false;

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  setInvalid("field-email", !emailOk); if (!emailOk) valid = false;

  // date must be provided and not in the past
  const todayStr = new Date().toISOString().split("T")[0];
  const dateOk = !!date && date >= todayStr;
  setInvalid("field-date", !dateOk); if (!dateOk) valid = false;

  const timeOk = !!time;
  setInvalid("field-time", !timeOk); if (!timeOk) valid = false;

  const guestsOk = Number.isInteger(guests) && guests >= 1 && guests <= 20;
  setInvalid("field-guests", !guestsOk); if (!guestsOk) valid = false;

  if (!valid) {
    successBanner.classList.remove("show");
    return;
  }

  successBanner.classList.add("show");
  showToast("Reservation request sent!");
  resForm.reset();
  document.getElementById("res-guests").value = 2;
  ["field-name", "field-phone", "field-email", "field-date", "field-time", "field-guests"]
    .forEach(id => setInvalid(id, false));
  successBanner.scrollIntoView({ behavior: "smooth", block: "center" });
});

/* ---------- Contact form ---------- */
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;

  const cName = document.getElementById("c-name").value.trim();
  const cMessage = document.getElementById("c-message").value.trim();

  const nameOk = cName.length >= 2;
  setInvalid("field-c-name", !nameOk); if (!nameOk) valid = false;

  const msgOk = cMessage.length >= 5;
  setInvalid("field-c-message", !msgOk); if (!msgOk) valid = false;

  if (!valid) return;

  showToast("Message sent — we'll get back to you soon!");
  contactForm.reset();
  setInvalid("field-c-name", false);
  setInvalid("field-c-message", false);
});
