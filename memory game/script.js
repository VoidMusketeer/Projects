function createSvgCard(label, backgroundColor, accentColor) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="10" fill="${backgroundColor}" />
      <circle cx="50" cy="38" r="22" fill="${accentColor}" opacity="0.9" />
      <rect x="24" y="57" width="52" height="20" rx="6" fill="${accentColor}" opacity="0.9" />
      <text x="50" y="71" font-family="Arial, sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#222">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const cardSets = {
  classic: {
    name: "Classic",
    description: "Original picture cards",
    cards: [
      "https://picsum.photos/id/237/100/100",
      "https://picsum.photos/id/238/100/100",
      "https://picsum.photos/id/239/100/100",
      "https://picsum.photos/id/240/100/100",
      "https://picsum.photos/id/241/100/100",
      "https://picsum.photos/id/242/100/100",
      "https://picsum.photos/id/243/100/100",
      "https://picsum.photos/id/244/100/100",
    ],
  },
  drinks: {
    name: "Beer & Whisky",
    description: "Beer, whisky and bar themed cards",
    cards: [
      "https://i.imgur.com/SabN2NG.jpeg",
      "https://i.imgur.com/W4eAZX5.jpeg",
      "https://i.imgur.com/qomzXUk.jpeg",
      "https://i.imgur.com/BYsp7vLY.png",
      "https://i.imgur.com/IcXBmMX.png",
      "https://i.imgur.com/kehexP0.png",
      "https://i.imgur.com/qbJfaXg.jpeg",
      "https://i.imgur.com/gTWIRUr.png",
    ],
  },
  cats: {
    name: "Cats",
    description: "Different cat cards",
    cards: [
      "https://raw.githubusercontent.com/AtharvaTaras/Cat-Images-Dataset/master/ragdoll%20cat/Image_1.jpg",
      "https://raw.githubusercontent.com/AtharvaTaras/Cat-Images-Dataset/master/cat%20images/Image_10.jpg",
      "https://raw.githubusercontent.com/AtharvaTaras/Cat-Images-Dataset/master/cat%20images/Image_116.jpg",
      "https://raw.githubusercontent.com/AtharvaTaras/Cat-Images-Dataset/master/domestic%20cat/Image_106.jpg",
      "https://raw.githubusercontent.com/AtharvaTaras/Cat-Images-Dataset/master/pet%20cat/Image_107.jpg",
      "https://raw.githubusercontent.com/AtharvaTaras/Cat-Images-Dataset/master/pet%20cat/Image_1.jpg",
      "https://raw.githubusercontent.com/AtharvaTaras/Cat-Images-Dataset/master/pet%20cat/Image_102.jpg",
      "https://raw.githubusercontent.com/AtharvaTaras/Cat-Images-Dataset/master/pet%20cat/Image_140.jpg",
    ],
  },
};

const setPage = document.getElementById("set-page");
const gamePage = document.getElementById("game-page");
const cardSetOptions = document.getElementById("card-set-options");
const gameBoard = document.getElementById("game-board");
const backButton = document.getElementById("back-button");
const resetButton = document.getElementById("reset-button");
const startButton = document.getElementById("start-button");
const endButton = document.getElementById("end-button");
const timerElement = document.getElementById("timer");
const flipCounterElement = document.getElementById("flip-counter");

const GAME_TIME_SECONDS = 60;

let cards = [];
let selectedCards = [];
let isBoardLocked = false;
let isGameStarted = false;
let isGameOver = false;
let seconds = GAME_TIME_SECONDS;
let timerInterval = null;
let comparisonTimeout = null;
let flipCounter = 0;

timerElement.textContent = formatTime(seconds);
backButton.addEventListener("click", backToSelection);
resetButton.addEventListener("click", resetGame);
startButton.addEventListener("click", startGame);
endButton.addEventListener("click", endGameEarly);

function renderCardSetOptions() {
  Object.keys(cardSets).forEach((setKey) => {
    const cardSet = cardSets[setKey];
    const button = document.createElement("button");
    button.classList.add("card-set-button");
    button.type = "button";
    button.dataset.set = setKey;

    button.innerHTML = `
      <img src="${cardSet.cards[0]}" alt="${cardSet.name}" />
      <strong>${cardSet.name}</strong>
      <span>${cardSet.description}</span>
    `;

    button.addEventListener("click", () => chooseCardSet(setKey));
    cardSetOptions.appendChild(button);
  });
}

function chooseCardSet(setKey) {
  cards = cardSets[setKey].cards;
  setPage.classList.add("hidden");
  gamePage.classList.remove("hidden");
  resetGame();
}

function backToSelection() {
  stopTimer();
  clearTimeout(comparisonTimeout);

  cards = [];
  selectedCards = [];
  isBoardLocked = false;
  isGameStarted = false;
  isGameOver = false;
  seconds = GAME_TIME_SECONDS;
  flipCounter = 0;
  comparisonTimeout = null;

  timerElement.textContent = formatTime(seconds);
  flipCounterElement.textContent = flipCounter;
  startButton.disabled = false;
  endButton.disabled = true;
  gameBoard.innerHTML = "";

  gamePage.classList.add("hidden");
  setPage.classList.remove("hidden");
}

function startGame() {
  if (isGameStarted) return;

  isGameStarted = true;
  startButton.disabled = true;
  endButton.disabled = false;

  timerInterval = setInterval(() => {
    seconds--;
    timerElement.textContent = formatTime(seconds);

    if (seconds === 0) {
      loseGame("Time is over, you lost!");
    }
  }, 1000);
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function winGame() {
  isGameOver = true;
  isBoardLocked = true;
  endButton.disabled = true;
  stopTimer();
  alert("Bravo, you won!");
}

function loseGame(message) {
  isGameOver = true;
  isBoardLocked = true;
  endButton.disabled = true;
  stopTimer();
  alert(message);
}

function endGameEarly() {
  if (!isGameStarted || isGameOver) return;

  loseGame("You ended the game early, you lost!");
}

function resetGame() {
  stopTimer();
  clearTimeout(comparisonTimeout);

  selectedCards = [];
  isBoardLocked = false;
  isGameStarted = false;
  isGameOver = false;
  seconds = GAME_TIME_SECONDS;
  flipCounter = 0;
  comparisonTimeout = null;

  timerElement.textContent = formatTime(seconds);
  flipCounterElement.textContent = flipCounter;
  startButton.disabled = false;
  endButton.disabled = true;

  renderCards();
}

function createCard(cardUrl) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.value = cardUrl;

  const cardContent = document.createElement("img");
  cardContent.classList.add("card-content");
  cardContent.src = cardUrl;
  cardContent.alt = "Memory card";

  card.appendChild(cardContent);
  card.addEventListener("click", onCardClick);

  return card;
}

function duplicateArray(arraySimple) {
  let arrayDouble = [];
  arrayDouble.push(...arraySimple);
  arrayDouble.push(...arraySimple);

  return arrayDouble;
}

function shuffleArray(arrayToshuffle) {
  const arrayShuffled = arrayToshuffle.sort(() => 0.5 - Math.random());
  return arrayShuffled;
}

function onCardClick(e) {
  if (!isGameStarted) return;
  if (isGameOver) return;
  if (isBoardLocked) return;

  const card = e.currentTarget;

  if (card.classList.contains("flip") || card.classList.contains("matched")) {
    return;
  }

  card.classList.add("flip");
  flipCounter++;
  flipCounterElement.textContent = flipCounter;
  selectedCards.push(card);

  if (selectedCards.length === 2) {
    isBoardLocked = true;

    comparisonTimeout = setTimeout(() => {
      if (isGameOver) return;

      if (selectedCards[0].dataset.value === selectedCards[1].dataset.value) {
        selectedCards[0].classList.add("matched");
        selectedCards[1].classList.add("matched");

        selectedCards[0].removeEventListener("click", onCardClick);
        selectedCards[1].removeEventListener("click", onCardClick);

        const allCardsNotMatched = document.querySelectorAll(
          ".card:not(.matched)",
        );

        if (allCardsNotMatched.length === 0) {
          winGame();
        }
      } else {
        selectedCards[0].classList.remove("flip");
        selectedCards[1].classList.remove("flip");
      }

      selectedCards = [];
      isBoardLocked = false;
      comparisonTimeout = null;
    }, 1000);
  }
}

function renderCards() {
  gameBoard.innerHTML = "";

  let allCards = duplicateArray(cards);
  allCards = shuffleArray(allCards);

  allCards.forEach((card) => {
    const cardHtml = createCard(card);
    gameBoard.appendChild(cardHtml);
  });
}

renderCardSetOptions();
