const API_URL = "./assets/data/data.json"; 

function showLoading(container, msg = "Loading...") {
  container.innerHTML = `
    <div class="loading-state">
      <div class="spinner"></div>
      <p>${msg}</p>
    </div>`;
}

function showError(container, msg = "Something went wrong.", onRetry) {
  container.innerHTML = `
    <div class="error-state">
      <div class="error-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
      <h4>Failed to load</h4>
      <p>${msg}</p>
      <button class="retry-btn" id="retry-btn">
        <i class="fa-solid fa-rotate-right"></i> Try Again
      </button>
    </div>`;
  container.querySelector("#retry-btn").addEventListener("click", onRetry);
}

function renderHero(data) {
  document.getElementById("hero-title").textContent       = data.title;
  document.getElementById("hero-subtitle").textContent    = data.subtitle;
  document.getElementById("hero-description").textContent = data.description;
  document.getElementById("hero-btn").innerHTML =
    `<i class="fa-solid fa-rocket"></i> ${data.btnText}`;
}

function renderFeatures(features) {
  const grid = document.getElementById("features-grid");
  grid.innerHTML = "";
  features.forEach(f => {
    const card = document.createElement("div");
    card.className = "feature-card";
    card.innerHTML = `
      <div class="feature-icon">
        <i class="${f.faIcon}"></i>
      </div>
      <h4>${f.title}</h4>
      <p>${f.desc}</p>`;
    grid.appendChild(card);
  });
}

let carouselIdx = 0;

function renderProducts(products) {
  const track = document.getElementById("product-track");
  track.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-card-title">${p.title}</div>
      <div class="product-img" style="background:${p.bg}">
        <img
          src="${p.img}"
          alt="${p.title}"
          loading="lazy"
          onerror="this.style.display='none';this.parentElement.classList.add('img-error');"
        />
      </div>
      <span class="product-tag">
        <i class="${p.tagIcon}"></i> ${p.tag}
      </span>`;
    track.appendChild(card);
  });
  carouselIdx = 0;
  updateCarouselBtns();
}

function slideCarousel(dir) {
  const track = document.getElementById("product-track");
  const cards = track.querySelectorAll(".product-card");
  if (!cards.length) return;
  const cardW   = cards[0].offsetWidth + 24;
  const visible = Math.max(1, Math.floor(track.parentElement.offsetWidth / cardW));
  const max     = Math.max(0, cards.length - visible);
  carouselIdx   = Math.max(0, Math.min(carouselIdx + dir, max));
  track.style.transform = `translateX(-${carouselIdx * cardW}px)`;
  updateCarouselBtns();
}

function updateCarouselBtns() {
  const track   = document.getElementById("product-track");
  const cards   = track.querySelectorAll(".product-card");
  const btns    = document.querySelectorAll(".swiper-btn");
  if (!cards.length || !btns.length) return;
  const cardW   = cards[0].offsetWidth + 24;
  const visible = Math.max(1, Math.floor(track.parentElement.offsetWidth / cardW));
  const max     = Math.max(0, cards.length - visible);
  btns[0].style.opacity = carouselIdx <= 0   ? "0.4" : "1";
  btns[1].style.opacity = carouselIdx >= max ? "0.4" : "1";
}

window.addEventListener("resize", () => {
  carouselIdx = 0;
  const track = document.getElementById("product-track");
  track.style.transform = "translateX(0)";
  updateCarouselBtns();
});

function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  const ham  = document.querySelector(".hamburger");
  menu.classList.toggle("open");
  ham && ham.classList.toggle("active");
}

async function loadData() {
  const grid  = document.getElementById("features-grid");
  const track = document.getElementById("product-track");

  showLoading(grid,  "Loading features...");
  showLoading(track, "Loading products...");

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    const data = await res.json();

    renderHero(data.hero);
    renderFeatures(data.features);
    renderProducts(data.products);

  } catch (err) {
    console.error("Fetch failed:", err);
    showError(grid,  "Could not load features. Please check your connection.", loadData);
    showError(track, "Could not load products. Please check your connection.", loadData);
  }
}

window.slideCarousel = slideCarousel;
window.toggleMenu    = toggleMenu;

document.addEventListener("DOMContentLoaded", loadData);