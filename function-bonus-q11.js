// Bonus Q11. Student Result Management System Using Functions

function getStudentName() {
  return prompt("Enter student name:");
}

function getMarks() {
  let m1 = Number(prompt("Enter marks for Subject 1:"));
  let m2 = Number(prompt("Enter marks for Subject 2:"));
  let m3 = Number(prompt("Enter marks for Subject 3:"));
  return [m1, m2, m3];
}

function calculateTotal(m1, m2, m3) {
  return m1 + m2 + m3;
}

function calculatePercentage(total) {
  return (total / 300) * 100;
}

function calculateGrade(percentage) {
  if (percentage >= 90) return "A+";
  else if (percentage >= 80) return "A";
  else if (percentage >= 70) return "B";
  else if (percentage >= 60) return "C";
  else if (percentage >= 50) return "D";
  else return "F";
}

function checkResult(m1, m2, m3) {
  if (m1 >= 40 && m2 >= 40 && m3 >= 40) {
    return "PASS";
  }
  return "FAIL";
}

function displayResult() {
  let name = getStudentName();
  let marks = getMarks();
  let m1 = marks[0];
  let m2 = marks[1];
  let m3 = marks[2];

  let total = calculateTotal(m1, m2, m3);
  let percentage = calculatePercentage(total);
  let grade = calculateGrade(percentage);
  let result = checkResult(m1, m2, m3);

  console.log("Student Name: " + name);
  console.log("Subject 1: " + m1);
  console.log("Subject 2: " + m2);
  console.log("Subject 3: " + m3);
  console.log("Total Marks: " + total);
  console.log("Percentage: " + percentage.toFixed(2) + "%");
  console.log("Grade: " + grade);
  console.log("Result: " + result);
}

displayResult();
