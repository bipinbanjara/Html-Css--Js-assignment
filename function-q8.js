// Q8. Calculate the Sum of Array Elements Using a Function
function calculateSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

let numbers = [10, 20, 30, 40, 50];
let result = calculateSum(numbers);

console.log("Total Sum:", result);
