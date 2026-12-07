const board = document.getElementById("board");
let draggedPiece = null;
let floatingPiece = null;
let sourceSquare = null;
let value = null;
function togglePiece() {
    if (value !== true) {
        console.log("coming here");
        value = true;
    } else {
        value = false;
    }
    boardinit();
}
window.togglePiece = togglePiece;
function placePiece(column, row, color, piece, value) {
    const square = document.querySelector(
        `.square[data-column="${column}"][data-row="${row}"]`,
    );

    console.log(value);
    const img = document.createElement("img");
    if (value == true) {
        img.src = `${import.meta.env.BASE_URL}pieces3d/${color}${piece}.png`;
        img.style.transform = "perspective(1000px) rotateX(10deg)";
        board.style.transform = "perspective(1200px) rotateX(8deg)";
    } else {
        img.src = `${import.meta.env.BASE_URL}pieces/${color}${piece}.png`;
        img.style.transform = "none";
        board.style.transform = "none";
    }

    console.log(img.src);
    img.draggable = false;
    img.classList.add("piece");
    square.appendChild(img);
}
function boardinit() {
    document.querySelectorAll(".square .piece").forEach((piece) => {
        piece.remove();
    });
    const backRank = ["r", "n", "b", "q", "k", "b", "n", "r"];
    const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];
    columns.forEach((column, index) => {
        // Black pieces (top of the board)
        placePiece(column, 1, "b", backRank[index], value);
        placePiece(column, 2, "b", "p", value);

        // White pieces (bottom of the board)
        placePiece(column, 7, "w", "p", value);
        placePiece(column, 8, "w", backRank[index], value);
    });
}
function mvfloatingPiece(x, y) {
    if (!floatingPiece) return;
    floatingPiece.style.top = `${y - floatingPiece.offsetWidth / 2}px`;

    floatingPiece.style.left = `${x - floatingPiece.offsetHeight / 2}px`;
}
async function main() {
    document
        .getElementById("toggle-piece")
        .addEventListener("click", togglePiece);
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
