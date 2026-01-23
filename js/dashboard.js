// Get logged in student
function getLoggedInStudent() {
    return JSON.parse(localStorage.getItem("loggedInUser"));
}

// Get student courses
function getStudentCourses(studentId) {
    let data = localStorage.getItem("studentCourses_" + studentId);
    return data ? JSON.parse(data) : [];
}

// Initialize Dashboard
function initDashboard() {
    let student = getLoggedInStudent();

    if (!student) {
        window.location.href = "login.html";
        return;
    }

    document.getElementById("studentName").innerHTML =
        "Welcome, " + student.name;

    let courses = getStudentCourses(student.id);

    let total = courses.length;
    let completed = courses.filter(c => c.progress === 100).length;
    let inProgress = total - completed;

    document.getElementById("totalCourses").innerHTML = total;
    document.getElementById("completedCourses").innerHTML = completed;
    document.getElementById("inProgressCourses").innerHTML = inProgress;

    let recentList = document.getElementById("recentActivities");
    let noCoursesMsg = document.getElementById("noCoursesMessage");

    recentList.innerHTML = "";

    if (courses.length === 0) {
        noCoursesMsg.style.display = "block";
        return;
    } else {
        noCoursesMsg.style.display = "none";
    }

    // عرض آخر 3 كورسات مع رابط للـ progress
    courses.slice(-3).reverse().forEach(course => {
        let li = document.createElement("li");
        li.innerHTML = `<a href="progress.html?courseId=${course.id}">${course.title}</a> - ${course.progress}% completed`;
        recentList.appendChild(li);
    });
}

// Logout
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
