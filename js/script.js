// Save role and go to signup
function goToSignup(role) {
    localStorage.setItem("role", role);
    window.location.href = "signup.html";
}

// Show role on signup page
document.addEventListener("DOMContentLoaded", () => {
    const roleText = document.getElementById("roleText");
    const role = localStorage.getItem("role");

    if (roleText && role) {
        roleText.textContent = role.toUpperCase();
    }
});

// Signup logic
function signup(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = localStorage.getItem("role");

    const user = { name, email, password, role };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful!");
    window.location.href = "login.html";
}

// Login logic
function login(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        alert("No user found. Please sign up first.");
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        alert(`Welcome ${storedUser.name} (${storedUser.role})`);
        // next: dashboard redirect
    } else {
        alert("Invalid credentials");
    }
}
function goBackToRole() {
    window.location.href = "index.html";
}

function goBackToSignup() {
    window.location.href = "signup.html";
}

