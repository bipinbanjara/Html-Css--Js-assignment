// Q6. Search for an Element
let students = ["Ram", "Hari", "Sita", "Gita", "Shyam", "Rita", "Mina", "Bikash"];

let name = prompt("Enter a student name:");

if (students.includes(name)) {
  console.log("Student Found");
} else {
  console.log("Student Not Found");
}
