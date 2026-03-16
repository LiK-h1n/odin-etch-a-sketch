function createGrid(gridOrder) {
  for (let i = 0; i < gridOrder; i++) {
    const rowDiv = document.createElement("div");
    rowDiv.classList.add("row");
    rowDiv.style.height = 100 / gridOrder + "%";

    for (let j = 0; j < gridOrder; j++) {
      const squareDiv = document.createElement("div");
      squareDiv.classList.add("square");
      squareDiv.style.width = 100 / gridOrder + "%";
      rowDiv.appendChild(squareDiv);
    }

    containerDiv.appendChild(rowDiv);
  }
}

function getRandomNumber(limit) {
  return Math.floor(Math.random() * limit);
}

function getRandomColor() {
  let red = getRandomNumber(256);
  let green = getRandomNumber(256);
  let blue = getRandomNumber(256);
  return "rgb(" + red + ", " + green + ", " + blue + ")";
}

const containerDiv = document.querySelector("#container");
const setButton = document.querySelector("#set");

createGrid(16);

containerDiv.addEventListener("mouseover", (event) => {
  const squareDiv = event.target;
  
  if (! squareDiv.classList.contains("colored")) {
    squareDiv.style.backgroundColor = getRandomColor();
    squareDiv.classList.add("colored");
    squareDiv.style.opacity = "0.1";
  } else {
    let opacity = Number(squareDiv.style.opacity);

    if (opacity < 1) {
      squareDiv.style.opacity = opacity + 0.1;
    }
  }
});

setButton.addEventListener("click", () => {
  const input = prompt("Enter grid order (limit: 16-100)");
  let gridOrder = Number(input);

  if (isNaN(gridOrder) || gridOrder < 16) {
    gridOrder = 16;
  } else if (gridOrder > 100) {
    gridOrder = 100;
  }

  while (containerDiv.firstChild) {
    containerDiv.removeChild(containerDiv.lastChild);
  }

  createGrid(gridOrder);
})

