// Bonus Q11. Student Marks Management System
let marks = [75, 45, 90, 32, 60];

// 1. Display all marks
console.log("1. All student marks:");
for (let i = 0; i < marks.length; i++) {
  console.log("Student " + (i + 1) + ": " + marks[i]);
}

// 2. Add a new student's mark
marks.push(85);
console.log("2. After adding a new mark:", marks);

// 3. Remove the last student's mark
marks.pop();
console.log("3. After removing the last mark:", marks);

// 4. Total marks
let total = 0;
for (let i = 0; i < marks.length; i++) {
  total += marks[i];
}
console.log("4. Total marks:", total);

// 5. Average marks
let average = total / marks.length;
console.log("5. Average marks:", average);

// 6. Highest mark
let highest = marks[0];
for (let i = 1; i < marks.length; i++) {
  if (marks[i] > highest) highest = marks[i];
}
console.log("6. Highest mark:", highest);

// 7. Lowest mark
let lowest = marks[0];
for (let i = 1; i < marks.length; i++) {
  if (marks[i] < lowest) lowest = marks[i];
}
console.log("7. Lowest mark:", lowest);

// 8. Count passed students (>= 40)
let passedCount = 0;
for (let i = 0; i < marks.length; i++) {
  if (marks[i] >= 40) passedCount++;
}
console.log("8. Students passed:", passedCount);

// 9. Display passed students
console.log("9. Passed students' marks:");
for (let i = 0; i < marks.length; i++) {
  if (marks[i] >= 40) {
    console.log("Student " + (i + 1) + ": " + marks[i]);
  }
}

// 10. Updated array
console.log("10. Updated array:", marks);
