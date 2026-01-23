function getUsers() {
    let users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

/* Register */
function register() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;
    let role = document.getElementById("role").value;
    let error = document.getElementById("error");

    error.innerHTML = "";

    if (!name || !email || !password || !confirm || !role) {
        error.innerHTML = "All fields are required.";
        return;
    }

    if (password.length < 6) {
        error.innerHTML = "Password must be at least 6 characters.";
        return;
    }

    if (password !== confirm) {
        error.innerHTML = "Passwords do not match.";
        return;
    }

    let users = getUsers();

    if (users.find(u => u.email === email)) {
        error.innerHTML = "Email already exists.";
        return;
    }

    let newUser = {
        id: Date.now(),
        name,
        email,
        password,
        role
    };

    users.push(newUser);
    saveUsers(users);

    alert("Registration successful!");
    window.location.href = "login.html";
}

/* Login */
function login() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    error.innerHTML = "";

    if (!email || !password) {
        error.innerHTML = "Please enter email and password.";
        return;
    }

    let users = getUsers();
    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        error.innerHTML = "Invalid email or password.";
        return;
    }
    // Save user ID only not al user info <==============
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    if (user.role === "student") {
        window.location.href = "student_dashboard.html";
    } else {
        window.location.href = "admin.html";
    }
}
