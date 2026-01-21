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

function saveNewCourse(e){
    e.preventDefault();
    let courseForm = document.forms[0];
    let courseTitle = courseForm["courseTitle"].value
    if(!validateCourseTitle(courseTitle)){
        return;
    }
    if(findCourseByTitle(courseTitle)!=-1){
        return;
    }
    let categoryId = courseForm["courseCategorySelect"].value
    if(categoryId === ""){
        return;
    }
    let instructorName = courseForm["courseInstructor"].value
    if(!validatePersonName(instructorName)){
        return;
    }
    let description = courseForm["courseDescription"].value
    let price = parseFloat(courseForm["coursePrice"].value)
    if(price<0){
        return;
    }
    let duration = courseForm["courseDuration"].value
    if(duration<0 || duration>200){
        return;
    }
    let imgURL = courseForm["courseImage"].value
    let newCourse = {
        "id":Date.now(),
        "title":courseTitle,
        "categoryId":categoryId,
        "description":description,
        "price":price,
        "duration":duration,
        "imgURL":imgURL,
        "contents":["vid1", "vid2", "pdf3", "pdf4","vid5"]
    }
    let courses = JSON.parse(localStorage.getItem('courses'))|| [];
    courses = courses.sort((c1, c2)=>{return c1.title.localeCompare(c2.title)});
    courses.push(newCourse);
    localStorage.setItem('courses', JSON.stringify(courses));
    alert("Course " + newCourse.title + " added successfully..")
    window.location.href="admin.html"
}