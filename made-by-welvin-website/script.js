// Replace these two values with Welvin's real contact details.
const WHATSAPP_NUMBER = "6281250000672";
const EMAIL_ADDRESS = "welvinpahlevi@gmail.com";

const wa = document.getElementById("whatsapp-link");
const email = document.getElementById("email-link");

if (WHATSAPP_NUMBER !== "YOUR_COUNTRY_CODE_AND_NUMBER") {
  wa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Welvin, I'm interested in your video editing services. I'd like to discuss a project.")}`;
} else {
  wa.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Add Welvin's WhatsApp number in script.js before publishing.");
  });
}

if (EMAIL_ADDRESS !== "YOUR_EMAIL_ADDRESS") {
  email.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Video editing project enquiry")}`;
} else {
  email.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Add Welvin's email address in script.js before publishing.");
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));
