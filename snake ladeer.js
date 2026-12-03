
let board = document.getElementById("chessboard");

let pieces = [
    ["♜","♞","♝","♛","♚","♝","♞","♜"],
    ["♟","♟","♟","♟","♟","♟","♟","♟"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["♙","♙","♙","♙","♙","♙","♙","♙"],
    ["♖","♘","♗","♕","♔","♗","♘","♖"]
];

for (let row = 0; row < 8; row++) {

    for (let col = 0; col < 8; col++) {

        let square = document.createElement("div");

        square.classList.add("square");

        if ((row + col) % 2 == 0) {
            square.classList.add("white");
        } else {
            square.classList.add("black");
        }

        square.innerText = pieces[row][col];

        board.appendChild(square);
    }
}
