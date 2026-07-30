document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const age = document.getElementById("age");
  const mobile = document.getElementById("mobile");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  [name, email, age, mobile, password, confirmPassword].forEach((input) => {
    input.classList.remove("error");
  });

  [name, email, age, mobile, password, confirmPassword].forEach((input) => {
    if (input.value.trim() === "") {
      input.classList.add("error");
      isValid = false;
    }
  });

  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    email.classList.add("error");
    isValid = false;
  }

  if (age.value <= 0) {
    age.classList.add("error");
    isValid = false;
  }

  if (!/^\d{10}$/.test(mobile.value)) {
    mobile.classList.add("error");
    isValid = false;
  }

  if (password.value !== confirmPassword.value) {
    password.classList.add("error");
    confirmPassword.classList.add("error");
    isValid = false;
  }

  if (!isValid) return;

  // ✅ CORRECT API ENDPOINT
  fetch("http://localhost:5000/api/forms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      age: age.value,
      mobile: mobile.value,
      password: password.value,
    }),
  })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      alert(data.message || "Registration successful!");
      document.getElementById("registerForm").reset();
    })
    .catch((err) => alert(err.message || "Server error"));
});
