document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.querySelector("input[name='email']").value;
    let password = document.querySelector("input[name='password']").value;

    fetch(`http://localhost:3000/users?email=${email}`)
    .then(res => res.json())
    .then(data => {
        if(data.length > 0){
            let user = data[0];
            if(user.isActive === false){
                alert("Your account has been banned ");
                return;
            }
            if(user.password !== password){
                alert("Wrong password ");
                return;
            }
          localStorage.setItem("user", JSON.stringify(user));
            alert("Login Success");
            if(user.role === "admin"){
                window.location.href = "index.html";
            } else {
                window.location.href = "index.html";
            }

        } 
        else{
            let goRegister = confirm("User not found! Do you want to register?");

            if(goRegister){
                window.location.href = "register.html";
            }
        }

    })
    
});