// Q6. Check Whether a Property Exists
let user = {
  username: "admin",
  email: "admin@gmail.com",
  password: "12345"
};

if ("email" in user) {
  console.log("Email property exists");
} else {
  console.log("Email property does not exist");
}
