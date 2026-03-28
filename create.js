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
let user1 = JSON.parse(localStorage.getItem("user"));
if(!user1){
  alert("Please login first");
  window.location.href = "login.html";
}
function logout(){
  localStorage.removeItem("user");
  window.location.href = "login.html";
}
let user = JSON.parse(localStorage.getItem("user"));
if(!user){
  alert("Please login first");
  window.location.href = "login.html";
}
document.getElementById("campaignForm").addEventListener("submit", function(e){
  e.preventDefault();
  let title = document.getElementById("title").value;
  let description = document.getElementById("description").value;
  let goal = document.getElementById("goal").value;
  let deadline = document.getElementById("deadline").value;
  let category = document.getElementById("category").value;
  let file = document.getElementById("image").files[0];
  let reader = new FileReader();
  reader.onload = function(){
    let imageBase64 = reader.result;
    fetch("http://localhost:3000/campaigns", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title,
        description: description,
        goal: Number(goal),
        deadline: deadline,
        category: category,
        image: imageBase64,
        creatorId: user.id,
        isApproved: false 
      })
    })
    .then(() => {
      alert("Campaign Created! Waiting for admin approval ");
      window.location.href = "index.html";
    });
  };
  if(file){
    reader.readAsDataURL(file);
  } else {
    alert("Please select an image");
  }
});