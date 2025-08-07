const input = document.getElementById("item-input");
const btn = document.getElementById("add-item");
const emptyMessage = document.getElementById("empty-message");
const list = document.getElementById("shopping-list");

let listItems = JSON.parse(localStorage.getItem("item")) || [];

function addItem() {
  const text = input.value.trim();

  if (text === "") {
    return;
  }

  if (emptyMessage) {
    emptyMessage.remove();
  }

  listItems.push(text);
  localStorage.setItem("item", JSON.stringify(listItems));
  renderItem(text);
  input.value = "";
}

function renderItem(text) {
  const deleteBtn = document.createElement("button");
  const li = document.createElement("li");
  li.classList.add(
    "flex",
    "justify-between",
    "items-center",
    "bg-gray-50",
    "p-3",
    "rounded-md",
    "shadow-sm",
    "border"
  );

  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add(
    "bg-red-500",
    "text-white",
    "px-2",
    "py-1",
    "rounded",
    "hover:bg-red-600",
    "transition"
  );
  deleteBtn.addEventListener("click", (e) => {
    e.currentTarget.parentNode.remove();
    let position = listItems.indexOf(text);
    console.log(position);
    listItems.splice(position, 1);
    localStorage.setItem("item", JSON.stringify(listItems));
  });

  li.textContent = text;
  li.appendChild(deleteBtn);
  list.appendChild(li);
}

btn.addEventListener("click", addItem);

window.addEventListener("load", () => {
  input.focus();
  if (listItems.length > 0 && emptyMessage) {
    emptyMessage.remove();
  }

  listItems.forEach((item) => {
    renderItem(item);
  });
});
