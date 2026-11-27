
const garden = document.getElementById("garden");
const bloomBtn = document.getElementById("bloomBtn");
const intro = document.getElementById("intro");
const hearts = document.getElementById("hearts");

let hasBloomed = false;

bloomBtn.addEventListener("click", () => {
  if (!hasBloomed) {
    hasBloomed = true;

    garden.classList.add("bloomed");
    document.querySelector(".scene").classList.add("revealed");

    intro.textContent = "Every petal is a little reminder of my attention for you.";
    bloomBtn.textContent = "❤️ Bloomed with love";

    releaseHearts(24);
  } else {
    releaseHearts(10);
  }
});

function releaseHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = ["♥", "♡", "❤", "✦"][
      Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = 12 + Math.random() * 18 + "px";
    heart.style.animationDelay = Math.random() * 1.5 + "s";
    heart.style.animationDuration = 4 + Math.random() * 3 + "s";

    hearts.appendChild(heart);

    heart.addEventListener("animationend", () => heart.remove());
  }
}
