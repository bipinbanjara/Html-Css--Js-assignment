// Q9. Update Object Property Using User Input
let student = {
  name: "Ram",
  age: 20,
  section: "A",
  address: "Kathmandu"
};

let newAddress = prompt("Enter a new address:");
student.address = newAddress;

console.log(student);
