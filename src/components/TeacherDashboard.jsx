import { useState } from "react";
function TeacherDashboard({onLogout}) {const [activePage, setActivePage] = useState("Dashboard");
    return (
        <div className="dashboard">

            {/* SIDEBAR */}
            <aside className="sidebar">
                <h2>NEXUS</h2>
                <p>Connect. Learn. Grow.</p>

              <nav>
    <p onClick={() => setActivePage("Dashboard")}>Dashboard</p>
    <p onClick={() => setActivePage("All Projects")}>All Projects</p>
    <p onClick={() => setActivePage("Student Teams")}>Student Teams</p>
    <p onClick={() => setActivePage("Manage Students")}>Manage Students</p>
    <p onClick={() => setActivePage("Study Resources")}>Study Resources</p>
    <p onClick={() => setActivePage("Student Queries")}>Student Queries</p>
</nav>
            </aside>

            {/* MAIN CONTENT */}
            <main className="main-content">

                <header className="topbar">
                    <h2>Teacher Dashboard</h2>
                    <p>Welcome back, Teacher!</p>
                    <button onClick={onLogout}>
    Logout
</button>
                </header>

                {/* SUMMARY CARDS */}
               
{activePage === "Dashboard" && (
    <>
        <section className="dashboard-cards">
            <div className="card">
                <h3>Total Students</h3>
                <h2>120</h2>
                <p>Registered students</p>
            </div>

            <div className="card">
                <h3>Active Projects</h3>
                <h2>18</h2>
                <p>Projects in progress</p>
            </div>

            <div className="card">
                <h3>Student Teams</h3>
                <h2>12</h2>
                <p>Teams working on projects</p>
            </div>
        </section>

        <section className="content-section">
            <h2>Project Monitoring</h2>
            <div className="card">
                <h3>NEXUS Digital Ecosystem</h3>
                <p>Status: In Progress</p>
            </div>
        </section>
    </>
)}

{activePage === "All Projects" && (
    <section className="card">
        <h2>All Projects</h2>
        <p>NEXUS Digital Ecosystem</p>
        <p>Student Portal</p>
        <p>AI Chatbot</p>
    </section>
)}

{activePage === "Student Teams" && (
    <section className="card">
        <h2>Student Teams</h2>
        <p>NEXUS Development Team</p>
        <p>Monitor team progress and collaboration.</p>
    </section>
)}

{activePage === "Manage Students" && (
    <section className="card">
        <h2>Manage Students</h2>
        <p>View student information and project assignments.</p>
    </section>
)}

{activePage === "Study Resources" && (
    <section className="card">
        <h2>Study Resources</h2>
        <p>Manage Java Programming Notes</p>
        <p>Manage Data Structures Notes</p>
        <button>Upload Study Materials</button>
    </section>
)}

{activePage === "Student Queries" && (
    <section className="card">
        <h2>Student Queries</h2>
        <p>Review questions and provide student guidance.</p>
        <button>View Queries</button>
    </section>
)}

            </main>
        </div>
    );
}

export default TeacherDashboard;
