let user = JSON.parse(localStorage.getItem("user"));
if(!user){
  window.location.href = "login.html";
}
fetch("http://localhost:3000/campaigns")
  .then(res => res.json())
  .then(data => {
    console.log(data); 
    let filtered = data.filter(c => String(c.creatorId) === String(user.id));
    console.log(filtered);
    let table = document.getElementById("myCampaigns");
    table.innerHTML = "";
    if(filtered.length === 0){
      table.innerHTML = `<tr><td colspan="5">No campaigns found</td></tr>`;
      return;
    }
    filtered.forEach(c => {
      table.innerHTML += `
        <tr>
          <td>${c.title}</td>
          <td>$${c.goal}</td>
          <td>${c.deadline || "-"}</td>
          <td>${c.isApproved ? "Approved" : "Pending"}</td>
          <td>
            <button onclick="editCampaign('${c.id}')">Edit</button>
            <button onclick="deleteCampaign('${c.id}')">Delete</button>
          </td>
        </tr>
      `;
    });
  });
  function editCampaign(id){
  window.location.href = `edit.html?id=${id}`;
}
function deleteCampaign(id){
  let confirmDelete = confirm("Are you sure?");
  if(confirmDelete){
    fetch(`http://localhost:3000/campaigns/${id}`, {
      method: "DELETE"
    })
    .then(() => {
      alert("Deleted Successfully");
      location.reload();
    });
  }
}fetch(`http://localhost:3000/pledges`)
  .then(res => res.json())
  .then(data => {
    let filtered = data.filter(p => String(p.userId) === String(user.id));
    console.log(filtered);
    let table = document.getElementById("pledgesTable");
    table.innerHTML = "";
    if(filtered.length === 0){
      table.innerHTML = `<tr><td colspan="2">No pledges yet</td></tr>`;
      return;
    }
    filtered.forEach(p => {
      table.innerHTML += `
        <tr>
          <td>${p.campaignId}</td>
          <td>$${p.amount}</td>
        </tr>
      `;
    });
  });