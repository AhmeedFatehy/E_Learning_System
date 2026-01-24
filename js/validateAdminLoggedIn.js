(function() {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

    if (!loggedInUser) {
        alert("Access Denied. Please log in first.");
        window.location.href = 'login.html';
        return;
    }

    if (loggedInUser.role !== 'admin') {
        alert("Access Denied. Admins only.");
        window.location.href = 'student_dashboard.html'; // Redirect students to the landing page
    }
})();