function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  // Username must end with .ec23@jecc.ac.in
  const usernamePattern = /^(.+)\.ec23@jecc\.ac\.in$/;

  // Password: starts with JEC23EC and ends with exactly 3 digits
  const passwordPattern = /^JEC23EC\d{3}$/;

  // Username validation
  const match = username.match(usernamePattern);
  if (!match) {
    error.innerText = "Incorrect Username ";
    return;
  }

  // Password validation
  if (!passwordPattern.test(password)) {
    error.innerText = "WrongPassword ";
    return;
  }

  // Extract name from username
  const name = match[1];

  // Store name and go to home page
  localStorage.setItem("name", name);
  window.location.href = "home.html";
}
