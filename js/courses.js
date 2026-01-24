let tempContents = [];
function populateCategoryDropdown(){
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    const categoriesMenu = document.getElementById("courseCategorySelect")
    categoriesMenu.innerHTML = `<option disabled selected value="">Select Category</option>`
    for(let category of categories){
        const categoryOption = document.createElement('option')
        categoryOption.setAttribute("value", category.id);
        categoryOption.innerText = category.Name;
        categoriesMenu.appendChild(categoryOption);
    }
}

function validateCourseTitle(title){
    let titleRegex = /^(?=.{3,120}$)[A-Za-z0-9][A-Za-z0-9 :\-(),.&+\/]*$/;
    return titleRegex.test(title)
}

function validatePersonName(name){
    let nameRegex = /^[a-zA-Z]+([a-zA-Z ]{0,1}[a-zA-Z]+){0,2}$/;
    return nameRegex.test(name)
}

function findCourseByTitle(title){
    let courses = JSON.parse(localStorage.getItem('courses'))|| [];
    let left=0, right=courses.length-1, mid;
    while(left<=right){
        mid = Math.floor(left + (right - left) / 2);
        if(courses[mid].title===title) return mid;
        else if(courses[mid].title>title) right =mid-1;
        else left=mid+1;
    }
    return -1;
}

// Helper function to show/hide errors
function displayCourseError(message) {
    const container = document.getElementById("courseErrorContainer");
    const textSpan = document.getElementById("courseErrorText");
    
    if (message) {
        textSpan.innerText = "⚠️ " + message;
        container.style.display = "block"; // Show the div
        // Auto-scroll to error so admin sees it
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        container.style.display = "none"; // Hide the div
    }
}

function saveCourse(e, updating){
    e.preventDefault();
    let courseForm = document.forms[0];
    let courseTitle = courseForm["courseTitle"].value
    if(!validateCourseTitle(courseTitle)){
        displayCourseError("Invalid Course Title. Use letters and numbers (3-50 chars).");
        return;
    }
    if(!updating && findCourseByTitle(courseTitle)!=-1){
        displayCourseError("Course Title already found!!");
        return;
    }
    let categoryId = document.getElementById("courseCategorySelect").value
    //console.log(categoryId)
    if(categoryId === ""){
        displayCourseError("Please select a category for the course.");
        return;
    }
    let instructorName = courseForm["courseInstructor"].value
    if(!validatePersonName(instructorName)){
        displayCourseError("Invalid Instructor Name. Please use letters only.");
        return;
    }
    let description = courseForm["courseDescription"].value
    if (description.length < 100) {
        displayCourseError("Description is too short (minimum 100 characters).");
        return;
    }
    let price = parseFloat(courseForm["coursePrice"].value)
    if (isNaN(price) || price < 0) {
        displayCourseError("Price must be a valid positive number.");
        return;
    }
    let duration = courseForm["courseDuration"].value
   if (duration < 1 || duration > 200) {
        displayCourseError("Duration must be between 1 and 200 hours.");
        return;
    }
    let imgURL = courseForm["courseImage"].value
    
    let courseId = Date.now();
    let courses = JSON.parse(localStorage.getItem('courses'))|| [];

    if (updating) {
        // Find by ID from the hidden attribute we set during load
        courseId = Number(courseForm.getAttribute("data-edit-id"));
        let idx = findCourseByTitle(courseTitle)
        if (idx !== -1 && courses[idx].id!=courseId) {
            displayCourseError("Another course already exists with this title.");
            return;
        }
    } else {
        // Check for duplicates only on new entries
        if (findCourseByTitle(courseTitle) !== -1) {
            displayCourseError("A course with this title already exists.");
            return;
        }
        courseId = Date.now();
    }
    //console.log(categoryId)
    let courseObj = {
        "id":courseId,
        "title":courseTitle,
        "instructorName":instructorName,
        "categoryId":categoryId,
        "description":description,
        "price":price,
        "duration":duration,
        "imgURL":imgURL,
        "contents":tempContents
    }
    // 4. Update the Array
    if (updating) {
        let index = courses.findIndex(c => c.id === courseId);
        courses[index] = courseObj;
    } else {
        courses.push(courseObj);
    }
    courses = courses.sort((c1, c2)=>{return c1.title.localeCompare(c2.title)});
    localStorage.setItem('courses', JSON.stringify(courses));
    displayCourseError(null)
    alert("Course " + courseObj.title + " added successfully..")
    window.location.href="admin.html"
}

function displayCourses() {
    let courses = JSON.parse(localStorage.getItem('courses')) || [];
    const categoryFilter = document.getElementById("adminCategoryFilter").value;
    const categories = JSON.parse(localStorage.getItem('categories')) || [];
    const container = document.getElementById("courseListContainer");
    
    container.innerHTML = ""; // Clear current view

    if (courses.length === 0) {
        container.innerHTML = "<p>No courses found. Add your first one!</p>";
        return;
    }
    courses = courses.filter(c => {
        return categoryFilter === "all" || c.categoryId == categoryFilter;
    });

    courses.forEach(course => {
        // Find the category name by matching the ID
        const categoryObj = categories.find(c => c.id == course.categoryId);
        const categoryName = categoryObj ? categoryObj.Name : "Uncategorized";

        // Create the Course Card
        const courseCard = document.createElement("div");
        courseCard.className = "course-card-item";
        courseCard.style.cssText = "border: 1px solid #ddd; padding: 10px; margin-bottom: 10px; background: #fff;";

        courseCard.innerHTML = `
            <div style="cursor:pointer;">
                <strong style="font-size: 16px;">${course.title} | By ${course.instructorName}</strong><br>
                <small style="color: #666;">Category: ${categoryName}</small>
                <div style="color: #2d3e61; font-weight: bold; margin-top: 5px;">EGP ${course.price}</div>
            </div>
            <div style="margin-top: 10px; text-align: right;">
                <button onclick="window.location.href='edit-course.html?id=${course.id}'">Edit</button>
                <button onclick="deleteCourse(${course.id})">Delete</button>
            </div>
        `;
        container.appendChild(courseCard);
    });
}

// Function to view full details (could be used to view course details at event onclick(courseId))
/*function viewCourseDetails(id) {
    window.location.href = `view-course.html?id=${id}`
     const courses = JSON.parse(localStorage.getItem('courses')) || [];
    const course = courses.find(c => c.id === id);
    
    // For now, let's use a simple alert to show all info
    alert(
        "Course: " + course.title + "\n" +
        "Instructor: " + course.instructorName + "\n" +
        "Duration: " + course.duration + "\n" +
        "Description: " + course.description
    ); 
}*/

function deleteCourse(id) {
    if (confirm("Are you sure you want to delete this course?")) {
        let courses = JSON.parse(localStorage.getItem('courses')) || [];
        courses = courses.filter(c => c.id !== id);
        localStorage.setItem('courses', JSON.stringify(courses));
        displayCourses(); // Refresh the list
    }
}


/* function addContentToList() { // <==========> replaced with addContentToTemp(e) function.
    const title = document.getElementById("contentTitle").value;
    const type = document.getElementById("contentType").value;
    const url = document.getElementById("contentUrl").value;

    if (title && url) {
        tempContents.push({ title, type, url });
        renderContentPreview();
        // Clear inputs
        document.getElementById("contentTitle").value = "";
        document.getElementById("contentUrl").value = "";
    }
} */

function renderContentPreview() {
    const list = document.getElementById("contentListPreview");
    list.innerHTML = "";
    console.log(tempContents)
    tempContents.forEach((item, index) => {
        list.innerHTML += `
            <li>
                <span style="color: #4e7df2;">[${item.type.toUpperCase()}]</span> ${item.title}
                <button type="button" class="delete-btn" onclick="removeTempContent(${index})">Remove</button>
                <div class="clear"></div>
            </li>`;
    });
}

// Call this if editing to load existing content
function setExistingContents(contentArray) {
    tempContents = contentArray || [];
    renderContentPreview();
}

function addContentToTemp(e) {
    e.preventDefault();
    const title = document.getElementById("contentTitle").value;
    const type = document.getElementById("contentType").value;
    const url = document.getElementById("contentUrl").value;

    if (title && url) {
        tempContents.push({ title, type, url });
        renderContentPreview();
        // Clear inputs
        document.getElementById("contentTitle").value = "";
        document.getElementById("contentUrl").value = "";
    } else {
        alert("Please fill in Content Title and URL");
    }
}

function removeTempContent(index) {
    tempContents.splice(index, 1);
    renderContentPreview();
}

// Used when updating a course, to fill its old data
function loadCourseData(){
    // 1. Get ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = Number(urlParams.get('id'));

    // 2. Find course
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    const course = courses.find(c => c.id === courseId);

    if (course) {
        // 3. Fill Form
        document.getElementById("courseTitle").value = course.title;
        document.getElementById("courseCategorySelect").value = course.categoryId;
        document.getElementById("courseInstructor").value = course.instructorName;
        document.getElementById("courseDescription").value = course.description;
        document.getElementById("coursePrice").value = course.price;
        document.getElementById("courseDuration").value = course.duration;
        document.getElementById("courseImage").value = course.imgURL;
        tempContents = course.contents || [];
        renderContentPreview();
        // Store the ID in a hidden way so the "Save" function knows which one to update
        document.getElementById("addCourseForm").setAttribute("data-edit-id", courseId); 
    }
}


function populateAdminFilter() {
    const categories = JSON.parse(localStorage.getItem("categories")) || [];
    const filterSelect = document.getElementById("adminCategoryFilter");
    
    categories.forEach(cat => {
        filterSelect.innerHTML += `<option value="${cat.id}">${cat.Name}</option>`;
    });
}