const puzzle = document.getElementById('puzzle');
const shuffleBtn = document.getElementById('shuffleBtn');
const message = document.getElementById('message');

let tiles = [];

function createTiles() {
  tiles = [...Array(8).keys()].map(i => i + 1);
  tiles.push(null); // empty tile
}

function render() {
  puzzle.innerHTML = '';
  tiles.forEach((value, index) => {
    const tile = document.createElement('div');
    tile.classList.add('tile');
    if (value === null) {
      tile.classList.add('empty');
    } else {
      tile.textContent = value;
      tile.addEventListener('click', () => moveTile(index));
    }
    puzzle.appendChild(tile);
  });
}

function moveTile(index) {
  const emptyIndex = tiles.indexOf(null);
  const validMoves = [
    index - 1, index + 1,
    index - 3, index + 3
  ];

  if (validMoves.includes(emptyIndex) &&
      !(index % 3 === 0 && emptyIndex === index - 1) &&
      !(index % 3 === 2 && emptyIndex === index + 1)) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    render();
    checkWin();
  }
}

function shuffleTiles() {
  do {
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
  } while (!isSolvable(tiles) || checkWin(true)); // ensure solvable & not solved
  render();
  message.textContent = '';
}

function checkWin(silent = false) {
  const win = tiles.slice(0, 8).every((val, i) => val === i + 1);
  if (win && !silent) {
    message.textContent = '🎉 You solved the puzzle!';
  }
  return win;
}

function isSolvable(arr) {
  const nums = arr.filter(n => n !== null);
  let invCount = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] > nums[j]) invCount++;
    }
  }
  return invCount % 2 === 0;
}

createTiles();
render();

shuffleBtn.addEventListener('click', shuffleTiles);
