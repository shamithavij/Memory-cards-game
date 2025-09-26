const gridContainer = document.querySelector(".grid-container");
let cards = [];
let firstCard, secondCard;
let lockBoard = false;
let score = 0;
let timer = 0;
let timerInterval;

// Sounds
const flipSound = new Audio("pop.mp3");
const winSound = new Audio("vic.mp3");

// Load best time from localStorage
let bestTime = localStorage.getItem("bestTime") 
  ? parseInt(localStorage.getItem("bestTime")) 
  : null;

document.querySelector(".score").textContent = score;
document.querySelector(".timer").textContent = timer;
document.querySelector(".best-time").textContent = bestTime ? bestTime : "--";

// 12 fruit cards
cards = [
  { name: "chili", image: "chili.png" },
  { name: "lemon", image: "lemon.png" },
  { name: "cherries", image: "cherries.png" },
  { name: "grapes", image: "grapes.png" },
  { name: "orange", image: "orange.png" },
  { name: "pineapple", image: "pineapple.png" },
  { name: "strawberry", image: "strawberry.png" },
  { name: "tomato", image: "tomato.png" },
  { name: "watermelon", image: "watermelon.png" },
  { name: "apple", image: "apple.png" },
  { name: "kiwi", image: "kiwi.png" },
  { name: "banana", image: "bananas.png" },
];

// duplicate for pairs
cards = [...cards, ...cards];

shuffleCards();
generateCards();
startTimer();

function shuffleCards() {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
}

function generateCards() {
  gridContainer.innerHTML = "";
  for (let card of cards) {
    const cardElement = document.createElement("div");
    cardElement.classList.add("card");
    cardElement.setAttribute("data-name", card.name);
    cardElement.innerHTML = `
      <div class="front">
        <img class="front-image" src="${card.image}" alt="${card.name}" />
      </div>
      <div class="back"></div>
    `;
    gridContainer.appendChild(cardElement);
    cardElement.addEventListener("click", flipCard);
  }
}

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flipped");

  // play flip sound
  flipSound.currentTime = 0;
  flipSound.play();

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  lockBoard = true;
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.name === secondCard.dataset.name;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  score++;
  document.querySelector(".score").textContent = score;

  // check win condition
  if (score === cards.length / 2) {
    clearInterval(timerInterval);
    winSound.play();

    // update best time if necessary
    if (!bestTime || timer < bestTime) {
      bestTime = timer;
      localStorage.setItem("bestTime", bestTime);
      document.querySelector(".best-time").textContent = bestTime;
      alert(`🎉 New Best Time: ${bestTime} sec!`);
    } else {
      alert(`🎉 You Win! Time taken: ${timer} seconds`);
    }
  }

  resetBoard();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    resetBoard();
  }, 1000);
}

function resetBoard() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function restart() {
  shuffleCards();
  score = 0;
  document.querySelector(".score").textContent = score;
  generateCards();
  resetBoard();
  resetTimer();
}

function startTimer() {
  timer = 0;
  timerInterval = setInterval(() => {
    timer++;
    document.querySelector(".timer").textContent = timer;
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  startTimer();
}
