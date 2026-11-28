// Q10. Change CSS Class Using DOM
const title = document.getElementById("title");
const info = document.getElementById("info");

document.getElementById("styleBtn").onclick = function () {
  title.classList.add("blue-heading");
  info.classList.add("styled-paragraph");
};
