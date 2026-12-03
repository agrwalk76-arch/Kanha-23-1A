
<!DOCTYPE html>
<html>
<head>
    <title>Snake and Ladder Game</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>🐍 Snake and Ladder Game 🪜</h1>

    <div class="game-container">

        <div id="board"></div>

        <div class="controls">
            <h2>Dice: <span id="dice">0</span></h2>

            <button onclick="rollDice()">Roll Dice 🎲</button>

            <h3 id="message">Player 1 Turn</h3>

            <button onclick="resetGame()">New Game</button>
        </div>

    </div>

    <script src="script.js"></script>

</body>
</html>
