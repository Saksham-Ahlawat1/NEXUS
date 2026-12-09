
import "./App.css";
import Login from "./components/Login";
import { useState } from "react";


function App() {

    const [projects, setProjects] = useState([
        {
            name: "NEXUS Digital Ecosystem",
            description: "College-wide digital platform",
            status: "In Progress"
        },
        {
            name: "Student Portal",
            description: "Student information management",
            status: "Planning"
        },
        {
            name: "AI Chatbot",
            description: "College student support chatbot",
            status: "Completed"
        }
    ]);

    const [tasks, setTasks] = useState([
        { name: "Complete JavaScript assignment", completed: false },
        { name: "Prepare project report", completed: false },
        { name: "Attend team meeting", completed: false }
    ]);

    const [newTask, setNewTask] = useState("");
    const [newProject, setNewProject] = useState("");
    const [teams, setTeams] = useState([
    {
        name: "NEXUS Development Team",
        members: ["Saksham", "Rishabh"],
        project: "NEXUS Digital Ecosystem"
    }
]);

const [newTeam, setNewTeam] = useState("");
const [newResourceTitle, setNewResourceTitle] = useState("");
const [newResourceBranch, setNewResourceBranch] = useState("CSE");
const [newResourceYear, setNewResourceYear] = useState("1st Year");
const [newResourceSubject, setNewResourceSubject] = useState("");
const [resources, setResources] = useState([
    {
        title: "Java Programming Notes",
        branch: "CSE",
        year: "2nd Year",
        subject: "Java"
    },
    {
        title: "Data Structures Notes",
        branch: "CSE",
        year: "3rd Year",
        subject: "DSA"
    },
    {
        title: "Mathematics Notes",
        branch: "ECE",
        year: "1st Year",
        subject: "Mathematics"
    }
]);


    function addTask() {
        if (newTask.trim() === "") {
            alert("Please enter a task!");
            return;
        }

        setTasks([
            ...tasks,
            { name: newTask, completed: false }
        ]);

        setNewTask("");
    }
    function addProject() {
    if (newProject.trim() === "") {
        alert("Please enter a project name!");
        return;
    }

    setProjects([
        ...projects,
        {
            name: newProject,
            description: "New college project",
            status: "Planning"
        }
    ]);

    setNewProject("");
}
function addTeam() {
    if (newTeam.trim() === "") {
        alert("Please enter a team name!");
        return;
    }

    setTeams([
        ...teams,
        {
            name: newTeam,
            members: [],
            project: "Not Assigned"
        }
    ]);

    setNewTeam("");
}
function addResource() {
    if (
        newResourceTitle.trim() === "" ||
        newResourceSubject.trim() === ""
    ) {
        alert("Please enter resource title and subject!");
        return;
    }

    setResources([
        ...resources,
        {
            title: newResourceTitle,
            branch: newResourceBranch,
            year: newResourceYear,
            subject: newResourceSubject
        }
    ]);

    setNewResourceTitle("");
    setNewResourceSubject("");
}
const totalProjects = projects.length;

const activeProjects = projects.filter(
    (project) => project.status === "In Progress"
).length;

const totalTasks = tasks.length;
const pendingTasks = tasks.filter(
    (task) => task.completed === false
).length;
const completedTasks = tasks.filter(
    (task) => task.completed === true
).length;
const taskProgress = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

    return ( <Login/>);
}

export default App;
