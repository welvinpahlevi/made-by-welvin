document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("work-grid");
  const videos = Array.isArray(window.SELECTED_WORK) ? window.SELECTED_WORK.slice(0, 4) : [];
  if (grid) {
    grid.innerHTML = "";
    videos.forEach((video, index) => {
      const card = document.createElement("article");
      card.className = "work-item";
      const frame = document.createElement("div");
      frame.className = "work-frame";
      const iframe = document.createElement("iframe");
      iframe.src = `https://drive.google.com/file/d/${encodeURIComponent(video.id)}/preview`;
      iframe.title = video.label || `Selected work ${index + 1}`;
      iframe.allow = "autoplay; encrypted-media";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      frame.appendChild(iframe);
      card.appendChild(frame);
      grid.appendChild(card);
    });
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));
  }

  document.querySelectorAll("[data-package]").forEach(link => {
    link.addEventListener("click", () => {
      const quantity = document.querySelector('[name="quantity"]');
      if (quantity) {
        const value = link.dataset.package;
        quantity.value = value;
      }
    });
  });
  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      const service = document.querySelector('[name="service"]');
      if (service) service.value = link.dataset.service;
    });
  });

  const form = document.getElementById("consultation-form");
  const status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent("New project inquiry | Made by Welvin");
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nWhatsApp: ${data.get("whatsapp") || "Not provided"}\nService: ${data.get("service")}\nVideo quantity: ${data.get("quantity")}\n\nProject details:\n${data.get("details") || "Not provided"}`
      );
      if (status) status.textContent = "Opening your email app with the inquiry details. Please send the email to complete your inquiry.";
      window.location.href = `mailto:welvinpahlevi@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
