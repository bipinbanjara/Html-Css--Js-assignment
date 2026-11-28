// Q4. Display User Input
const nameInput = document.getElementById("nameInput");
const result = document.getElementById("result");

document.getElementById("submitBtn").onclick = function () {
  const name = nameInput.value.trim();
  if (name === "") {
    result.textContent = "Please enter a name.";
  } else {
    result.textContent = "Hello, " + name + "! Welcome to the class.";
  }
};
