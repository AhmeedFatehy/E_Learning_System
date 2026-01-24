// Initialize Profile
function initProfile() {
    let student = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!student) {
        alert("Please login first...");
        window.location.href = "login.html";
        return;
    }
    document.getElementById("studentName").innerText = "Welcome, " + student.name;

    document.getElementById("studentFullName").value = student.name || "";
    document.getElementById("studentEmail").value = student.email || "";
    document.getElementById("studentPhone").value = student.phone || "";

    if(student.profilePic) {
        document.getElementById("profileImage").src = student.profilePic;
    }
}

function updateGlobalUser(updatedUser) {
    // 1. Update the session (LoggedInUser)
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

    // 2. Update the database (users array)
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const index = users.findIndex(u => u.id === updatedUser.id);
    
    if (index !== -1) {
        users[index] = updatedUser;
        localStorage.setItem("users", JSON.stringify(users));
    }
}

// Change Profile Picture
function changeProfilePic(event) {
    const reader = new FileReader();
    reader.onload = function(){
        const imgSrc = reader.result;
        document.getElementById("profileImage").src = imgSrc;

        let student = JSON.parse(localStorage.getItem("loggedInUser")) || {id:1};
        student.profilePic = imgSrc;
        updateGlobalUser(student);
    }
    reader.readAsDataURL(event.target.files[0]);
}

// Save Profile Changes
function saveProfile() {
    let student = JSON.parse(localStorage.getItem("loggedInUser"));
    student.name = document.getElementById("studentFullName").value.trim();
    student.email = document.getElementById("studentEmail").value.trim();
    student.phone = document.getElementById("studentPhone").value.trim();
    // Validations
    if (!newName || !newEmail) {
        return alert("Name and Email are required!");
    }

    // Check if email is taken by ANOTHER user
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = users.find(u => u.email === newEmail && u.id !== student.id);
    if (emailExists) {
        return alert("This email is already registered to another account.");
    }
    // --- Apply Changes ---
    student.name = newName;
    student.email = newEmail;
    student.phone = newPhone;
    updateGlobalUser(student); // Update both locations
    
    localStorage.setItem("loggedInUser", JSON.stringify(student));
    document.getElementById("studentName").innerText = "Welcome, " + student.name;
    alert("Profile updated successfully!");
}

// Change Password
function changePassword() {
    const current = document.getElementById("currentPassword").value;
    const newPass = document.getElementById("newPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    let student = JSON.parse(localStorage.getItem("loggedInUser"));

    if(!current || !newPass || !confirm){
        return alert("All fields are required!");
    }
    if (newPass.length < 6) {
        return alert("New password must be at least 6 characters.");
    }
    if(student.password && current !== student.password){
        return alert("Current password is incorrect!");
    }

    if(newPass !== confirm){
        return alert("New password and confirm password do not match!");
    }

    student.password = newPass;
    updateGlobalUser(student);

    alert("Password updated successfully!");
    document.getElementById("currentPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";
}

// Logout
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "../login.html";
}
