const bgCount = 6;
const loadedBackgrounds = [];
let i = 1;
let bg = loadBackground(i);
if (bg.complete) {
  loadedBackgrounds.push(i);
  i++;
  startTheShow(1);
} else {
  await sleep(1700);
  if (bg.complete) {
    loadedBackgrounds.push(i);
    i++;
    startTheShow(1);
  } else {
    bg.src = "";
    bg = loadBackground("fallback");
    bg.addEventListener("load", () => {
      loadedBackgrounds.push("fallback");
      startTheShow("fallback");
    });
  }
}

function hideSpinner() {
  document.querySelector(".content").style.visibility = "visible";
  document.querySelector(".spinner-wrap").remove();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function loadBackground(i) {
  const img = new Image();
  img.src = `images/backgrounds/${i}.avif`;
  return img;
}

function hydrate() {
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
}

function startTheShow(name) {
  hideSpinner();

  const bg1 = document.querySelector(".bg1");
  const bg2 = document.querySelector(".bg2");

  bg1.style.backgroundImage = `url("images/backgrounds/${name}.avif")`;

  let currentBackground = 1;
  let showingBg1 = true;

  setInterval(() => {
    if (currentBackground + 1 <= bgCount) {
      const testImage = new Image();
      testImage.src = `images/backgrounds/${currentBackground + 1}.avif`;
      if (!testImage.complete) return;
    }

    currentBackground = (currentBackground % bgCount) + 1;

    const visible = showingBg1 ? bg1 : bg2;
    const hidden = showingBg1 ? bg2 : bg1;

    // Load next image into the hidden layer
    hidden.style.backgroundImage = `url("images/backgrounds/${currentBackground}.avif")`;

    // Fade
    hidden.style.opacity = "1";
    visible.style.opacity = "0";

    showingBg1 = !showingBg1;
  }, 5000);

  document.body.classList.remove("loading");
  document.body.classList.add("loaded");
  hydrate();

  loadBackground = (i) => {
    const img = new Image();
    img.src = `images/backgrounds/${i}.avif`;
    img.addEventListener("load", () => {
      i++;
      if (i > bgCount) return;
      loadBackground(i);
    });
  };
  loadBackground(i);
}
