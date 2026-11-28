// Q8. Remove an Element from a List
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

document.getElementById("removeBtn").onclick = function () {
  const last = studentList.lastElementChild;
  if (last) {
    last.remove();
    message.textContent = "";
  }
  // Handle the empty list case
  if (!studentList.lastElementChild) {
    message.textContent = "The list is empty.";
  }
};
