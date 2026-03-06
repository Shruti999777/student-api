const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

// LOGIN ROUTE
router.post("/login", (req, res) => {

    const { username, password } = req.body;

    // simple login check
    if (username === "admin" && password === "1234") {

        const token = jwt.sign(
            { username: username },
            process.env.JWT_SECRET || "mysecretkey",
            { expiresIn: "1h" }
        );

        return res.json({
            message: "Login successful",
            token: token
        });

    } else {

        return res.status(401).json({
            message: "Invalid credentials"
        });

    }
});

module.exports = router;