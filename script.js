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

const containerDiv = document.querySelector("#container");
const setButton = document.querySelector("#set");

createGrid(16);

containerDiv.addEventListener("mouseover", (event) => {
  event.target.style.backgroundColor = "grey";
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
