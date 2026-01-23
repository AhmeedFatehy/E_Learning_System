// ==============================
// Initialize Wishlist Page
// ==============================
function initWishlist() {
    let student = JSON.parse(localStorage.getItem("loggedInUser") || '{"id":1,"name":"Nesma"}');
    localStorage.setItem("loggedInUser", JSON.stringify(student));
    document.getElementById("studentName").innerHTML = "Welcome, " + student.name;

    if(!localStorage.getItem("wishlist_" + student.id)) {
        localStorage.setItem("wishlist_" + student.id, JSON.stringify([]));
    }

    loadWishlist();
}

// ==============================
// Load Wishlist
// ==============================
function loadWishlist() {
    let student = JSON.parse(localStorage.getItem("loggedInUser"));
    let wishlist = JSON.parse(localStorage.getItem("wishlist_" + student.id) || "[]");
    let table = document.getElementById("wishlistTable");
    let emptyMsg = document.getElementById("emptyMessage");

    table.innerHTML = `
        <tr>
            <th>Course Name</th>
            <th>Price</th>
            <th>Action</th>
        </tr>
    `;

    if (wishlist.length === 0) {
        emptyMsg.style.display = "block";
        return;
    } else {
        emptyMsg.style.display = "none";
    }

    wishlist.forEach(course => {
        let row = table.insertRow();
        row.insertCell(0).innerText = course.title;
        row.insertCell(1).innerText = course.price === 0 ? "Free" : "$" + course.price;
        row.insertCell(2).innerHTML = `
            <button class="remove-btn" onclick="removeItem(${course.id})">Remove</button>
            <button class="enroll-btn" onclick="showPaymentForm(${course.id})">Enroll</button>
        `;
    });
}

// ==============================
// Remove from Wishlist
// ==============================
function removeItem(courseId) {
    let student = JSON.parse(localStorage.getItem("loggedInUser"));
    let wishlist = JSON.parse(localStorage.getItem("wishlist_" + student.id) || "[]");
    wishlist = wishlist.filter(c => c.id !== courseId);
    localStorage.setItem("wishlist_" + student.id, JSON.stringify(wishlist));
    loadWishlist();
}
// ==============================
// Show Payment Form with Validation
// ==============================
function showPaymentForm(courseId) {
    let student = JSON.parse(localStorage.getItem("loggedInUser"));
    let courses = JSON.parse(localStorage.getItem("courses") || "[]");
    let course = courses.find(c => c.id === courseId);
    if (!course) return alert("Course not found!");

    // إنشاء صندوق الدفع
    let formHtml = `
        <div id="paymentBox" style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
            background:white; border:1px solid #ccc; padding:20px; z-index:999; border-radius:5px; width:300px;">
            <h3>Pay for "${course.title}"</h3>
            <input type="text" id="cardNumber" placeholder="Card Number (16 digits)" style="width:100%; margin:5px 0; padding:5px;" >
            <input type="text" id="cardHolder" placeholder="Card Holder Name" style="width:100%; margin:5px 0; padding:5px;">
            <input type="text" id="expiryDate" placeholder="Expiry Date (MM/YY)" style="width:100%; margin:5px 0; padding:5px;">
            <input type="password" id="cvv" placeholder="CVV (3 or 4 digits)" style="width:100%; margin:5px 0; padding:5px;">
            <button onclick="buyCourse(${course.id})" style="background:#28a745; color:white; padding:5px 10px; margin-top:10px;">Buy / Enroll</button>
            <button onclick="closePaymentBox()" style="background:#e74c3c; color:white; padding:5px 10px; margin-top:10px;">Cancel</button>
            <p id="paymentError" style="color:red; display:none; margin-top:5px;"></p>
        </div>
    `;
    let div = document.createElement("div");
    div.id = "paymentContainer";
    div.innerHTML = formHtml;
    document.body.appendChild(div);
}

// ==============================
// Buy / Enroll with Validation
// ==============================
function buyCourse(courseId) {
    let student = JSON.parse(localStorage.getItem("loggedInUser"));
    let courses = JSON.parse(localStorage.getItem("courses") || "[]");
    let course = courses.find(c => c.id === courseId);
    if (!course) return alert("Course not found!");

    // جلب القيم من النموذج
    let cardNumber = document.getElementById("cardNumber").value.trim();
    let cardHolder = document.getElementById("cardHolder").value.trim();
    let expiryDate = document.getElementById("expiryDate").value.trim();
    let cvv = document.getElementById("cvv").value.trim();
    let errorEl = document.getElementById("paymentError");

    // Validation
    if (!cardNumber || !cardHolder || !expiryDate || !cvv) {
        errorEl.innerText = "Please fill in all fields.";
        errorEl.style.display = "block";
        return;
    }

    if (!/^\d{16}$/.test(cardNumber)) {
        errorEl.innerText = "Card Number must be 16 digits.";
        errorEl.style.display = "block";
        return;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
        errorEl.innerText = "Expiry Date must be in MM/YY format.";
        errorEl.style.display = "block";
        return;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
        errorEl.innerText = "CVV must be 3 or 4 digits.";
        errorEl.style.display = "block";
        return;
    }

    // إذا كل شيء صح، سجل الكورس للطالب
    let studentCourses = JSON.parse(localStorage.getItem("studentCourses_" + student.id) || "[]");
    if(!studentCourses.find(c => c.id === courseId)) {
        studentCourses.push({id: course.id, title: course.title, progress:0});
        localStorage.setItem("studentCourses_" + student.id, JSON.stringify(studentCourses));
    }

    // إزالة من Wishlist
    removeItem(courseId);
    closePaymentBox();
    alert("تم الاشتراك بنجاح في " + course.title);
}


// ==============================
// Close Payment Box
// ==============================
function closePaymentBox() {
    let div = document.getElementById("paymentContainer");
    if(div) div.remove();
}

// ==============================
// Buy / Enroll
// ==============================
function buyCourse(courseId) {
    let student = JSON.parse(localStorage.getItem("loggedInUser"));
    let courses = JSON.parse(localStorage.getItem("courses") || "[]");
    let course = courses.find(c => c.id === courseId);
    if (!course) return alert("Course not found!");

    // ممكن تتحقق من بيانات البطاقة لو حابة
    // let cardNumber = document.getElementById("cardNumber").value; ...

    // تسجيل الكورس للطالب
    let studentCourses = JSON.parse(localStorage.getItem("studentCourses_" + student.id) || "[]");
    if(!studentCourses.find(c => c.id === courseId)) {
        studentCourses.push({id: course.id, title: course.title, progress:0});
        localStorage.setItem("studentCourses_" + student.id, JSON.stringify(studentCourses));
    }

    // إزالة من Wishlist
    removeItem(courseId);
    closePaymentBox();
    alert("تم الاشتراك بنجاح في " + course.title);
}

// ==============================
// Logout
// ==============================
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "../login.html";
}
