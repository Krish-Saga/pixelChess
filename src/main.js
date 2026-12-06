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
const backRank = ["r", "k", "b", "q", "k", "b", "k", "r"];
const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];
columns.forEach((column, index) => {
    // Black pieces (top of the board)
    placePiece(column, 1, "b", backRank[index]);
    placePiece(column, 2, "b", "p");

    // White pieces (bottom of the board)
    placePiece(column, 7, "w", "p");
    placePiece(column, 8, "w", backRank[index]);
});
