// Bonus Q11. Student Management System Using JavaScript DOM
const message = document.getElementById("message");
const studentBody = document.getElementById("studentBody");

function showMessage(text, isError) {
  message.textContent = text;
  message.className = isError ? "error" : "success";
}

function clearForm() {
  document.getElementById("studentName").value = "";
  document.getElementById("rollNumber").value = "";
  document.getElementById("section").value = "";
  document.getElementById("age").value = "";
  document.getElementById("address").value = "";
  document.getElementById("phone").value = "";
}

function addStudent() {
  // 1. Get all values
  const name = document.getElementById("studentName").value.trim();
  const roll = document.getElementById("rollNumber").value.trim();
  const section = document.getElementById("section").value.trim();
  const age = document.getElementById("age").value.trim();
  const address = document.getElementById("address").value.trim();
  const phone = document.getElementById("phone").value.trim();

  // 4. Roll number must not be empty
  if (roll === "") {
    showMessage("Roll number cannot be empty.", true);
    return;
  }

  // 2. All fields must be filled
  if (name === "" || section === "" || age === "" || address === "" || phone === "") {
    showMessage("Please fill in all fields.", true);
    return;
  }

  // 3. Age must be greater than 0
  if (Number(age) <= 0) {
    showMessage("Age must be greater than 0.", true);
    return;
  }

  // Extra check: prevent duplicate roll numbers
  const rows = studentBody.getElementsByTagName("tr");
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].firstElementChild.textContent === roll) {
      showMessage("A student with this roll number already exists.", true);
      return;
    }
  }

  // 5 & 6. Create the row dynamically
  const tr = document.createElement("tr");
  const values = [roll, name, section, age, address, phone];

  for (let i = 0; i < values.length; i++) {
    const td = document.createElement("td");
    td.textContent = values[i];
    tr.appendChild(td);
  }

  // 7. Delete button
  const actionTd = document.createElement("td");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";

  // 8. Remove this row when clicked
  deleteBtn.onclick = function () {
    tr.remove();
    showMessage("Student deleted.", false);
  };

  actionTd.appendChild(deleteBtn);
  tr.appendChild(actionTd);
  studentBody.appendChild(tr);

  // 10. Success message
  showMessage("Student added successfully!", false);
  clearForm();
}

document.getElementById("addBtn").onclick = addStudent;

// 9. Clear Form button
document.getElementById("clearBtn").onclick = function () {
  clearForm();
  message.textContent = "";
};
