
function addCategory(e){
    e.preventDefault();
    let newCategory = document.getElementById("newCategory");
    if(!validateCategory(newCategory.value)){
        document.getElementById("categoryNameError").hidden=false;
        return;
    }
    document.getElementById("categoryNameError").hidden=true;

    if(findCategory(newCategory.value)!=-1){
        document.getElementById("categoryExistError").hidden=false;
        return;
    }
    document.getElementById("categoryExistError").hidden=true;
    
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
        list.innerHTML+=
        `
        <li id="${cat.id}">
            <h4 style="display: inline;">${cat.Name}</h4>
            <input type="submit" value="Edit" onclick="editCategory(event)">
            <input type="submit" value="Delete" onclick="deleteCategory(event)">
        </li>
        `
    }
}

function findCategory(category){
    let categories = JSON.parse(localStorage.getItem('categories'))|| [];
    let left=0, right=categories.length-1, mid;
    while(left<=right){
        mid = Math.floor(left + (right - left) / 2);
        if(categories[mid].Name===category) return mid;
        else if(categories[mid].Name>category) right =mid-1;
        else left=mid+1;
    }
    return -1;
}

function deleteCategory(e){
    e.preventDefault();
    if(confirm("Are you sure you want to delete category?")){
        let button = e.target;
        let categories = JSON.parse(localStorage.getItem('categories'))|| [];
        categories = categories.filter(x => (x["id"] != button.parentElement.getAttribute('id')));
        localStorage.setItem('categories', JSON.stringify(categories));
        button.parentElement.remove();
    }
}

function editCategory(e){
    e.preventDefault();
    let catNameTag = e.target.previousElementSibling;
    e.target.disabled=true;
    let catEdit = document.createElement('input');
    catEdit.className="editCategory";
    catEdit.value = catNameTag.innerText;
    catNameTag.replaceWith(catEdit);
    catEdit.focus();
    catEdit.select();
    catEdit.addEventListener('keydown', function(pressEvent){
        if(pressEvent.key=="Escape"){
            this.replaceWith(catNameTag);
                e.target.disabled=false;

            return;
        }
        if(pressEvent.key === "Enter"){
            if(this.value == catNameTag.innerHTML){
                this.replaceWith(catNameTag);
                e.target.disabled=false;

                return;
            }
            if(!validateCategory(this.value)){
                document.getElementById("categoryNameError").hidden=false;
                return;
            }
            document.getElementById("categoryNameError").hidden=true;

            if(findCategory(this.value)!=-1){
                document.getElementById("categoryExistError").hidden=false;
                return;
            }
            document.getElementById("categoryExistError").hidden=true;

            let categories = JSON.parse(localStorage.getItem('categories'))|| [];
            const idToFind = Number(e.target.parentElement.id);
            const index = categories.findIndex(c => c.id === idToFind); 
            categories[index].Name = this.value;
            categories = categories.sort((cat1, cat2)=>{return cat1.Name.localeCompare(cat2.Name)});
            localStorage.setItem('categories', JSON.stringify(categories));
            loadCategories();
            e.target.disabled=false;
        }
    });
}