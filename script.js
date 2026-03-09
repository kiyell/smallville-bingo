const phrases = [
    "Clark yells at Lex", "Clark is jealous", "Chloe is jealous",
    "Slow motion scene", "Lana heartbreak", "Kent parents lecture",
    "Lana mentions parents / necklace", "Red kryptonite", "Green kryptonite",
    "Lex plays pool", "Lex gets alcohol", "Peteless episode",
    "Luthors talk about history / mythology", "Lex wears an overcoat",
    "Martha is cooking", "Jonathan is fixing something",
    "Jonathan does farmwork", "Someone tries to kill Chloe",
    "Someone tries to kill Lana", "Barn scene + music ending",
    "Clark looks through telescope", "Jonathan expresses distrust of Luthors"
];

const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

let gameState = JSON.parse(localStorage.getItem('smallvilleBingo_v4')) || null;

// Initialize
function initBoard() {
    if (!gameState) {
        const shuffled = [...phrases].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 9);
        gameState = {
            tiles: selected.map(text => ({ text, checked: false })),
            isWon: false
        };
        save();
    }
    render();
}

function render() {
    const board = document.getElementById('bingo-board');
    board.innerHTML = '';
    
    // Add a 'locked' class to the container if the game is won
    if (gameState.isWon) {
        board.classList.add('locked');
    } else {
        board.classList.remove('locked');
    }

    gameState.tiles.forEach((item, index) => {
        const tile = document.createElement('div');
        tile.className = `tile ${item.checked ? 'checked' : ''}`;
        tile.textContent = item.text;
        tile.onclick = () => toggleTile(index);
        board.appendChild(tile);
    });
}

function toggleTile(index) {
    // If the game is won, stop any further interaction
    if (gameState.isWon) return;

    gameState.tiles[index].checked = !gameState.tiles[index].checked;
    save();
    render();
    if (gameState.tiles[index].checked) checkForBingo();
}

function checkForBingo() {
    const won = WINNING_COMBINATIONS.some(combo => 
        combo.every(idx => gameState.tiles[idx].checked)
    );
    if (won && !gameState.isWon) {
        gameState.isWon = true;
        save();
        document.getElementById('winner-overlay').style.display = 'flex';
    }
}

function save() {
    localStorage.setItem('smallvilleBingo_v4', JSON.stringify(gameState));
}

function resetGame() {
    if(confirm("Generate a new board?")) {
        gameState = null;
        localStorage.removeItem('smallvilleBingo_v4');
        initBoard();
        closeShare();
    }
}

// UI Interactions
function showShareQR() {
    const qrImg = document.getElementById('qr-code-image');
    const currentUrl = window.location.href;
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(currentUrl)}`;
    document.getElementById('share-section').style.display = 'block';
    document.getElementById('share-section').scrollIntoView({ behavior: 'smooth' });
}

function closeShare() {
    document.getElementById('share-section').style.display = 'none';
}

// Event Listeners for buttons
document.getElementById('close-winner-btn').onclick = () => {
    document.getElementById('winner-overlay').style.display = 'none';
};

document.getElementById('close-share-btn').onclick = closeShare;

// Kick off the game
initBoard();