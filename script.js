
let form = document.querySelector("form");

let username = document.getElementById("username");
let password = document.getElementById("password");
let checkbox = document.getElementById("checkbox");
let existing = document.getElementById("existing");

let savedUsername = localStorage.getItem("username");
let savedPassword = localStorage.getItem("password");

// Show existing user button if credentials are saved
if (savedUsername && savedPassword) {
    existing.style.display = "block";
} else {
    existing.style.display = "none";
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = username.value;
    let pass = password.value;

    alert("Logged in as " + name);

    if (checkbox.checked) {
        localStorage.setItem("username", name);
        localStorage.setItem("password", pass);
        existing.style.display = "block";
    } else {
        localStorage.removeItem("username");
        localStorage.removeItem("password");
        existing.style.display = "none";
    }
});


existing.addEventListener("click", function() {
    let name = localStorage.getItem("username");

    alert("Logged in as " + name);
});
