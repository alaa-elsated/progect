document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("registerForm");
  const message = document.getElementById("message");
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    fetch(`http://localhost:3000/users?email=${email}`)
      .then(res => res.json())
      .then(data => {
        if(data.length > 0){
          message.innerText = "Email already exists!";
        } else {
          fetch("http://localhost:3000/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: name,
              email: email,
              password: password,
              role: "user"
            })
          })
          .then(() => {
            alert("Registered Successfully ");
            window.location.href = "login.html";
          });
        }
      })
      .catch(err => console.error(err));
  });
});