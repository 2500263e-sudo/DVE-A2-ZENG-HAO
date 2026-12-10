const viewer = document.querySelector("#product-viewer");
const status = document.querySelector("#model-status");
const toast = document.querySelector("#toast");
let basketItems = 0;
let toastTimer;

const animationNames = ["table_height", "table_rotate", "table_extension"];
const animationAtEnd = new Map(animationNames.map((name) => [name, false]));
let currentAnimation = null;
let currentDirection = 1;
let playbackRequest = 0;

let playAllQueue = [];
let isPlayingAll = false;
let playAllAtEnd = false;
let playAllDirection = 1;

viewer.addEventListener("load", () => {
  status.classList.add("is-hidden");
});
viewer.addEventListener("error", () => {
  status.textContent = "Model could not load. Check that DVEa2.glb is beside index.html.";
  status.classList.remove("is-hidden");
});

// Disable crossfades so repeated forward/reverse playback starts exactly at its endpoint.
viewer.animationCrossfadeDuration = 0;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

document.querySelectorAll("[data-variant]").forEach((button) => {
  button.addEventListener("click", () => {
    viewer.variantName = button.dataset.variant;
    document.querySelectorAll("[data-variant]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelector("#finish-current").textContent = button.dataset.label;
  });
});

const viewOrbits = {
  front: "0deg 55deg 135%",
  top: "0deg 8deg 145%",
  side: "90deg 55deg 135%"
};
document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    viewer.cameraTarget = "0m 0.117m 0m";
    viewer.cameraOrbit = viewOrbits[button.dataset.view];
    document.querySelectorAll("[data-view]").forEach((item) => item.classList.toggle("selected", item === button));
  });
});

function clearAnimationSelection() {
  document.querySelectorAll("[data-animation]").forEach((item) => item.classList.remove("selected"));
}

async function playAnimation(name, direction, fromQueue = false) {
  const request = ++playbackRequest;
  if (!fromQueue) {
    isPlayingAll = false;
    playAllQueue = [];
  }

  viewer.pause();
  viewer.timeScale = 1;
  viewer.animationName = name;
  await viewer.updateComplete;
  if (request !== playbackRequest) return;

  currentAnimation = name;
  currentDirection = direction;
  viewer.currentTime = direction > 0 ? 0 : viewer.duration;
  viewer.timeScale = direction;
  viewer.play({ repetitions: 1 });

  document.querySelectorAll("[data-animation]").forEach((item) => {
    item.classList.toggle("selected", item.dataset.animation === name);
  });
}

document.querySelectorAll("[data-animation]").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.animation;
    const direction = animationAtEnd.get(name) ? -1 : 1;
    playAnimation(name, direction);
  });
});

function finishCurrentAnimation() {
  if (!currentAnimation) return;

  viewer.pause();
  viewer.timeScale = 1;

  if (currentDirection > 0) {
    // Hold the final pose. The next click on this animation will reverse it.
    viewer.currentTime = viewer.duration;
    animationAtEnd.set(currentAnimation, true);
  } else {
    // Hold the original pose. The next click will play forward again.
    viewer.currentTime = 0;
    animationAtEnd.set(currentAnimation, false);
  }

  if (isPlayingAll) {
    playNextInQueue();
  } else {
    clearAnimationSelection();
  }
}

viewer.addEventListener("finished", finishCurrentAnimation);

document.querySelector("#pause-animation").addEventListener("click", () => {
  playbackRequest += 1;
  isPlayingAll = false;
  playAllQueue = [];
  viewer.pause();
  viewer.timeScale = 1;
  clearAnimationSelection();
});

function playNextInQueue() {
  if (!isPlayingAll || playAllQueue.length === 0) {
    isPlayingAll = false;
    playAllAtEnd = playAllDirection > 0;
    clearAnimationSelection();
    return;
  }
  const nextName = playAllQueue.shift();
  playAnimation(nextName, playAllDirection, true);
}

document.querySelector("#play-all").addEventListener("click", () => {
  playbackRequest += 1;
  viewer.pause();

  playAllDirection = playAllAtEnd ? -1 : 1;
  playAllQueue = playAllDirection > 0
    ? [...animationNames]
    : [...animationNames].reverse();
  isPlayingAll = true;
  playNextInQueue();
});

const hotspotButtons = [...document.querySelectorAll(".hotspot")];
const showHotspotsButton = document.querySelector("#toggle-hotspots");
const hideHotspotsButton = document.querySelector("#hide-hotspots");
function setHotspotsVisible(visible) {
  hotspotButtons.forEach((button) => { button.hidden = !visible; });
  showHotspotsButton.classList.toggle("selected", visible);
  hideHotspotsButton.classList.toggle("selected", !visible);
  showHotspotsButton.setAttribute("aria-pressed", String(visible));
  hideHotspotsButton.setAttribute("aria-pressed", String(!visible));
  if (!visible) document.querySelector("#hotspot-card").hidden = true;
}
showHotspotsButton.addEventListener("click", () => setHotspotsVisible(true));
hideHotspotsButton.addEventListener("click", () => setHotspotsVisible(false));
hotspotButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#hotspot-title").textContent = button.dataset.title;
    document.querySelector("#hotspot-copy").textContent = button.dataset.copy;
    document.querySelector("#hotspot-card").hidden = false;
  });
});
document.querySelector("#close-hotspot-card").addEventListener("click", () => {
  document.querySelector("#hotspot-card").hidden = true;
});

document.querySelector("#add-to-basket").addEventListener("click", () => {
  basketItems += 1;
  document.querySelector("#basket-count").textContent = basketItems;
  document.querySelector(".basket").setAttribute("aria-label", "Basket, " + basketItems + " items");
  showToast("CASTLGLIDE added to your basket.");
});
document.querySelector("#consultation").addEventListener("click", () => {
  showToast("This is a student concept preview; store booking is not connected.");
});
