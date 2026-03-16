const containerDiv = document.querySelector("#container");
let gridOrder = 16;

for (let i = 0; i < gridOrder; i++) {
  const rowDiv = document.createElement("div");
  rowDiv.classList.add("row");
  rowDiv.style.height = (100 / gridOrder) + "%";

  for (let j = 0; j < gridOrder; j++) {
    const squareDiv = document.createElement("div");
    squareDiv.classList.add("square");
    squareDiv.style.width = (100 / gridOrder) + "%";
    rowDiv.appendChild(squareDiv);
  }

  containerDiv.appendChild(rowDiv);
}

containerDiv.addEventListener("mouseover", (event) => {
  event.target.style.backgroundColor = "red";
})
