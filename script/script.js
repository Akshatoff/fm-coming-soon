document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("email");
  const submit = document.getElementById("submit");

  input.addEventListener("click", () => {
    clearError();
    input.classList.remove("red-b");
  });
  submit.addEventListener("click", () => {
    const email = input.value;
    if (email.includes("@")) {
      alert(`Thank you for subscribing, ${email}!`);
    } else {
      input.classList.add("red-b");
      showError();
    }
  });
});

function showError() {
  const error = document.querySelector(".error");
  const alert = document.querySelector(".alert");
  error.style.display = "block";
  alert.style.display = "block";
}

function clearError() {
  const error = document.querySelector(".error");
  const alert = document.querySelector(".alert");
  error.style.display = "none";
  alert.style.display = "none";
}
