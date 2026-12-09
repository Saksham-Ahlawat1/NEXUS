
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

console.log("MongoDB URI loaded:", !!process.env.MONGODB_URI);

const Student = require("./models/student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("./middleware/auth");
const role = require("./middleware/role");
const app = express();
console.log("NEXUS SECURE SERVER VERSION 2");
app.use(express.json());

app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Welcome to NEXUS Backend!");
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "NEXUS Backend is running successfully!"
    });
});

// Register student
app.post("/api/students", async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

const student = new Student({
    name: req.body.name,
    email: req.body.email,
    password: hashedPassword,
    role: req.body.role,
    college: req.body.college
});

        const savedStudent = await student.save();

        res.status(201).json({
            success: true,
            message: "Student registered successfully!",
            student: {
    id: savedStudent._id,
    name: savedStudent.name,
    email: savedStudent.email,
    role: savedStudent.role,
    college: savedStudent.college
}
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
// Student Login
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find student by email
        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: student._id,
                role: student.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Send successful response
        res.json({
            success: true,
            message: "Login successful!",
            token: token,
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role,
                college: student.college
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
// Protected Profile API
app.get("/api/profile", auth, async (req, res) => {
    try {
        const student = await Student.findById(req.user.id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.json({
            success: true,
            message: "Profile accessed successfully!",
            student: student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
// Teacher Dashboard API
app.get("/api/teacher/dashboard", auth, role("teacher"), (req, res) => {

    res.json({
        success: true,
        message: "Welcome to NEXUS Teacher Dashboard!",
        user: {
            id: req.user.id,
            role: req.user.role
        }
    });

});

const PORT = process.env.PORT || 5000;

// Connect MongoDB only once
mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000
})
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`NEXUS Backend running on port ${PORT}`);
    });
})
.catch((error) => {
    console.log("MongoDB connection failed:", error.message);
});
