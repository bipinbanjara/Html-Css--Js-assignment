// Q9. Simple Form Validation Using DOM
const message = document.getElementById("message");

document.getElementById("submitBtn").onclick = function () {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  message.className = "error";

  if (name === "" || email === "" || password === "") {
    message.textContent = "All fields are required.";
  } else if (name.length < 3) {
    message.textContent = "Name must be at least 3 characters.";
  } else if (!email.includes("@")) {
    message.textContent = "Email must contain @.";
  } else if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
  } else {
    message.className = "success";
    message.textContent = "Registration Successful!";
  }
};
