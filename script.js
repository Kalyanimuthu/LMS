
function showRegister() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.remove("hidden");
}

function showLogin() {
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
}


function register() {
  const user = regUser.value.trim();
  const pass = regPass.value.trim();
  const msg = document.getElementById("regMsg");

  if (!user || !pass) {
    msg.innerText = "Please fill all fields";
    msg.className = "text-red-600 text-center mt-2";
    return;
  }

  // get existing users
  let users = JSON.parse(localStorage.getItem("users")) || {};

  // 🚫 DUPLICATE USER CHECK
  if (users[user]) {
    msg.innerText = "Username already exists. Please login.";
    msg.className = "text-red-600 text-center mt-2";
    return;
  }

  // save new user
  users[user] = {
    password: pass,
    progress: 0
  };

  localStorage.setItem("users", JSON.stringify(users));

  msg.innerText = "✅ Registered successfully! Please login.";
  msg.className = "text-green-600 text-center mt-2";

  regUser.value = "";
  regPass.value = "";

  // auto go to login
  setTimeout(showLogin, 2000);
}


function login() {
  const user = logUser.value.trim();
  const pass = logPass.value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (!users[user] || users[user].password !== pass) {
    alert("Invalid username or password");
    return;
  }

  // save logged in user
  localStorage.setItem("loggedInUser", user);

  window.location.href = "course.html";
}


function startCourse() {
  window.location.href = "videos.html";
}

function unlock2() {
  document.getElementById("v2").disabled = false;
}

function unlock3() {
  document.getElementById("v3").disabled = false;
}

function finishCourse() {
  localStorage.setItem("completed", true);
  alert("Course Completed!");
}

function generateCert() {
  if (localStorage.getItem("completed")) {
    document.getElementById("certName").innerText =
      localStorage.getItem("user");
    document.getElementById("cert").classList.remove("hidden");
  } else {
    alert("Complete all videos first");
  }
}
