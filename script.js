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

    // var for UI
    const getBoard = () => board;

}

function Cell() {
    /* cell represent one square of the board:
    0: cell is empty
    1: Player1's token
    2: Player2's token
    */

    let value = 0;

    // set player token when cell is being clicked
    const addToken = (player) => {
        value = player;
    };

    // retrieve current value of this cell
    const getValue = () => value;

    return {
        addToken,
        getValue
    };
}