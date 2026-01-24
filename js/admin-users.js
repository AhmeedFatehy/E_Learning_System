function displayUsers() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const searchTerm = document.getElementById("userSearch").value.toLowerCase();
    const roleFilter = document.getElementById("roleFilter").value;
    const tableBody = document.getElementById("userTableBody");

    tableBody.innerHTML = "";

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(searchTerm) || u.email.toLowerCase().includes(searchTerm);
        const matchesRole = roleFilter === "all" || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    filteredUsers.forEach(user => {
        tableBody.innerHTML += `
            <tr>
                <td><strong>${user.name}</strong></td>
                <td>${user.email}</td>
                <td>
                    <span class="role-badge ${user.role}">${user.role}</span>
                </td>
                <td class="actions-cell">
                    <button class="table-delete-btn" onclick="deleteUser(${user.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteUser(id) {
    if(confirm("Permanently remove this user?")) {
        let users = JSON.parse(localStorage.getItem("users")) || [];
        users = users.filter(u => u.id !== id);
        localStorage.setItem("users", JSON.stringify(users));
        displayUsers();
    }
}