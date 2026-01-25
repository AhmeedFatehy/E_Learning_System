E-Learning Management System (LMS)
A fully functional, client-side E-Learning platform featuring distinct Admin and Student portals. This project manages courses, tracks student progress, and handles enrollments using browser storage.

Key Features:

Admin Portal
Dashboard & Analytics: Overview of total students, courses, enrollments, and wishlist items.

Course Management: Full CRUD (Create, Read, Update, Delete) for courses with a multi-media content builder (Videos/PDFs).

Category System: Organize courses into dynamic categories.

User Management: Monitor and manage user accounts with self-deletion protection.

Progress Tracking: View real-time learning progress for any specific student.

Student Portal
Course Discovery: Search and filter courses by category and price (Free/Paid).

Enrollment System: Secure payment simulation and enrollment logic.

Learning Interface: Integrated video player and PDF viewer with a sidebar playlist.

Progress Persistence: "Mark as Completed" feature that saves progress across sessions.

Profile Management: Update personal info, change passwords, and upload profile pictures.

🛠️ Tech Stack
Frontend: HTML5, CSS3, JavaScript (ES6+)

Database: Browser localStorage (No SQL/NoSQL installation required)

Media Handling: YouTube Embed API & Google Docs PDF Viewer


⚙️ How to Run
Clone the Repo:

Bash
git clone https://github.com/yourusername/elearning-system.git
Open in Browser: Simply open login.html in any modern web browser (Chrome, Firefox, or Edge).

Test Accounts:

Admin: Create an account with the "Admin" role in the registration form.

Student: Create an account with the "Student" role.

⚠️ Important Notes
Persistence: All data is saved in your browser's local storage. Clearing your browser cache will reset the system data.

Cross-Origin: Some PDF resources may be blocked by external sites (X-Frame-Options); the system uses Google Viewer as a fallback.
