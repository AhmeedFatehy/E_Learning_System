(function() {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        alert("Access Denied. Please log in first.");
        window.location.href = 'login.html';
        return;
    }
})();