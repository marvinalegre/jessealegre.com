const img = new Image();
img.src = "./images/backgrounds/1.avif";
img.addEventListener("load", () => {
  document.body.classList.remove("loading");
  document.body.classList.add("loaded");
});

const bgCount = 6;
const images = [];
for (let i = 1; i <= bgCount; i++) {
  images.push(`./images/backgrounds/${i}.avif`);
}

const bg1 = document.querySelector(".bg1");
const bg2 = document.querySelector(".bg2");

let currentImage = 0;
let showingBg1 = true;

// Initial image
bg1.style.backgroundImage = `url("${images[currentImage]}")`;

setInterval(() => {
  currentImage = (currentImage + 1) % images.length;

  const visible = showingBg1 ? bg1 : bg2;
  const hidden = showingBg1 ? bg2 : bg1;

  // Load next image into the hidden layer
  hidden.style.backgroundImage = `url("${images[currentImage]}")`;

  // Fade
  hidden.style.opacity = "1";
  visible.style.opacity = "0";

  showingBg1 = !showingBg1;
}, 5000);

async function preloadImages() {
  for (const src of images) {
    await new Promise((resolve) => {
      const img = new Image();
      img.onload = resolve;
      img.onerror = resolve;
      img.src = src;
    });
  }
}
preloadImages();

const menuBtn = document.getElementById("menuBtn");
const sideNav = document.querySelector(".side-nav");
const overlay = document.getElementById("overlay");
const h1 = document.querySelector("h1");
const header = document.querySelector("header");
const hr = document.querySelector("hr");
const square = document.querySelector(".square");

if (window.innerHeight < sideNav.offsetHeight + header.offsetHeight) {
  sideNav.style.height = window.innerHeight - header.offsetHeight;
}

function openMenu() {
  sideNav.classList.add("open");
  overlay.classList.add("show");
  h1.style.visibility = "hidden";
  hr.style.visibility = "hidden";
  square.style.visibility = "hidden";
  menuBtn.style.visibility = "hidden";
}

function closeMenu() {
  sideNav.classList.remove("open");
  overlay.classList.remove("show");
  h1.style.visibility = "visible";
  hr.style.visibility = "visible";
  square.style.visibility = "visible";
  menuBtn.style.visibility = "visible";
}

menuBtn.addEventListener("click", openMenu);
overlay.addEventListener("click", closeMenu);
