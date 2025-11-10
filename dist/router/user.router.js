import express from "express";
import User from "../module/user.js";
import jwt from "jsonwebtoken";
const router = express.Router();
const jwt_password = "your_jwt_secret_key";
router.post("/login", async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username: username, password: password });
    if (user) {
        const token = jwt.sign({
            id: user._id
        }, jwt_password);
        res.status(200).json({
            message: "Login successful",
            token: token
        });
    }
    else {
        res.status(400).json({
            message: "Invalid credentials"
        });
    }
});
router.post("/register", async (req, res) => {
    const { username, password, email } = req.body;
    const user = await User.create({
        username: username,
        password: password,
        email: email
    });
    if (user) {
        res.status(200).json({
            message: "User registered successfully",
            user: user
        });
    }
    else {
        res.status(400).json({
            message: "User registration failed"
        });
    }
});
//# sourceMappingURL=user.router.js.map