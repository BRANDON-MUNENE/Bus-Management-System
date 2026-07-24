const form = document.getElementById("loginForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:3000/api/auth/login",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            email,
            password

        })

    });

    const data = await response.json();

    if(data.success){

        localStorage.setItem("token",data.token);

        alert("Login Successful");
        window.location.href = "dashboard.html";

    }

    else{

        document.getElementById("message").innerHTML=data.message;

    }

});