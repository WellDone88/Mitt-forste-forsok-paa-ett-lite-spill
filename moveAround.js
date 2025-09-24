
function handleKey(event) {
    const key = event.key;

    let newX = playerPos.x;
    let newY = playerPos.y;

    if (key === 'ArrowUp') {
        newY--;
    } else if (key === 'ArrowDown') {
        newY++;
    } else if (key === 'ArrowLeft') {
        newX--;
    } else if (key === 'ArrowRight') {
        newX++;
    } else {
        return; // Ikke en piltast, gjør ingenting
    }

    // 🔒 Sjekk at vi ikke går inn i vegg
    if (grid[newY][newX] !== 'wall') {
        playerPos.x = newX;
        playerPos.y = newY;
        drawGrid();
    }
}


document.addEventListener('keydown', handleKey);
