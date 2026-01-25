function initProgressPage() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const dropdown = document.getElementById("studentDropdown");

    // Populate dropdown with only students
    const students = users.filter(u => u.role === 'student');
    students.forEach(s => {
        let option = document.createElement("option");
        option.value = s.id;
        option.text = `${s.name} (${s.email})`;
        dropdown.appendChild(option);
    });
}

function loadStudentProgress() {
    const studentId = document.getElementById("studentDropdown").value;
    const resultsDiv = document.getElementById("progress-results");
    const noDataMsg = document.getElementById("no-data-msg");
    const listArea = document.getElementById("coursesListArea");

    if (!studentId) {
        resultsDiv.style.display = "none";
        noDataMsg.style.display = "block";
        return;
    }

    // 1. Get Student Enrollment Data
    const enrollments = JSON.parse(localStorage.getItem("studentCourses_" + studentId)) || [];
    const courses = JSON.parse(localStorage.getItem("courses")) || [];

    // 2. Clear and Show UI
    listArea.innerHTML = "";
    resultsDiv.style.display = "block";
    noDataMsg.style.display = "none";

    if (enrollments.length === 0) {
        listArea.innerHTML = "<p>This student is not enrolled in any courses yet.</p>";
        return;
    }

    // 3. Render Each Course
    enrollments.forEach(enr => {
        const courseInfo = courses.find(c => c.id === enr.id);
        const totalLessons = courseInfo ? courseInfo.contents.length : 0;
        const finished = enr.completedLessons ? enr.completedLessons.length : 0;
        const progress = (totalLessons>0)?parseInt((finished/totalLessons)*100):0;
        listArea.innerHTML += `
            <div class="course-progress-card">
                <div style="display: flex; justify-content: space-between;">
                    <strong>${enr.title}</strong>
                    <span class="lesson-count">${finished} / ${totalLessons} Lessons Done</span>
                </div>
                <div class="bar-bg">
                    <div class="bar-fill" style="width: ${progress}%"></div>
                </div>
                <div style="text-align: right; font-size: 12px; font-weight: bold; color: #4e7df2;">
                    ${progress}% Completed
                </div>
            </div>
        `;
    });
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}