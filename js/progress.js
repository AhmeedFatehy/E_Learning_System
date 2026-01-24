// ==============================
// Initialize Progress Page
// ==============================
function initProgress() {
    const student = JSON.parse(localStorage.getItem("loggedInUser") || '{"id":1,"name":"Nesma"}');
    document.getElementById("studentName").innerText = "Welcome, " + student.name;

    loadProgress();
}

// ==============================
// Load and display enrolled courses with video contents
// ==============================
function loadProgress() {
    const container = document.getElementById("progressContainer");
    container.innerHTML = "";

    const student = JSON.parse(localStorage.getItem("loggedInUser"));
    const enrolled = JSON.parse(localStorage.getItem("studentCourses_" + student.id) || "[]");
    const allCourses = JSON.parse(localStorage.getItem("courses") || "[]");

    if (enrolled.length === 0) {
        container.innerHTML = "<p>You have not enrolled in any courses yet.</p>";
        return;
    }

    enrolled.forEach(course => {
        const courseData = allCourses.find(c => c.id === course.id);
        const progress = course.progress || 0;

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${courseData?.imgURL || '../images/js.png'}" alt="${course.title}">
            <h4>${course.title}</h4>
            <p>${courseData?.description || ''}</p>
            <p><b>Duration:</b> ${courseData?.duration || ''}</p>
            <p><b>Price:</b> ${courseData?.price === 0 ? 'Free' : '$' + courseData.price}</p>
            <div class="progress-bg" style="background:#ddd; height:10px;">
                <div class="progress-fill" style="background:green; width:${progress}%; height:100%;"></div>
            </div>
            <p>${progress}% Completed</p>
            <button class="update-btn" onclick="window.location.href='view-course.html?id=${course.id}'">Resume Course</button>
        `;

        container.appendChild(card);
    });
}

// ==============================
// Update Progress for a course
// ==============================
function updateProgress(courseId) {
    const student = JSON.parse(localStorage.getItem("loggedInUser"));
    const enrolled = JSON.parse(localStorage.getItem("studentCourses_" + student.id) || "[]");
    const course = enrolled.find(c => c.id === courseId);
    if (!course) return;

    let newProgress = prompt(`Enter progress percentage for "${course.title}" (0-100):`, course.progress || 0);
    if (newProgress === null) return;

    newProgress = Number(newProgress);
    if (isNaN(newProgress) || newProgress < 0 || newProgress > 100) {
        alert("Please enter a valid number between 0 and 100");
        return;
    }

    course.progress = newProgress;
    localStorage.setItem("studentCourses_" + student.id, JSON.stringify(enrolled));
    loadProgress();
}

// ==============================
// Logout
// ==============================
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "../login.html";
}
