const rows = 6;
const cols = 7;
let board = [];
let currentPlayer = "red";
let gameOver = false;

const boardContainer = document.getElementById("board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");

function createBoard() {
    boardContainer.innerHTML = "";
    board = Array(rows).fill().map(() => Array(cols).fill(""));

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");

            const disc = document.createElement("div");
            disc.classList.add("disc");
            cell.appendChild(disc);

            cell.addEventListener("click", () => dropDisc(c));
            boardContainer.appendChild(cell);
        }
    }
}

function dropDisc(col) {
    if (gameOver) return;

    for (let r = rows - 1; r >= 0; r--) {
        if (board[r][col] === "") {
            board[r][col] = currentPlayer;
            updateBoard();
            if (checkWin(r, col)) {
                statusText.textContent = `Player ${currentPlayer === "red" ? 1 : 2} Wins!`;
                gameOver = true;
            } else {
                currentPlayer = currentPlayer === "red" ? "yellow" : "red";
                statusText.textContent = `Player ${currentPlayer === "red" ? 1 : 2}'s Turn (${currentPlayer === "red" ? "Red" : "Yellow"})`;
            }
            return;
        }
    }
}

function updateBoard() {
    const discs = document.querySelectorAll(".disc");
    let index = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            discs[index].className = "disc";
            if (board[r][c]) {
                discs[index].classList.add(board[r][c]);
            }
            index++;
        }
    }
}

function checkWin(r, c) {
    return (
        checkDirection(r, c, 1, 0) || // vertical
        checkDirection(r, c, 0, 1) || // horizontal
        checkDirection(r, c, 1, 1) || // diagonal \
        checkDirection(r, c, 1, -1)   // diagonal /
    );
}

function checkDirection(r, c, dr, dc) {
    let count = 1;

    count += countDiscs(r, c, dr, dc);
    count += countDiscs(r, c, -dr, -dc);

    return count >= 4;
}

function countDiscs(r, c, dr, dc) {
    let rr = r + dr;
    let cc = c + dc;
    let count = 0;

    while (
        rr >= 0 && rr < rows &&
        cc >= 0 && cc < cols &&
        board[rr][cc] === currentPlayer
    ) {
        count++;
        rr += dr;
        cc += dc;
    }
    return count;
}

resetBtn.addEventListener("click", () => {
    currentPlayer = "red";
    gameOver = false;
    statusText.textContent = "Player 1's Turn (Red)";
    createBoard();
});

createBoard();
