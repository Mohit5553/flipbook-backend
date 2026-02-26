const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/* Register */
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json("All fields required");
        }

        /* 🔥 Check existing */
        const exist = await User.findOne({ email });

        if (exist) {
            return res.status(400).json("Email already exists");
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hash,
        });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || "secret",
            { expiresIn: "7d" }
        );

        res.json({
            token,
            role: user.role,
            user,
        });

    } catch (err) {
        res.status(500).json(err.message);
    }
};

/* Login */
exports.login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).send("User not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).send("Wrong password");

    const token = jwt.sign(
        { id: user._id, role: user.role },
        "secret",
        { expiresIn: "7d" }
    );
    console.log("Login API hit");
    res.json({ token, role: user.role });
};