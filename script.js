function openSurprise() {
  document.getElementById("card").classList.add("hidden");
  document.getElementById("gallery").classList.remove("hidden");

  const song = document.getElementById("loveSong");
  song.volume = 0.4; // soft romantic volume
  song.play();
}

const messages = [
  "You are the reason my heart smiles every day 💕",
  "This is one of those moments I'll cherish forever ♡",
  "Your love makes everything feel magical 😘"
];

function openPopup(index) {
  document.getElementById("popupContent").innerHTML = messages[index];
  const popup = document.getElementById("popup");
  popup.classList.remove("hidden");
  setTimeout(() => popup.classList.add("active"), 10);
}

function closePopup() {
  const popup = document.getElementById("popup");
  popup.classList.remove("active");
  setTimeout(() => popup.classList.add("hidden"), 400);
}