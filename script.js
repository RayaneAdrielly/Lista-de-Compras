const shoppingList = document.getElementById("shopping-list");
const itemInput = document.getElementById("item-input");
const addButton = document.getElementById("add-button");
const alertBox = document.getElementById("alert");
const closeAlert = document.getElementById("close-alert");

const initialItems = ["Pão de forma", "Café preto", "Suco de laranja", "Bolacha"];

function createItem(name) {
  const li = document.createElement("li");
  li.className = "list-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");
  });

  const span = document.createElement("span");
  span.textContent = name;

  const removeBtn = document.createElement("button");
  removeBtn.innerHTML = "🗑️";
  removeBtn.className = "remove-button";
  removeBtn.addEventListener("click", () => {
    shoppingList.removeChild(li);
    showAlert();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(removeBtn);
  shoppingList.appendChild(li);
}

function showAlert() {
  alertBox.classList.remove("show");
  setTimeout(() => {
    alertBox.classList.add("show");
  }, 3000);
}

closeAlert.addEventListener("click", () => {
  alertBox.classList.add("hidden");
});

addButton.addEventListener("click", () => {
  const value = itemInput.value.trim();
  if (value === "") {
    alert("Por favor, insira um item válido.");
    return;
  }
  createItem(value);
  itemInput.value = "";
});

initialItems.forEach(createItem);
removeBtn.addEventListener("click", () => {
  li.classList.add("fade-out");
  setTimeout(() => {
    shoppingList.removeChild(li);
    showAlert();
  }, 500); // tempo da animação
});
