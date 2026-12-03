"use strict";

const welcome = document.querySelector("#welcome");
const openHeartButton = document.querySelector("#open-heart");
const letter = document.querySelector("#letter");
const petalLayer = document.querySelector(".petal-layer");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function createPetals() {
  if (!petalLayer || prefersReducedMotion.matches) return;

  const colors = ["#f3bfd0", "#f7d8e2", "#eab2c6", "#fff1f4"];
  const count = window.innerWidth < 600 ? 12 : 20;
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < count; index += 1) {
    const petal = document.createElement("span");
    const size = 8 + Math.random() * 11;
    petal.className = Math.random() < 0.28 ? "petal blossom" : "petal";
    petal.setAttribute("aria-hidden", "true");
    petal.style.setProperty("--left", `${Math.random() * 100}%`);
    petal.style.setProperty("--size", `${size}px`);
    petal.style.setProperty("--duration", `${13 + Math.random() * 15}s`);
    petal.style.setProperty("--delay", `${-Math.random() * 26}s`);
    petal.style.setProperty("--angle", `${Math.random() * 360}deg`);
    petal.style.setProperty("--sway", `${-70 + Math.random() * 140}px`);
    petal.style.setProperty("--opacity", `${0.3 + Math.random() * 0.35}`);
    petal.style.setProperty("--petal-color", colors[Math.floor(Math.random() * colors.length)]);
    fragment.appendChild(petal);
  }

  petalLayer.appendChild(fragment);
}

function revealLetter() {
  if (!welcome || !letter || !openHeartButton) return;
  openHeartButton.disabled = true;
  letter.hidden = false;
  welcome.classList.add("is-leaving");
  window.setTimeout(() => {
    welcome.hidden = true;
    document.querySelector("#apology")?.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
    document.querySelector("#apology-title")?.focus({ preventScroll: true });
  }, prefersReducedMotion.matches ? 0 : 650);
}

function setupReveals() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion.matches) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

function setupGallery() {
  const modal = document.querySelector("#image-modal");
  const modalImage = document.querySelector("#modal-image");
  const closeButton = document.querySelector(".modal-close");
  if (!modal || !modalImage || !closeButton) return;

  let lastFocusedElement = null;
  const closeModal = () => {
    modal.hidden = true;
    modalImage.removeAttribute("src");
    lastFocusedElement?.focus();
  };

  document.querySelectorAll(".gallery-photo").forEach((photo) => {
    photo.addEventListener("click", () => {
      const image = photo.querySelector("img");
      const fullImage = photo.dataset.fullImage;
      if (!image || !fullImage) return;
      lastFocusedElement = photo;
      modalImage.src = fullImage;
      modalImage.alt = image.alt;
      modal.hidden = false;
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

function sendHug() {
  const message = document.querySelector("#hug-message");
  const animation = document.querySelector("#hug-animation");
  if (!message || !animation) return;

  message.textContent = "Sending you the biggest hug. ❤️";
  animation.replaceChildren();
  if (prefersReducedMotion.matches) return;

  const symbols = ["♥", "♡", "✿", "❀", "🌸"];
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 24; index += 1) {
    const particle = document.createElement("span");
    particle.className = "hug-particle";
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty("--particle-size", `${14 + Math.random() * 24}px`);
    particle.style.setProperty("--particle-duration", `${2.8 + Math.random() * 2.2}s`);
    particle.style.setProperty("--particle-x", `${-90 + Math.random() * 180}px`);
    particle.style.setProperty("--particle-rotate", `${-100 + Math.random() * 200}deg`);
    fragment.appendChild(particle);
  }
  animation.appendChild(fragment);
  window.setTimeout(() => animation.replaceChildren(), 5200);
}

if (openHeartButton) openHeartButton.addEventListener("click", revealLetter);
document.querySelector("#hug-button")?.addEventListener("click", sendHug);
createPetals();
setupReveals();
setupGallery();