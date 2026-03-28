
let params = new URLSearchParams(window.location.search);
let id = params.get("id");
let user = JSON.parse(localStorage.getItem("user"));
fetch(`http://localhost:3000/campaigns/${id}`)
  .then(res => res.json())
  .then(campaign => {
    fetch(`http://localhost:3000/pledges`)
  .then(res => res.json())
  .then(pledges => {
    let filtered = pledges.filter(p => String(p.campaignId) === String(id));
    let total = filtered.reduce((sum, p) => sum + p.amount, 0);
let supporters = pledges.length;
    console.log(filtered);
        let percent = (total / campaign.goal) * 100;
        if(percent > 100) percent = 100;
        let container = document.getElementById("detailsContainer");
        container.innerHTML = `
          <img src="${campaign.image || 'https://via.placeholder.com/300'}">
          <h2>${campaign.title}</h2>
          <p>${campaign.description || "No description"}</p>
          <p><strong>Goal:</strong> $${campaign.goal}</p>
          <p><strong>Raised:</strong> $${total}</p>
          <div class="progress">
            <div class="progress-bar" style="width:${percent}%"></div>
          </div>
          <div class="support-box">
            <input type="number" id="amount" placeholder="Enter amount">
            <button onclick="support()">Support</button>
          </div>
        `;
      });
  });
function support(){
  if(!user){
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }
  let amount = document.getElementById("amount").value;
  if(amount <= 0){
    alert("Enter valid amount");
    return;
  }
  fetch("http://localhost:3000/pledges", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      amount: Number(amount),
      campaignId: String(id),
      userId: user.id
    })
  })
  .then(() => {
    alert("Thank you for your support ");
    location.reload();
  });

}