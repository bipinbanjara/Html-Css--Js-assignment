// Q3. Show and Hide Password
const password = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.onclick = function () {
  if (password.type === "password") {
    password.type = "text";
    toggleBtn.textContent = "Hide Password";
  } else {
    password.type = "password";
    toggleBtn.textContent = "Show Password";
  }
};
