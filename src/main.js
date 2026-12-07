const board = document.getElementById("board");
let draggedPiece = null;
let floatingPiece = null;
let sourceSquare = null;
function placePiece(column, row, color, piece) {
    const square = document.querySelector(
        `.square[data-column="${column}"][data-row="${row}"]`,
    );
    const img = document.createElement("img");
    img.src = `/pieces/${color}${piece}.png`;
    img.alt = `${color}${piece}`;
    console.log(img.src);
    img.classList.add("piece");
    img.draggable = false;
    square.appendChild(img);
}
function boardinit() {
    const backRank = ["r", "n", "b", "q", "k", "b", "n", "r"];
    const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];
    columns.forEach((column, index) => {
        // Black pieces (top of the board)
        placePiece(column, 1, "b", backRank[index]);
        placePiece(column, 2, "b", "p");

        // White pieces (bottom of the board)
        placePiece(column, 7, "w", "p");
        placePiece(column, 8, "w", backRank[index]);
    });
}
function mvfloatingPiece(x, y) {
    if (!floatingPiece) return;
    floatingPiece.style.top = `${y - floatingPiece.offsetWidth / 2}px`;

    floatingPiece.style.left = `${x - floatingPiece.offsetHeight / 2}px`;
}
async function main() {
    boardinit();
    board.addEventListener("pointerdown", (ev) => {
        if (ev.button !== 0) return;
        const square = ev.target.closest(".square");
        if (!square) return;
        const piece = square.querySelector(".piece");
        if (!piece) return;
        draggedPiece = piece;
        sourceSquare = square;
        floatingPiece = piece.cloneNode(); // Floating piece copies the piece we  pick
        floatingPiece.classList.add("dragging-piece");
        const rect = square.getBoundingClientRect();
        floatingPiece.style.width = `${rect.width}px`;
        floatingPiece.style.height = `${rect.height}px`;
        document.body.appendChild(floatingPiece);
        piece.style.visibility = "hidden";
        mvfloatingPiece(ev.clientX, ev.clientY);
        ev.preventDefault();
    });
    document.addEventListener("pointermove", (ev) => {
        if (!draggedPiece) return;
        mvfloatingPiece(ev.clientX, ev.clientY);
    });
    document.addEventListener("pointerup", (ev) => {
        if (!draggedPiece) return;
        const target = document.elementFromPoint(ev.clientX, ev.clientY);
        const FinishSquare = target?.closest(".square");
        if (FinishSquare) {
            if (FinishSquare !== sourceSquare) {
                FinishSquare.querySelector(".piece")?.remove(); // removes the pices that is on the final square we are putting our piece at
                FinishSquare.appendChild(draggedPiece);
            }
        }
        draggedPiece.style.visibility = "visible";
        floatingPiece.remove();
        draggedPiece = null;
        sourceSquare = null;
        floatingPiece = null;
    });
}
main();
