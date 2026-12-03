
let board = document.getElementById("board");

let player1 = 1;
let player2 = 1;

let currentPlayer = 1;

let snakes = {
    99: 54,
    70: 55,
    52: 42,
    25: 2,
    95: 72
};

let ladders = {
    6: 25,
    11: 40,
    17: 69,
    46: 90,
    60: 85
};

// Create board
for (let row = 9; row >= 0; row--) {

    for (let col = 0; col < 10; col++) {

        let number;

        if (row % 2 === 0) {
            number = row * 10 + col + 1;
        } else {
            number = row * 10 + (9 - col) + 1;
        }

        let cell = document.createElement("div");

        cell.className = "cell";
        cell.id = "cell" + number;

        cell.innerHTML = number;

        if (snakes[number]) {
            cell.classList.add("snake");
            cell.innerHTML += "<br>🐍";
        }

        if (ladders[number]) {
            cell.classList.add("ladder");
            cell.innerHTML += "<br>🪜";
        }

        board.appendChild(cell);
    }
}

// Display players
function updateBoard() {

    document.querySelectorAll(".player").forEach(p => p.remove());

    addPlayer(player1, "🔴");
    addPlayer(player2, "🔵");
}

function addPlayer(position, symbol) {

    let cell = document.getElementById("cell" + position);

    let player = document.createElement("span");

    player.className = "player";
    player.innerText = symbol;

    cell.appendChild(player);
}

// Roll dice
function rollDice() {

    let dice = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice").innerText = dice;

    let position = currentPlayer === 1 ? player1 : player2;

    if (position + dice <= 100) {
        position += dice;

        if (snakes[position]) {
            position = snakes[position];
            document.getElementById("message").innerText =
                "Oops! Snake bites Player " + currentPlayer;
        }

        else if (ladders[position]) {
            position = ladders[position];
            document.getElementById("message").innerText =
                "Great! Ladder helps Player " + currentPlayer;
        }

        else {
            document.getElementById("message").innerText =
                "Player " + currentPlayer + " moved!";
        }

        if (currentPlayer === 1) {
            player1 = position;
        } else {
            player2 = position;
        }

        updateBoard();

        if (position === 100) {
            document.getElementById("message").innerText =
                "🎉 Player " + currentPlayer + " Wins!";
            return;
        }

    } else {
        document.getElementById("message").innerText =
            "Player " + currentPlayer + " needs exact number to win!";
    }

    currentPlayer = currentPlayer === 1 ? 2 : 1;

    document.getElementById("message").innerText +=
        " | Player " + currentPlayer + " Turn";
}

// Reset game
function resetGame() {

    player1 = 1;
    player2 = 1;
    currentPlayer = 1;

    document.getElementById("dice").innerText = 0;
    document.getElementById("message").innerText = "Player 1 Turn";

    updateBoard();
}

updateBoard();
