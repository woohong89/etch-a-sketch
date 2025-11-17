const gridContainer = document.querySelector('#grid-container');
const startOverBtn = document.querySelector('#start-over');

for (let i = 0; i < 256; i++) {
  const square = document.createElement('div');
  gridContainer.appendChild(square);

  square.addEventListener('mouseover', (e) => {
    e.target.style.backgroundColor = 'black';
  }); //close mouseover

  //adding button listener outside the loop
}

startOverBtn.addEventListener('click', (e) => {
  // 1. Ask user for size
  const gridSize = Number(prompt('How many squares per side?'));

  // 2. Clear old grid
  gridContainer.innerHTML = '';

  // 3. Create new grid
  for (let i = 0; i < gridSize * gridSize; i++) {
    const square = document.createElement('div');

    const squareSize = 960 / gridSize;
    square.style.width = squareSize + 'px';
    square.style.height = squareSize + 'px';

    gridContainer.appendChild(square); // ← Added this

    square.addEventListener('mouseover', (e) => {
      // ← Added this
      e.target.style.backgroundColor = 'black';
    });
  } // ← Close the for loop
}); // ← Close the click handler
