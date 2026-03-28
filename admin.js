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
let user = JSON.parse(localStorage.getItem("user"));
if(!user || user.role !== "admin"){
  alert("Access Denied!");
  window.location.href = "login.html";
}
fetch("http://localhost:3000/users")
  .then(res => res.json())
  .then(data => {
    let table = document.getElementById("usersTable");
    data.forEach(u => {
      table.innerHTML += `
        <tr>
          <td>${u.name}</td>
          <td>${u.email}</td>
          <td>
            <button onclick="banUser('${u.id}')">Ban</button>
          </td>
        </tr>
      `;
    });
  });
  function banUser(id){
  fetch(`http://localhost:3000/users/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isActive: false })
  })
  .then(() => {
    alert("User Banned");
    location.reload();
  });
}
fetch("http://localhost:3000/campaigns")
  .then(res => res.json())
  .then(data => {
    let table = document.getElementById("campaignsTable");

    data.forEach(c => {
      table.innerHTML += `
        <tr>
          <td>${c.title}</td>
          <td>$${c.goal}</td>
          <td>${c.isApproved ? "Approved" : "Pending"}</td>
          <td>
            <button onclick="approve('${c.id}')">Approve</button>
            <button onclick="deleteCampaign('${c.id}')">Delete</button>
           
          </td>
        </tr>
      `;
    });
  });
  function approve(id){
  fetch(`http://localhost:3000/campaigns/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isApproved: true })
  })
  .then(() => {
    alert("Campaign Approved");
    location.reload();
  });
}
function deleteCampaign(id){
  fetch(`http://localhost:3000/campaigns/${id}`, {
    method: "DELETE"
  })
  .then(() => {
    alert("Deleted");
    location.reload();
  });
}
fetch("http://localhost:3000/pledges")
  .then(res => res.json())
  .then(data => {

    let table = document.getElementById("pledgesTable");
    table.innerHTML = "";

    data.forEach(p => {
      table.innerHTML += `
        <tr>
          <td>${p.amount}</td>
          <td>${p.userId}</td>
          <td>${p.campaignId}</td>
          <td>
            <button onclick="deletePledge('${p.id}')">Delete</button>
          </td>
        </tr>
      `;
    });

  });