// Q1. Change Text Using JavaScript
const heading = document.getElementById("heading");
const changeBtn = document.getElementById("changeBtn");

changeBtn.onclick = function () {
  heading.textContent = "Welcome to JavaScript DOM!";
};
