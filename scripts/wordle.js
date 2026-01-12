window.onload = function () {
    const board = document.getElementById("board");
    const guessButton = document.getElementById("guessButton");
    const guessInput = document.getElementById("guessInput");
    const newGameButton = document.getElementById("newGameButton");
    const message = document.getElementById("message");

    const words = [
        "table", "chair", "piano", "mouse", "house",
        "plant", "brain", "cloud", "beach", "fruit"
    ];

    let word = "";
    let tries = 0;
    let gameOver = false;

    function generateBoard() {
        board.innerHTML = "";
        for (let i = 0; i < 6; i++) {
            let row = document.createElement("div");
            row.classList.add("row");
            board.append(row);

            for (let j = 0; j < 5; j++) {
                let cell = document.createElement("div");
                cell.classList.add("cell");
                cell.setAttribute("data-row", i);
                cell.setAttribute("data-column", j);

                let span = document.createElement("span");
                cell.append(span);

                row.append(cell);
            }
        }
    }

    function startGame() {
        tries = 0;
        gameOver = false;
        message.textContent = "";
        newGameButton.style.display = "none";
        word = words[Math.floor(Math.random() * words.length)];
        guessInput.value = "";
        generateBoard();
    }

    startGame();

    function endGame(win) {
        gameOver = true;
        if (win) message.textContent = "You won!";
        else message.textContent = "You lost! The word was: " + word.toUpperCase();
        newGameButton.style.display = "block";
    }

    function animateCell(cell, colorClass, delay) {
        setTimeout(() => {
            cell.firstChild.classList.add("flip");
        }, delay);

        setTimeout(() => {
            cell.classList.add(colorClass);
            cell.firstChild.classList.remove("flip");
        }, delay + 150);
    }

    function checkGuess() {
        if (gameOver) return;

        let guess = guessInput.value.toLowerCase();
        if (guess.length !== 5) {
            message.textContent = "Guess must be exactly 5 letters.";
            return;
        }

        message.textContent = "";

        let target = word.split("");
        let guessArr = guess.split("");
        let result = ["red", "red", "red", "red", "red"];

        for (let i = 0; i < 5; i++) {
            if (guessArr[i] === target[i]) {
                result[i] = "green";
                target[i] = "_";
                guessArr[i] = "*";
            }
        }

        for (let i = 0; i < 5; i++) {
            if (result[i] === "green") continue;
            let index = target.indexOf(guessArr[i]);
            if (index !== -1) {
                result[i] = "yellow";
                target[index] = "_";
            }
        }

        for (let i = 0; i < 5; i++) {
            let cell = document.querySelector(
                `[data-row="${tries}"][data-column="${i}"]`
            );
            cell.firstChild.textContent = guess[i];
            animateCell(cell, result[i], i * 200);
        }

        if (guess === word) {
            setTimeout(() => endGame(true), 1200);
            return;
        }

        if (tries === 5) {
            setTimeout(() => endGame(false), 1200);
            return;
        }

        tries++;
        guessInput.value = "";
    }

    guessButton.addEventListener("click", checkGuess);
    guessInput.addEventListener("keydown", e => {
        if (e.key === "Enter") checkGuess();
    });
    newGameButton.addEventListener("click", startGame);
};
