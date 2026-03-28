document.addEventListener("DOMContentLoaded", function(){
  let user = JSON.parse(localStorage.getItem("user"));
  let nav = document.querySelector(".nav");
  if(user){
    nav.innerHTML = `
      <span>Welcome, ${user.name}</span>
      ${user.role === "user" ? '<a href="create.html">+ Create Campaign</a>' : ''}
      ${user.role === "admin" ? '<a href="admin.html">Admin</a>' : ''}
      <a href="#" onclick="logout()">Logout</a>
    `;
  } else {
    nav.innerHTML = `
      <a href="login.html">Login</a>
    `;
  }
});
function logout(){
  localStorage.removeItem("user");
  window.location.href = "login.html";
}
let params = new URLSearchParams(window.location.search);
let id = params.get("id");
fetch(`http://localhost:3000/campaigns/${id}`)
  .then(res => res.json())
  .then(c => {
    document.getElementById("title").value = c.title;
    document.getElementById("goal").value = c.goal;
    document.getElementById("deadline").value = c.deadline;
  });
document.getElementById("editForm").addEventListener("submit", function(e){
  e.preventDefault();
  let title = document.getElementById("title").value;
  let goal = document.getElementById("goal").value;
  let deadline = document.getElementById("deadline").value;
  fetch(`http://localhost:3000/campaigns/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      goal: goal,
      deadline: deadline
    })
  })
  .then(() => {
    alert("Updated Successfully ");
    window.location.href = "index.html";
  });
});