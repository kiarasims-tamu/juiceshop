const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("main"));

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    // Server-side validation
    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required."
        });
    }

    if (!email.includes("@")) {
        return res.status(400).json({
            message: "Invalid email format."
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: "Password must be at least 8 characters."
        });
    }

    res.json({
        message: "Login validation successful."
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});