const boardState = [
    ["br", "bn", "bb", "bq", "bk", "bb", "bn", "br"],
    ["bp", "bp", "bp", "bp", "bp", "bp", "bp", "bp"],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ["wp", "wp", "wp", "wp", "wp", "wp", "wp", "wp"],
];

let currentTurn = "w";

export function makeMove(fromRow, fromCol, toRow, toCol) {
    const piece = boardState[fromRow][fromCol];
    boardState[fromRow][fromCol] = null;
    console.log(boardState);
    currentTurn = currentTurn === "w" ? "b" : "w";
    return true;
} // This function moves the piece in the array but doesn't checks if it is legal or not for now

export function isPawnMove(fromRow, fromCol, toRow, toCol) {
    // This function is a pawn logic in chess
    const piece = boardState[fromRow][fromCol];
    if (!piece || piece[1] !== "p") return false;
    const direction = piece[0] === "w" ? -1 : 1;
    const rowDiff = toRow - fromRow;
    const colDiff = toCol - fromCol;
    const target = boardState[toRow][toCol];
    // Moves two squares from Starting position : )
    if (
        colDiff === 0 &&
        rowDiff == direction * 2 &&
        fromRow == (piece[0] === "w" ? 6 : 1) &&
        target == null &&
        boardState[fromRow + direction][fromCol] === null
    ) {
        console.log(boardState);
        return true;
    }
    if (colDiff === 0 && rowDiff === direction && target == null) {
        return true;
    } // This function moves one square forward if it is a pawn
    if (
        Math.abs(colDiff) === 1 &&
        rowDiff == direction &&
        target !== null &&
        target[0] !== piece[0]
    ) {
        return true;
    } // This funvtions captures pieces on the diagonal side like it's right or left
    return false;
}

// This code is not connected to the main file yet I'm still figuring it out that how am i gonna do it
