const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const question = document.getElementById("question");
const bgMusic = document.getElementById("bgMusic");

let noClicks = 0;

const questions = [
  "¿Estás segura? 😏",
  "¿Segurisisísima? 🥺",
  "¿Pero bien segura segura? 😭",
  "Piénsalo otra vez 🙈",
  "No me rompas el corazón 💔",
  "Última oportunidad 😌"
];

document.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
  }
}, { once: true });

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", () => {
  noClicks++;
  question.innerText = questions[noClicks % questions.length];
  moveButton();
});

function moveButton() {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

yesBtn.addEventListener("click", () => {
  question.innerText = "Sabía que me ibas a decir que sí, mi chocolate 🍫💘";
  document.querySelector(".buttons").style.display = "none";
});
