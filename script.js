// Gameboard display
function Gameboard() {
    const rows = 3;
    const columns = 3;
    const board = [];

    // create display area
    for (let i = 0; i < rows; i++) {
        board[i] = [];

        for (let j = 0; j < columns; j++) {
            // set each cell data
            board[i].push(Cell());
        }
    }
    // reset board
    const resetBoard = () => {
        board.forEach(row => {
            row.forEach(cell => cell.resetValue());
        });
    }
    
    // variable for UI
    const getBoard = () => board;

    // map value each row, and each column 
    const printBoard = () => {
        // gameboard display on console
        const boardWithValue = board.map((row) => 
            row.map((cell) => cell.getValue())
        );
        console.table(boardWithValue);
    }

    // Add player's mark to a board
    const addMark = (player, row, col) => {
        if (board[row][col].getValue() === 0) {
            board[row][col].addMark(player);
            // printBoard();
        }
        // else console.log('lmao');
        else return 'This cell was taken!'
    };

    return { getBoard, printBoard, addMark, resetBoard};
}

// Cell data
function Cell() {
    /* cell represent one square of the board:
    0: cell is empty
    1: Player1's token
    2: Player2's token */

    let value = 0;

    // set player mark when cell is being clicked
    const addMark = (player) => {
        value = player;
    };

    // retrieve current value of this cell
    const getValue = () => value;

    // reset cell value
    const resetValue = () => {
        value = 0;
    };

    return {
        addMark,
        getValue,
        resetValue
    };
}

// Responsible for controlling the flow and state of the game
function GameController(
    playerOneName = 'Player 1',
    playerTwoName = 'Player 2'
) {
    
    const board = Gameboard();

    const players = [
        {
            name: playerOneName,
            mark: 1,
            score: 0
        },
        {
            name: playerTwoName,
            mark: 2,
            score: 0
        }
    ];
    
    // Starting player
    let activePlayer = players[0];

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const getActivePlayer = () => activePlayer;

    const printNewTurn = () => {
        board.printBoard();
        // console.log(`Status: ${getActivePlayer().name}'s turn.`);
        console.log('');
    };

    // receive player input
    const playRound = (row, col) => {
        // console.log(`Current: ${getActivePlayer().name}'s turn!`);
        board.addMark(getActivePlayer().mark, row, col);

        // check winner
        printNewTurn();
        if (checkWinner(board.getBoard()) === 1 || checkWinner(board.getBoard()) === 2) {
            console.log(`${getActivePlayer().name} is the winner`)

            // increase winner score
            increasePlayerScore(getActivePlayer());
            showResult().gameResult();
            return;
        }
        if (checkWinner(board.getBoard()) === 'draw') {
            console.log('draw');
            showResult().gameDraw();
            return;
        }

        switchPlayerTurn();
        // printNewTurn();
    }

    
    function checkWinner(board) {
        // winning condition
        //     r(n) + c123 row win 
        //     cn + r123 column win
        //     r1c1 r2c2 r3c3 diagonal win
        //     r1c3 r2c2 r3c1 diagonal win

        // return winner marker or 'draw'

        function checkRows() {
            for (let i = 0; i < 3; i++) {
                let player = board[i][0].getValue();

                if (player !== 0 &&
                    player === board[i][1].getValue() &&
                    board[i][1].getValue() === board[i][2].getValue())
                    return player;
            }
            return null;
        }

        function checkCols() {
            for (let j = 0; j < 3; j++) {
                let player = board[0][j].getValue();
                if (player !== 0 &&
                    player === board[1][j].getValue() &&
                    board[1][j].getValue() === board[2][j].getValue())
                    return player;
            }
            return null;
        }

        function checkDiagonal() {
            let player = board[1][1].getValue();
            if (player !== 0) {
                if (player === board[0][0].getValue() && player === board[2][2].getValue()) return player;
                if (player === board[0][2].getValue() && player === board[2][0].getValue()) return player;
            }
            return null;
        }

        function detectDraw() {
            return board.every(row => row.every(cell => cell.getValue() !== 0));
        }
        
        let winner = checkRows() || checkCols() || checkDiagonal();
        if (winner) return winner;
        if (detectDraw()) return 'draw';

        return null;
    }

    function increasePlayerScore(player) {
        player.score++;
        // console.log(`${player.name}'s score: ${player.score}`);
    }

    // display game result
    const resultWin = document.querySelector('.game-result');
    const resultText = document.querySelector('#result');
    
    const showResult = () => {
        const gameResult = () => {
            resultText.textContent = `${getActivePlayer().name} wins!`;
        }

        const gameDraw = () => {
            resultText.textContent = 'Draw!';
        }

        // show result popup
        resultWin.showModal();
        return { gameDraw, gameResult };
    }

    // play next game button
    const playNext = () => {
        resultWin.close();
        board.resetBoard();
        board.printBoard(); // it's working yay!
    }

    // reset player scores
    const resetGame = () => {
        players[0].score = 0;
        players[1].score = 0;
        board.resetBoard();
        activePlayer = players[0];
    }


    // Initial game message
    printNewTurn();

    return {
        playRound,
        getActivePlayer,
        players,
        getBoard: board.getBoard,
        playNext,
        resetGame
    }
}

function ScreenController() {
    const game = GameController();
    const playerTurnDiv = document.querySelector('.turn');
    const boardDiv = document.querySelector('.board');
    const resetBtn = document.querySelector('#reset');

    const p1NameTarget = document.querySelector('.p-name1');
    const p2NameTarget = document.querySelector('.p-name2');
    const p1ScoreTarget = document.querySelector('.p-score1');
    const p2ScoreTarget = document.querySelector('.p-score2');
    
    // display Player names
    p1NameTarget.textContent = `${game.players[0].name}`;
    p2NameTarget.textContent = `${game.players[1].name}`;

    const updateScreen = () => {
        // clear screen
        boardDiv.textContent = '';

        // new Board
        const board = game.getBoard();
        const activePlayer = game.getActivePlayer();

        // display player's turn
        playerTurnDiv.textContent = `${activePlayer.name}'s turn...`;

        // display player's scores
        p1ScoreTarget.textContent = `Score: ${game.players[0].score}`
        p2ScoreTarget.textContent = `Score: ${game.players[1].score}`
        

        // render boardcells
        board.forEach((row, idx) => {
            row.forEach((cell, index) => {
                // button for each cell
                const cellBtn = document.createElement('button');
                cellBtn.classList.add('cell');
                cellBtn.dataset.column = index;
                cellBtn.dataset.row = idx;
                cellBtn.textContent = numToMark(cell.getValue());
                boardDiv.appendChild(cellBtn);
            });
        })
    }

    // convert player number to mark symbol
    const numToMark = (number) => {
        if (number === 1) return 'X';
        else if (number === 2) return 'O';
        else return '';
    }

    // add eventlistener to the board func
    function clickHandlerBoard(e) {
        const selectedColumn = parseInt(e.target.dataset.column);
        const selectedRow = parseInt(e.target.dataset.row);
        if (selectedColumn === undefined || selectedRow === undefined) return;

        // check current cell
        // Prevent changing turn when click the same spot
        if (e.target.textContent !== '') return;

        game.playRound(selectedRow, selectedColumn);
        updateScreen();
    }

    const nextBtn = document.querySelector('#next-btn');
    const resetScreen = () => {
        game.playNext();
        updateScreen();
    }

    const resetGame = () => {
        game.resetGame();
        updateScreen();
    }
    
    // add event listener
    boardDiv.addEventListener('click', clickHandlerBoard);
    nextBtn.addEventListener('click', resetScreen);
    resetBtn.addEventListener('click', resetGame);
    
    // initial render
    updateScreen();
}

ScreenController();

// !TODO
// Add start button
// Add restart game
    // reset player name and score