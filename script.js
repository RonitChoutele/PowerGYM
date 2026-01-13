
function toggleNav() {
  document.querySelector('.nav-center').classList.toggle('active');
}

function handleMemberForm(e) {
  e.preventDefault();
  alert("Thank you! Your membership request has been submitted successfully.");
}

const authModal = document.getElementById("authModal");
const openLogin = document.getElementById("openLogin");
const openRegister = document.getElementById("openRegister");
const closeAuth = document.getElementById("closeAuth");

const tabs = document.querySelectorAll(".auth-tab");
const forms = document.querySelectorAll(".auth-form");

/* OPEN MODAL */
openLogin.onclick = () => openAuth("login");
openRegister.onclick = () => openAuth("register");

/* CLOSE */
closeAuth.onclick = () => authModal.classList.remove("active");
authModal.querySelector(".auth-backdrop").onclick = () =>
  authModal.classList.remove("active");

/* OPEN FUNCTION */
function openAuth(type) {
  authModal.classList.add("active");
  switchTab(type);
}

/* TAB SWITCH */
tabs.forEach(tab => {
  tab.onclick = () => switchTab(tab.dataset.tab);
});

function switchTab(type) {
  tabs.forEach(t => t.classList.remove("active"));
  forms.forEach(f => f.classList.remove("active"));

  document
    .querySelector(`.auth-tab[data-tab="${type}"]`)
    .classList.add("active");

  document
    .getElementById(type === "login" ? "loginForm" : "registerForm")
    .classList.add("active");
}
