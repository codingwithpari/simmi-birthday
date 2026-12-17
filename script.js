
// =====================================
// SIMMI BIRTHDAY WEBSITE
// MADE WITH LOVE BY PARI ❤️
// =====================================

// Background stars
const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";
  stars.appendChild(star);
}

// Welcome surprise
function startSurprise() {
  document.getElementById("sorry").scrollIntoView({
    behavior: "smooth"
  });

  launchConfetti();
}

// Confetti effect
function launchConfetti() {
  const symbols = ["✨", "⭐", "💛", "🎉", "❤️", "👑"];

  for (let i = 0; i < 45; i++) {
    const particle = document.createElement("div");

    particle.innerHTML =
      symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.position = "fixed";
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = "-30px";
    particle.style.fontSize = "20px";
    particle.style.zIndex = "20";
    particle.style.pointerEvents = "none";

    document.body.appendChild(particle);

    const duration = 2000 + Math.random() * 2500;

    particle.animate([
      { transform: "translateY(0) rotate(0deg)", opacity: 1 },
      {
        transform:
          `translateY(${window.innerHeight + 100}px) rotate(500deg)`,
        opacity: 0
      }
    ], {
      duration: duration,
      easing: "ease-in"
    });

    setTimeout(() => particle.remove(), duration);
  }
}

// Birthday candle
let candleBlown = false;

function blowCandle() {
  const flame = document.getElementById("flame");
  const message = document.getElementById("cakeMessage");

  if (!candleBlown) {
    flame.style.display = "none";

    message.innerHTML =
      "🎉 HAPPY BIRTHDAY SIMMI! 🎂<br>May all your wishes come true! ❤️";

    candleBlown = true;
    launchConfetti();

  } else {
    message.innerHTML =
      "DON, candle toh already bujh chuki hai! 😂❤️";
  }
}

// Last surprise popup
function showFinalSurprise() {
  document.getElementById("popup").style.display = "flex";
  launchConfetti();
}

// Close popup
function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// Close popup by clicking outside
document.getElementById("popup").addEventListener("click", function(event) {
  if (event.target === this) {
    closePopup();
  }
});

console.log("SIMMI BIRTHDAY WEBSITE LOADED SUCCESSFULLY 👑");
