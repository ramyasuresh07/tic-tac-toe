const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = false;
let gameMode = "";
let gameState = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

function setMode(mode) {
    gameMode = mode;
    restartGame();
    gameActive = true;
    statusText.textContent = "Player X's Turn";
}

function handleClick(e) {
    const index = e.target.dataset.index;

    if (gameState[index] !== "" || !gameActive) return;

    makeMove(index, currentPlayer);

    if (checkWinner()) return;

    if (gameMode === "ai" && currentPlayer === "O") {
        setTimeout(aiMove, 500);
    }
}

function makeMove(index, player) {
    gameState[index] = player;
    cells[index].textContent = player;
}

function aiMove() {
    let emptyCells = gameState
        .map((val, idx) => val === "" ? idx : null)
        .filter(val => val !== null);

    if (emptyCells.length === 0) return;

    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex, "O");

    checkWinner();
}

function checkWinner() {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        if (
            gameState[a] &&
            gameState[a] === gameState[b] &&
            gameState[a] === gameState[c]
        ) {
            statusText.textContent = `Player ${currentPlayer} Wins!`;
            gameActive = false;
            return true;
        }
    }

    if (!gameState.includes("")) {
        statusText.textContent = "Game Draw!";
        gameActive = false;
        return true;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    return false;
}

function restartGame() {
    gameState = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    cells.forEach(cell => cell.textContent = "");
    statusText.textContent = "Select Game Mode";
    gameActive = false;
}