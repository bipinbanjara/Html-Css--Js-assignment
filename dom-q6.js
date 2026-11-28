// Q6. Change Image Using DOM
const myImage = document.getElementById("myImage");

document.getElementById("changeBtn").onclick = function () {
  myImage.src = "dog.svg";
  myImage.alt = "Dog";
};
