const startBtn = document.getElementById("startBtn");
const photoModal = document.getElementById("photoModal");
const letterModal = document.getElementById("letterModal");
const wishBtn = document.getElementById("wishBtn");
const cake = document.querySelector(".cake");
const wishMessage = document.getElementById("wishMessage");

startBtn.addEventListener("click", () => {
  document.getElementById("intro").scrollIntoView({ behavior: "smooth" });
  burstHearts(12);
});

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.getElementById("modalTitle").textContent = card.dataset.title;
    document.getElementById("modalCaption").textContent = card.dataset.caption;
    photoModal.classList.add("show");
  });
});

document.getElementById("closePhoto").addEventListener("click", () => photoModal.classList.remove("show"));
document.getElementById("letterBtn").addEventListener("click", () => letterModal.classList.add("show"));
document.getElementById("closeLetter").addEventListener("click", () => letterModal.classList.remove("show"));

[photoModal, letterModal].forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.classList.remove("show");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    photoModal.classList.remove("show");
    letterModal.classList.remove("show");
  }
});

wishBtn.addEventListener("click", () => {
  cake.classList.add("blown");
  wishMessage.textContent = "May your wishes find their way to you. Happy birthday, Bubb! ♡";
  burstHearts(28);
  wishBtn.textContent = "Wish sent ♡";
  wishBtn.disabled = true;
});

document.getElementById("backTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function burstHearts(amount) {
  const symbols = ["♡", "✧", "♥", "✿"];
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "pop";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${8 + Math.random() * 84}%`;
    heart.style.top = `${35 + Math.random() * 35}%`;
    heart.style.color = "#c47e93";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
  }
}

// Subtle floating hearts in the background.
const floating = document.getElementById("floatingHearts");
function addFloatingHeart() {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > .5 ? "♡" : "✧";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${10 + Math.random() * 13}px`;
  heart.style.animationDuration = `${6 + Math.random() * 5}s`;
  floating.appendChild(heart);
  setTimeout(() => heart.remove(), 11000);
}
setInterval(addFloatingHeart, 1500);

// Reveal sections as they enter the screen.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));

// Optional local background music. Add music.mp3 to the project and uncomment
// the <source> tag in index.html. Browsers require a user tap before playback.
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
musicToggle.addEventListener("click", async () => {
  if (!music.querySelector("source")) {
    musicLabel.textContent = "Add your music ♡";
    return;
  }
  try {
    if (music.paused) {
      await music.play();
      musicLabel.textContent = "Music on";
    } else {
      music.pause();
      musicLabel.textContent = "Music off";
    }
  } catch {
    musicLabel.textContent = "Tap to play";
  }
});
