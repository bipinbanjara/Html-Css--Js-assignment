// Bonus Q11. Student Management System Using Objects
let student = {
  name: "Ram",
  rollNumber: 101,
  section: "A",
  age: 20,
  marks: 75,
  address: "Kathmandu"
};

// 1. Display all student details
console.log("1. Student details:", student);

// 2. Ask for a phone number and add it
student.phone = prompt("Enter a phone number:");

// 3. Update the address using prompt()
student.address = prompt("Enter a new address:");

// 4. Update the marks
student.marks = 82;

// 5. Check pass or fail (pass mark is 40)
if (student.marks >= 40) {
  console.log("5. Result: Passed");
} else {
  console.log("5. Result: Failed");
}

// 6. Add a new property called college
student.college = "ABC College";

// 7. Delete the age property
delete student.age;

// 8. Check whether rollNumber exists
if ("rollNumber" in student) {
  console.log("8. rollNumber property exists");
} else {
  console.log("8. rollNumber property does not exist");
}

// 9. Display all properties using a loop
console.log("9. All properties:");
for (let key in student) {
  console.log(key + ": " + student[key]);
}

// 10. Final updated object
console.log("10. Final student object:", student);
