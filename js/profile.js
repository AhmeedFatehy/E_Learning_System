// ==============================
// Initialize Profile
// ==============================
function initProfile() {
    let student = JSON.parse(localStorage.getItem("loggedInUser")) || {name:"Student", id:1};
    document.getElementById("studentName").innerText = "Welcome, " + student.name;

    document.getElementById("studentFullName").value = student.name || "";
    document.getElementById("studentEmail").value = student.email || "";
    document.getElementById("studentPhone").value = student.phone || "";

    if(student.profilePic) {
        document.getElementById("profileImage").src = student.profilePic;
    }
}

// ==============================
// Change Profile Picture
// ==============================
function changeProfilePic(event) {
    const reader = new FileReader();
    reader.onload = function(){
        const imgSrc = reader.result;
        document.getElementById("profileImage").src = imgSrc;

        let student = JSON.parse(localStorage.getItem("loggedInUser")) || {id:1};
        student.profilePic = imgSrc;
        localStorage.setItem("loggedInUser", JSON.stringify(student));
    }
    reader.readAsDataURL(event.target.files[0]);
}

// ==============================
// Save Profile Changes
// ==============================
function saveProfile() {
    let student = JSON.parse(localStorage.getItem("loggedInUser")) || {id:1};
    student.name = document.getElementById("studentFullName").value.trim();
    student.email = document.getElementById("studentEmail").value.trim();
    student.phone = document.getElementById("studentPhone").value.trim();

    localStorage.setItem("loggedInUser", JSON.stringify(student));
    document.getElementById("studentName").innerText = "Welcome, " + student.name;
    alert("Profile updated successfully!");
}

// ==============================
// Change Password
// ==============================
function changePassword() {
    const current = document.getElementById("currentPassword").value;
    const newPass = document.getElementById("newPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if(!current || !newPass || !confirm){
        return alert("All fields are required!");
    }

    let student = JSON.parse(localStorage.getItem("loggedInUser")) || {id:1};

    if(student.password && current !== student.password){
        return alert("Current password is incorrect!");
    }

    if(newPass !== confirm){
        return alert("New password and confirm password do not match!");
    }

    student.password = newPass;
    localStorage.setItem("loggedInUser", JSON.stringify(student));

    alert("Password updated successfully!");
    document.getElementById("currentPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";
}

// ==============================
// Logout
// ==============================
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "../login.html";
}
