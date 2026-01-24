function loadDashboardStats() {
    const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const courses = JSON.parse(localStorage.getItem("courses")) || [];

    // 1. Update Welcome Name
    document.getElementById("adminNameDisplay").innerText = currentUser.name;

    // 2. Count Students vs Admins
    const studentCount = users.filter(u => u.role === 'student').length;

    // 3. Count Total Enrollments and Wishlist items across ALL users
    let totalEnrollments = 0;
    let totalWishlistItems = 0;

    // We look through every student's specific storage keys
    users.forEach(user => {
        const enrollments = JSON.parse(localStorage.getItem("studentCourses_" + user.id)) || [];
        const wishlist = JSON.parse(localStorage.getItem("wishlist_" + user.id)) || [];
        
        totalEnrollments += enrollments.length;
        totalWishlistItems += wishlist.length;
    });

    // 4. Update the UI
    document.getElementById("stat-students").innerText = `${studentCount} Students`;
    document.getElementById("stat-courses").innerText = `${courses.length} Courses`;
    document.getElementById("stat-enrollments").innerText = `${totalEnrollments} Enrollments`;
    document.getElementById("stat-wishlist").innerText = `${totalWishlistItems} Wishlist Items`;
}

function addCategory(e){
    e.preventDefault();
    let newCategory = document.getElementById("newCategory");
    if(!validateCategory(newCategory.value)){
        document.getElementById("categoryNameError").style.display="block";
        return;
    }
    document.getElementById("categoryNameError").style.display="none";

    if(findCategory(newCategory.value)!=-1){
        document.getElementById("categoryExistError").style.display="block";
        return;
    }
    document.getElementById("categoryExistError").style.display="none";
    
    let categories = JSON.parse(localStorage.getItem('categories'))|| [];
    categories.push({
        "Name":newCategory.value,
        "id":Date.now()
    });
    categories = categories.sort((cat1, cat2)=>{return cat1.Name.localeCompare(cat2.Name)});
    localStorage.setItem('categories', JSON.stringify(categories));
    loadCategories();
    newCategory.value="";
}

function validateCategory(category){
    let categoryRegex = new RegExp(/^[a-zA-Z]+(\s[a-zA-Z]*)*$/);
    return categoryRegex.test(category)
}

function loadCategories(){
    let list = document.getElementById("categoryList");
    list.innerHTML=""
    let categories = JSON.parse(localStorage.getItem('categories'))|| [];
    for(let cat of categories){
    list.innerHTML += `
    <li id=${cat.id}>
        <div style="float: left;">
            <h4>${cat.Name}</h4>
        </div>
        <div style="float: right;">
            <input type="submit" value="Delete" class="delete-btn" onclick="deleteCategory(event)">
            <input type="submit" value="Edit" class="edit-btn" onclick="editCategory(event)">
        </div>
        <div class="clear"></div>
    </li>
    `;
}
}

function findCategory(category){
    let categories = JSON.parse(localStorage.getItem('categories'))|| [];
    let left=0, right=categories.length-1, mid;
    while(left<=right){
        mid = Math.floor(left + (right - left) / 2);
        if(categories[mid].Name.toLowerCase()===category.toLowerCase()) return mid;
        else if(categories[mid].Name>category) right =mid-1;
        else left=mid+1;
    }
    return -1;
}

function deleteCategory(e){
    e.preventDefault();
    if(confirm("Are you sure you want to delete category?")){
        let button = e.target;
        let liElement = button.closest('li'); 
        let categoryId = Number(liElement.id);
        let categories = JSON.parse(localStorage.getItem('categories')) || [];
        categories = categories.filter(x => x.id !== categoryId);
        localStorage.setItem('categories', JSON.stringify(categories));
        liElement.remove(); 
    }
}

function editCategory(e) {
    e.preventDefault();
    let button = e.target;
    let liElement = button.closest('li');
    let catNameTag = liElement.querySelector('h4'); 
    button.disabled = true;

    let catEdit = document.createElement('input');
    catEdit.className = "editCategory";
    catEdit.value = catNameTag.innerText;
    catNameTag.replaceWith(catEdit);
    catEdit.focus();
    catEdit.select();

    catEdit.addEventListener('keydown', function(pressEvent) {
        if (pressEvent.key == "Escape") {
            this.replaceWith(catNameTag);
            button.disabled = false;
            return;
        }

        if (pressEvent.key === "Enter") {
            let newValue = this.value.trim();

            if (newValue.toLowerCase() === catNameTag.innerText.toLowerCase()) {
                this.replaceWith(catNameTag);
                button.disabled = false;
                return;
            }

            if (!validateCategory(newValue)) {
                document.getElementById("categoryNameError").style.display="block";
                return;
            }
            document.getElementById("categoryNameError").style.display="none";

            if (findCategory(newValue) !== -1) {
                document.getElementById("categoryExistError").style.display="block";
                return;
            }
            document.getElementById("categoryExistError").style.display="none";

            let categories = JSON.parse(localStorage.getItem('categories')) || [];
            const idToFind = Number(liElement.id);
            const index = categories.findIndex(c => c.id === idToFind);
            
            categories[index].Name = newValue;
            categories.sort((a, b) => a.Name.localeCompare(b.Name));
            
            localStorage.setItem('categories', JSON.stringify(categories));
            loadCategories(); // Re-render everything
            button.disabled = false;
        }
    });
}