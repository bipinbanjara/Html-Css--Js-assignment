// Q10. Reverse an Array
let numbers = [10, 20, 30, 40, 50];

// Method 1: built-in reverse() (on a copy so the original stays unchanged)
let reversed1 = [...numbers].reverse();
console.log("Using reverse():", reversed1);

// Method 2: using a loop (additional challenge)
let reversed2 = [];
for (let i = numbers.length - 1; i >= 0; i--) {
  reversed2.push(numbers[i]);
}
console.log("Using a loop:", reversed2);
