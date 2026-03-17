let inputField = document.querySelector("#inputPart");
let add = document.querySelector("#btn");
let listContainer = document.querySelector("#list-container");

add.addEventListener("click", () => {
  if (inputField.value === "") {
    alert("YOU must add something");
  } else {
    let liItem = document.createElement("li");
    liItem.innerText = inputField.value;
    listContainer.appendChild(liItem);
    inputField.value = "";
    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; // it will add like a X cross icon
    liItem.appendChild(span);
  }
});

listContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("cheked");
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
});
