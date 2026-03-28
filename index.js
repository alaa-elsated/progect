document.addEventListener("DOMContentLoaded", function () {
  let user = JSON.parse(localStorage.getItem("user"));
  let nav = document.querySelector(".nav");
  if (user) {
    nav.innerHTML = `
      <span> ${user.name}</span>
      ${user.role === "user" ? '<a href="create.html">+ Create Campaign</a>' : ''}
            ${user.role === "user" ? '<a href="MyCampaigns.html">+ My Campaigns</a>' : ''}
      ${user.role === "admin" ? '<a href="admin.html">Admin</a>' : ''}
      <a href="#" onclick="logout()">Logout</a>
    `;
  } else {
    nav.innerHTML = `
      <a href="login.html">Login</a>
    `;
  }
});
function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}
function search() {
  let value = document.getElementById("searchInput").value.toLowerCase();
  fetch("http://localhost:3000/campaigns")
    .then(res => res.json())
    .then(data => {
      let filtered = data.filter(c =>
        c.title.toLowerCase().includes(value)
      );
      let container = document.getElementById("campaignsContainer");
      container.innerHTML = "";
      if (filtered.length === 0) {
        container.innerHTML = "<p>No results found</p>";
        return;
      }
      filtered.forEach(c => {
        container.innerHTML += `
          <div class="card">
            <img src="${c.image}">
            <h3>${c.title}</h3>
            <p>${c.description}</p>
            <button onclick="viewDetails('${c.id}')">View</button>
          </div>
        `;
      });
      container.scrollIntoView({ behavior: "smooth" });
    });
}
fetch("http://localhost:3000/campaigns?isApproved=true")
  .then(res => res.json())
  .then(data => {
    let container = document.getElementById("campaignsContainer");

    data.forEach(campaign => {
      container.innerHTML += `
        <div class="card">
          <img src="${campaign.image || 'https://via.placeholder.com/300'}" />
          <div class="card-content">
            <h3>${campaign.title}</h3>
            <p>${campaign.description || "No description"}</p>
            <p><strong>Goal:</strong> $${campaign.goal}</p>
            <button onclick="viewDetails(${campaign.id})">View Details</button>
          </div>
        </div>
      `;
    });
  });
let user = JSON.parse(localStorage.getItem("user"));
if (user) {
  let nav = document.querySelector(".nav");
  nav.innerHTML = `
    <span>Welcome, ${user.name}</span>
    ${user.role === "admin" ? '<a href="admin.html">Admin</a>' : ''}
    <a href="#" onclick="logout()">Logout</a>
  `;
}
function viewDetails(id) {
  window.location.href = `details.html?id=${id}`;
}
fetch("http://localhost:3000/users")
  .then(res => res.json())
  .then(data => {
    document.getElementById("usersCount").innerText = data.length;
  });
fetch("http://localhost:3000/campaigns")
  .then(res => res.json())
  .then(data => {
    document.getElementById("campaignsCount").innerText = data.length;
  });
fetch("http://localhost:3000/pledges")
  .then(res => res.json())
  .then(data => {
    let total = data.reduce((sum, p) => sum + p.amount, 0);
    document.getElementById("pledgesTotal").innerText = "$" + total;
  });
function filterCategory(category) {
  let url = "http://localhost:3000/campaigns?isApproved=true";
  if (category !== "all") {
    url += `&category=${category}`;
  }
  fetch(url)
    .then(res => res.json())
    .then(data => {
      let container = document.getElementById("campaignsContainer");
      container.innerHTML = "";
      data.forEach(campaign => {
        container.innerHTML += `
          <div class="card">
            <img src="${campaign.image || 'https://via.placeholder.com/300'}" />
            <div class="card-content">
              <h3>${campaign.title}</h3>
              <p>${campaign.category}</p>
            </div>
          </div>
        `;
      });
    });
}