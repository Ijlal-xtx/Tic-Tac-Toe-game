function drawBoard() {
  const mainContainerElement = document.querySelector(".main-container");

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.className = "box";

    mainContainerElement.appendChild(cell);
  }
}

drawBoard();

const cells = document.querySelectorAll(".box");
let player1Turn = true;
let player2Turn = false;
let player1Won = false;
let player2Won = false;
let draw = false;
cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (player1Won || player2Won || draw) {
      return;
    }
    if (player1Turn && cell.textContent === "") {
      cell.textContent = "X";
      player1Turn = false;
      player2Turn = true;
      checkWinCondition();
      giveFeedback();
    }
    if (player2Turn && cell.textContent === "") {
      cell.textContent = "O";
      player2Turn = false;
      player1Turn = true;
      checkWinCondition();
      giveFeedback();
    }
  });
});
feedbackElement = document.querySelector(".feedback");
let defaultStyle = {
  color:'black',
  backgroundColor:"white"
}
function giveFeedback() {
  if (draw) {
    feedbackElement.textContent = "Draw";
    feedbackElement.style.backgroundColor = "yellow";
  } else if (player1Won) {
    feedbackElement.textContent = "Player X Won";
    feedbackElement.style.backgroundColor = "green";
    feedbackElement.style.color = "white";
  } else if (player2Won) {
    feedbackElement.textContent = "Player O Won";
    feedbackElement.style.backgroundColor = "green";
    feedbackElement.style.color = "white";
  } else if (player1Turn) {
    feedbackElement.textContent = "Player X Turn";
  } else if (player2Turn) {
    feedbackElement.textContent = "Player O Turn";
  }
}
const winPatternArray = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function checkWinCondition() {
  let board = Array.from(cells).map((cell) => cell.textContent);

  for (let pattern of winPatternArray) {
    let a = board[pattern[0]];
    let b = board[pattern[1]];
    let c = board[pattern[2]];

    if (a === b && b === c && c === a && a === "X") {
      player1Won = true;
      player1Turn = false;
      player2Turn = false;
      giveFeedback();
      return;
    } else if (a === b && b === c && c === a && a === "O") {
      player2Won = true;
      player1Turn = false;
      player2Turn = false;
      giveFeedback();
      return;
    }
  }
  if (!player1Won && !player2Won && board.every((cell) => cell !== "")) {
    draw = true;
    player1Turn = false;
    player2Turn = false;
    giveFeedback();
    return;
  }
}

const restartButton = document.querySelector(".restart-btn");
restartButton.addEventListener("click", RestartGame);
function RestartGame() {
  player1Turn = true;
  player2Turn = false;
  player1Won = false;
  player2Won = false;
  draw = false;
  feedbackElement.style.backgroundColor = defaultStyle.backgroundColor
  feedbackElement.style.color = defaultStyle.color
  feedbackElement.textContent = "Player X Turn";
  cells.forEach((cell) => (cell.textContent = ""));
  giveFeedback();
}

giveFeedback();
