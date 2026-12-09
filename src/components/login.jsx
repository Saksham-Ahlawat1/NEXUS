
import { useState } from "react";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";

function Login() {
    const [role, setRole] = useState("Student");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loggedIn, setLoggedIn] = useState(false);

    function handleLogin() {
        if (email === "" || password === "") {
            setMessage("Please enter email and password.");
        } else {
            setMessage("");
            setLoggedIn(true);
        }
    }

    if (loggedIn) {
    if (role === "Student") {
        return (
            <StudentDashboard
                onLogout={() => setLoggedIn(false)}
            />
        );
    } else {
        return (
            <TeacherDashboard
                onLogout={() => setLoggedIn(false)}
            />
        );
    }
}

    return (
        <div>
            <h1>NEXUS</h1>
            <p>Connect. Learn. Grow.</p>

            <h2>Welcome to NEXUS</h2>
            <p>College Digital Ecosystem</p>

            <h3>Select Your Role</h3>

            <button onClick={() => setRole("Student")}>
                Student
            </button>

            <button onClick={() => setRole("Teacher")}>
                Teacher
            </button>

            <h3>{role} Login</h3>

            <input
                type="email"
                placeholder="Enter your college email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br />

            <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br />

            <button onClick={handleLogin}>Login</button>

            <p>{message}</p>
        </div>
    );
}

export default Login;

