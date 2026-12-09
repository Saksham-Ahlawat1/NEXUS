
import { useState } from "react";
function StudentDashboard({ onLogout }) {
    const [activePage, setActivePage] = useState("Dashboard");
    return (
        <div className="dashboard">

            {/* SIDEBAR */}
            <aside className="sidebar">
                <h2>NEXUS</h2>
                <p>Connect. Learn. Grow.</p>

               <nav>
    <p onClick={() => setActivePage("Dashboard")}>Dashboard</p>
    <p onClick={() => setActivePage("My Projects")}>My Projects</p>
    <p onClick={() => setActivePage("My Tasks")}>My Tasks</p>
    <p onClick={() => setActivePage("Study Resources")}>Study Resources</p>
    <p onClick={() => setActivePage("My Team")}>My Team</p>
    <p onClick={() => setActivePage("Student Support")}>Student Support</p>
</nav>
            </aside>

            {/* MAIN CONTENT */}
            <main className="main-content">

                
<header className="topbar">
    <h2>Student Dashboard</h2>
    <p>Welcome back, Student!</p>

    <button onClick={onLogout}>
        Logout
    </button>
</header>
               
{activePage === "Dashboard" && (
    <>
        <section className="dashboard-cards">
            <div className="card">
                <h3>My Projects</h3>
                <h2>3</h2>
                <p>Projects assigned to you</p>
            </div>

            <div className="card">
                <h3>My Tasks</h3>
                <h2>5</h2>
                <p>Tasks to complete</p>
            </div>

            <div className="card">
                <h3>Study Resources</h3>
                <h2>12</h2>
                <p>Available resources</p>
            </div>
        </section>

        <section className="content-section">
            <h2>Recent Project</h2>
            <div className="card">
                <h3>NEXUS Digital Ecosystem</h3>
                <p>College-wide digital platform</p>
                <p>Status: In Progress</p>
            </div>
        </section>
    </>
)}

{activePage === "My Projects" && (
    <section className="card">
        <h2>My Projects</h2>
        <h3>NEXUS Digital Ecosystem</h3>
        <p>Status: In Progress</p>
    </section>
)}

{activePage === "My Tasks" && (
    <section className="card">
        <h2>My Tasks</h2>
        <p>Complete JavaScript assignment</p>
        <p>Prepare project report</p>
        <p>Attend team meeting</p>
    </section>
)}

{activePage === "Study Resources" && (
    <section className="card">
        <h2>Study Resources</h2>
        <p>Java Programming Notes</p>
        <p>Data Structures Notes</p>
        <p>Mathematics Notes</p>
    </section>
)}

{activePage === "My Team" && (
    <section className="card">
        <h2>My Team</h2>
        <p>NEXUS Development Team</p>
        <p>Team collaboration and project progress</p>
    </section>
)}

{activePage === "Student Support" && (
    <section className="card">
        <h2>Student Support</h2>
        <p>Need help? Contact your teacher or project mentor.</p>
        <button>Get Help</button>
    </section>
)}
 

            </main>
        </div>
    );
}

export default StudentDashboard;
