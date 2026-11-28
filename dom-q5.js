// Q5. Simple Counter Application
let count = 0;
const counter = document.getElementById("counter");

function increment() {
  count++;
  counter.textContent = count;
}

function decrement() {
  count--;
  counter.textContent = count;
}

function reset() {
  count = 0;
  counter.textContent = count;
}

document.getElementById("incBtn").onclick = increment;
document.getElementById("decBtn").onclick = decrement;
document.getElementById("resetBtn").onclick = reset;
