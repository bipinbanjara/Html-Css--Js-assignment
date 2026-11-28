// Q7. Add New Items to a List
const itemInput = document.getElementById("itemInput");
const itemList = document.getElementById("itemList");

document.getElementById("addBtn").onclick = function () {
  const value = itemInput.value.trim();
  if (value === "") {
    alert("Please enter an item.");
    return;
  }
  const li = document.createElement("li");
  li.textContent = value;
  itemList.appendChild(li);
  itemInput.value = "";
};
