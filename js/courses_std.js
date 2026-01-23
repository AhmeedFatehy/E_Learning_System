// ==============================
// Default Courses
// ==============================
const defaultCourses = [
    {
        id: 1,
        title: "HTML",
        description: "Full Structure",
        price: 50,
        duration: "20 hours",
        imgURL: "images/html.jpeg",
        contents: ["videos/html1.mp4", "videos/html2.mp4", "videos/html3.mp4"]
    },
    {
        id: 2,
        title: "Python Basics",
        description: "Python for beginners",
        price: 0,
        duration: "15 hours",
        imgURL: "images/python.png",
        contents: ["videos/python1.mp4", "videos/python2.mp4"]
    }
];

if (!localStorage.getItem("courses")) {
    localStorage.setItem("courses", JSON.stringify(defaultCourses));
}

// ==============================
// Utilities
// ==============================
function getLoggedInStudent() {
    return JSON.parse(localStorage.getItem("loggedInUser"));
}

function getStudentCourses(studentId) {
    let data = localStorage.getItem("studentCourses_" + studentId);
    return data ? JSON.parse(data) : [];
}

// ==============================
// Initialize Courses Page
// ==============================
function initCourses() {
    const student = getLoggedInStudent();
    document.getElementById("studentName").innerText = "Welcome, " + student.name;

    localStorage.setItem(
        "studentCourses_" + student.id,
        localStorage.getItem("studentCourses_" + student.id) || "[]"
    );

    localStorage.setItem(
        "wishlist_" + student.id,
        localStorage.getItem("wishlist_" + student.id) || "[]"
    );

    displayCourses();
}

// ==============================
// Display Courses (No contents here)
// ==============================
function displayCourses(listData) {
    const student = getLoggedInStudent();
    const courses = listData || JSON.parse(localStorage.getItem("courses") || "[]");
    const enrolled = JSON.parse(localStorage.getItem("studentCourses_" + student.id) || "[]");
    const container = document.getElementById("coursesList");
    container.innerHTML = "";

    courses.forEach(course => {
        const isEnrolled = enrolled.find(c => c.id === course.id);
        const image = course.imgURL || "../images/default-course.png";

        container.innerHTML += `
<div class="card">
    <img src="${image}" class="course-img">
    <h4>${course.title}</h4>
    <p>${course.description}</p>
    <p><b>Duration:</b> ${course.duration}</p>
    <p><b>Price:</b> ${course.price === 0 ? "Free" : "$" + course.price}</p>

    <button class="wish-btn" onclick="addToWishlist(${course.id})">Wishlist</button>
    <button class="enroll-btn" onclick="showPaymentForm(${course.id})" ${isEnrolled ? "disabled" : ""}>Enroll</button>

    <div class="status" id="status_${course.id}">
        ${isEnrolled ? `
            <span class='enrolled-text'>You are enrolled</span>
            <button class="cancel-btn" onclick="cancelEnrollment(${course.id})">Cancel</button>
        ` : ""}
    </div>

    <div class="payment-box" id="payment_${course.id}"></div>
</div>`;
    });
}

// ==============================
// Search & Filter
// ==============================
function searchCourses() {
    const q = document.getElementById("courseSearch").value.toLowerCase();
    const courses = JSON.parse(localStorage.getItem("courses") || "[]");
    displayCourses(courses.filter(c => c.title.toLowerCase().includes(q)));
}

function filterCourses() {
    const f = document.getElementById("priceFilter").value;
    const courses = JSON.parse(localStorage.getItem("courses") || "[]");
    const result = courses.filter(c =>
        f === "free" ? c.price === 0 :
        f === "paid" ? c.price > 0 : true
    );
    displayCourses(result);
}

// ==============================
// Wishlist
// ==============================
function addToWishlist(courseId) {
    const student = getLoggedInStudent();
    let wishlist = JSON.parse(localStorage.getItem("wishlist_" + student.id) || "[]");
    const courses = JSON.parse(localStorage.getItem("courses") || "[]");
    const course = courses.find(c => c.id === courseId);
    if (!wishlist.find(c => c.id === courseId)) {
        wishlist.push(course);
        localStorage.setItem("wishlist_" + student.id, JSON.stringify(wishlist));
        alert("Added to wishlist");
    }
}

// ==============================
// Cancel Enrollment
// ==============================
function cancelEnrollment(courseId) {
    const student = getLoggedInStudent();
    let enrolled = JSON.parse(localStorage.getItem("studentCourses_" + student.id) || "[]");
    enrolled = enrolled.filter(c => c.id !== courseId);
    localStorage.setItem("studentCourses_" + student.id, JSON.stringify(enrolled));

    // Reset status and payment box
    const statusDiv = document.getElementById(`status_${courseId}`);
    if (statusDiv) statusDiv.innerHTML = "";

    const paymentDiv = document.getElementById(`payment_${courseId}`);
    if (paymentDiv) paymentDiv.innerHTML = "";

    displayCourses(); // Refresh list
    alert("تم إلغاء تسجيلك في الكورس بنجاح.");
}
// ==============================
// Payment / Enroll
// ==============================
function showPaymentForm(courseId) {
    const student = getLoggedInStudent();
    const courses = JSON.parse(localStorage.getItem("courses") || "[]");
    const course = courses.find(c => c.id === courseId);

    // تحقق إذا كان مسجل مسبقًا
    const enrolled = JSON.parse(localStorage.getItem("studentCourses_" + student.id) || [])
        .find(c => c.id === courseId);
    if (enrolled) {
        document.getElementById(`status_${courseId}`).innerText = "You are already enrolled";
        return;
    }

    // إذا الكورس مجاني، اشترك مباشرة بدون نموذج الدفع
    if (course.price === 0) {
        processPayment(courseId, true); // نمرر true ليدل على أنه مجاني
        return;
    }

    // إذا الكورس مدفوع، اعرض نموذج الدفع
    document.getElementById(`payment_${courseId}`).innerHTML = `
        <input placeholder="Cardholder Name" id="name_${courseId}">
        <input placeholder="Card Number" id="number_${courseId}">
        <input placeholder="MM/YY" id="exp_${courseId}">
        <input placeholder="CVV" id="cvv_${courseId}">
        <button class="pay-btn" onclick="processPayment(${courseId})">Confirm Payment</button>
    `;
}

function processPayment(courseId, isFree = false) {
    const student = getLoggedInStudent();
    const studentCourses = JSON.parse(localStorage.getItem("studentCourses_" + student.id) || "[]");
    const courses = JSON.parse(localStorage.getItem("courses") || "[]");
    const course = courses.find(c => c.id === courseId);

    // إذا الكورس مدفوع، يمكن هنا إضافة تحقق من الدفع (اختياري)
    if (!isFree) {
        // يمكن التحقق من صحة بيانات الدفع هنا
        // حاليًا مجرد محاكاة
        const cardName = document.getElementById(`name_${courseId}`).value;
        if (!cardName) {
            alert("Please enter cardholder name");
            return;
        }
    }

    // إضافة الكورس للمسجلين
    studentCourses.push({ id: course.id, title: course.title, progress: 0 });
    localStorage.setItem("studentCourses_" + student.id, JSON.stringify(studentCourses));

    // تحديث الواجهة
    document.getElementById(`payment_${courseId}`).innerHTML = "";
    document.getElementById(`status_${courseId}`).innerHTML = `
        <span class='enrolled-text'>You are enrolled</span>
        <button class="cancel-btn" onclick="cancelEnrollment(${courseId})">Cancel</button>
    `;
}
