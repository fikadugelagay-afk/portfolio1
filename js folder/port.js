let form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let valid = true; // it used for cheek the validity form

    if (name === "") {
        document.getElementById("error").innerHTML = "Name is required";
        valid = false;
    } else {
        document.getElementById("error-1").innerHTML = "";
    }

    if (email === "") {
        document.getElementById("error-1").innerHTML = "Email is required";
        valid = false;
    } 
    else {
        document.getElementById("error-1").innerHTML = "";
    }

    if (password === "") {
        document.getElementById("error-2").innerHTML = "Password is required";
        valid = false;
    } else if (password.length < 8) {
        document.getElementById("error-2").innerHTML = "Password must be at least 8 characters";
        valid = false;
    } else {
        document.getElementById("error-2").innerHTML = "";
    }

    if (valid) {
        alert("Registration successful!");
    }

});
