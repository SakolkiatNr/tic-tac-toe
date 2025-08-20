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

    // variable for UI
    const getBoard = () => board;

    // gameboard display on console
    const printBoard = () => {
        // map value each row, and each column 
        const boardWithValue = board.map((row) => 
            row.map((cell) => cell.getValue())
        );
        // console.log(boardWithValue);
        
        // const [a, b, c] = boardWithValue;
        // console.log([a,b, c]);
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

    return { getBoard, printBoard, addMark };
}

// Cell data
function Cell() {
    /* cell represent one square of the board:
    0: cell is empty
    1: Player1's token
    2: Player2's token
    */

    let value = 0;

    // set player mark when cell is being clicked
    const addMark = (player) => {
        value = player;
    };

    // retrieve current value of this cell
    const getValue = () => value;

    return {
        addMark,
        getValue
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
            mark: 1
        },
        {
            name: playerTwoName,
            mark: 2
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
        console.log(`${getActivePlayer().name}'s turn.`);
    };

    // receive player input
    const playRound = (row, col) => {
        console.log(`${getActivePlayer().name}'s turn!`);
        board.addMark(getActivePlayer().mark, row, col);

        // Check winner function here
        // check winner
            // if true
                // declare winner
                // reset button
                // clear board
                // reset score
            // else return

        switchPlayerTurn();
        printNewTurn();
    }

    // winning condition
    //     r(n) + c123 row win 
    //     cn + r123 column win
    //     r1c1 r2c2 r3c3 diagonal win
    //     r1c3 r2c2 r3c1 diagonal win

    function checkWinner(board) {

        function checkRows(board) {
            for (let i = 0; i < 3; i++) {
                if (board[i][0].getValue() !== 0 &&
                    board[i][0].getValue() === board[i][1] &&
                    board[i][1].getValue() === board[i][2])
                    return true;
            }
            return false;
        }
        function checkCols(board) {
            for (let j = 0; j < 3; i++) {
                if (board[0][j].getValue() !== 0 &&
                    board[0][j].getValue() === board[1][j] &&
                    board[1][j].getValue() === board[2][j])
                    return true;
            }
            return false;
        }
        function checkDiagonal(board) {
            // top-left to bottom-right
            if (board[0][0] !== 0 &&
                board[0][0] === board[1][1] &&
                board[1][1] === board[2][2]
            ) return true;

            // top-right to bottom-left
            if (board[0][2] !== 0 &&
                board[0][2] === board[1][1] &&
                board[1][1] === board[2][0]
            ) return true;
        }


    }

    // Initial game message
    printNewTurn();

    return {
        playRound,
        getActivePlayer
    }
}

const game1 = GameController();