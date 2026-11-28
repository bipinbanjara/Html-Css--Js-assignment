// Q8. Find the Largest Number
let numbers = [12, 45, 7, 89, 23, 56, 10];
let largest = numbers[0]; // assume the first element is the largest

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log("Largest Number:", largest);
