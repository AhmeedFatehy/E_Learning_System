let currentCourse = null;
let currentLessonIndex = 0;

function loadCoursePlayer() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = Number(urlParams.get('id'));
    const currentUser = JSON.parse(localStorage.getItem('loggedInUser'));

    // 1. Load Course
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    currentCourse = courses.find(c => Number(c.id) === Number(courseId));

    // 2. Find this student's enrollment for this specific course
    const enrollments = JSON.parse(localStorage.getItem('studentCourses_' + currentUser.id)) || [];
    currentEnrollment = enrollments.find(enr => enr.id === courseId);

    if (!currentEnrollment) {
        alert("You are not enrolled in this course.");
        window.location.href = 'student_dashboard.html';
        return;
    }

    // Initialize completedLessons if it doesn't exist
    if (!currentEnrollment.completedLessons) currentEnrollment.completedLessons = [];

    document.getElementById("course-display-title").innerText = currentCourse.title;
    renderPlaylist();
    renderLesson(0);
}

function renderPlaylist() {
    const list = document.getElementById("lesson-list");
    list.innerHTML = "";

    currentCourse.contents.forEach((lesson, index) => {
        const div = document.createElement("div");
        div.className = `lesson-item ${index === currentLessonIndex ? 'active' : ''}`;
        div.id = `lesson-${index}`;
        div.innerHTML = `<strong>${index + 1}.</strong> ${lesson.title} <br> <small>${lesson.type.toUpperCase()}</small>`;
        div.onclick = () => renderLesson(index);
        list.appendChild(div);
    });
}

function getEmbedUrl(url) {
    let videoId = "";
    if (url.includes("v=")) {
        // Standard: youtube.com/watch?v=VIDEO_ID
        videoId = url.split("v=")[1].split("&")[0];
    } else if (url.includes("youtu.be/")) {
        // Short: youtu.be/VIDEO_ID
        videoId = url.split("youtu.be/")[1].split("?")[0];
    } else if (url.includes("embed/")) {
        // Already an embed link
        return url;
    }
    if(videoId)
        return `https://www.youtube.com/embed/${videoId}`;
    else return videoId;
}

function renderLesson(index) {
    currentLessonIndex = index;
    const lesson = currentCourse.contents[index];

    const container = document.getElementById("media-container");
    const titleDisplay = document.getElementById("current-lesson-title");

    titleDisplay.innerText = lesson.title;

    // Update Active UI in Sidebar
    document.querySelectorAll('.lesson-item').forEach(el => el.classList.remove('active'));
    document.getElementById(`lesson-${index}`).classList.add('active');

    // Handle Content Types
    if (lesson.type === 'video') {
       const videoUrl = getEmbedUrl(lesson.url);
        if (videoUrl) {
            container.innerHTML = `
                <iframe 
                    width="100%" 
                    height="450" 
                    src="${videoUrl}" 
                    frameborder="2" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>`;
        } else {
            container.innerHTML = `<div style="padding:50px; background:#ffebee; color:#c62828;">
                                        ⚠️ <strong>Error:</strong> This YouTube link is invalid or incorrectly formatted.
                                    </div>`;
            }
    } else if (lesson.type === 'pdf') {
        const googleViewerUrl = `https://docs.google.com/gview?url=${lesson.url}&embedded=true`;
        container.innerHTML = `<iframe src="${googleViewerUrl}" width="80%" height="700px" frameborder="0"></iframe>`;
    }

    // Update Button States
    document.getElementById("prevBtn").disabled = (index === 0);
    document.getElementById("nextBtn").disabled = (index === currentCourse.contents.length - 1);

    // Sync Checkbox State
    const checkbox = document.getElementById("completionCheckbox");
    checkbox.checked = currentEnrollment.completedLessons.includes(index);
}

function toggleLessonCompletion() {
    const isChecked = document.getElementById("completionCheckbox").checked;
    const lessonIndex = currentLessonIndex;

    if (isChecked) {
        if (!currentEnrollment.completedLessons.includes(lessonIndex)) {
            currentEnrollment.completedLessons.push(lessonIndex);
        }
    } else {
        currentEnrollment.completedLessons = currentEnrollment.completedLessons.filter(idx => idx !== lessonIndex);
    }
    updateAndSaveProgress();
}
function updateAndSaveProgress() {
    const currentUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const storageKey = 'studentCourses_' + currentUser.id;
    
    // 1. Calculate Percentage
    const totalLessons = currentCourse.contents.length;
    const completedCount = currentEnrollment.completedLessons.length;
    
    // Calculate progress (0 to 100)
    currentEnrollment.progress = Math.round((completedCount / totalLessons) * 100);

    // 2. Get the full enrollment list for this student
    let enrollments = JSON.parse(localStorage.getItem(storageKey)) || [];
    
    // 3. Find this course in the list and update it
    const courseIndex = enrollments.findIndex(enr => enr.id === currentCourse.id);
    if (courseIndex !== -1) {
        enrollments[courseIndex] = currentEnrollment;
    }

    // 4. Save back to LocalStorage
    localStorage.setItem(storageKey, JSON.stringify(enrollments));
    
    console.log(`Progress saved: ${currentEnrollment.progress}%`);
}
function changeLesson(step) {
    let newIndex = currentLessonIndex + step;
    if (newIndex >= 0 && newIndex < currentCourse.contents.length) {
        renderLesson(newIndex);
    }
}