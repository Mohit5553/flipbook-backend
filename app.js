require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const flipbookRoutes = require("./routes/flipbookRoutes");
const authRoutes = require("./routes/authRoutes");

const User = require("./models/User");
const bcrypt = require("bcrypt");

const app = express();

/* 🔥 Middleware */
app.use(cors());
app.use(express.json());

/* 🔥 Static folders */
app.use("/uploads", express.static("uploads"));
app.use("/uploads/images", express.static("uploads/images"));

/* 🔥 Routes */
app.use("/api/books", flipbookRoutes);
app.use("/api/auth", authRoutes);

/* 🔥 Test route */
app.get("/", (req, res) => {
    res.send("Flipbook API running 🚀");
});

/* 🔥 Auto create admin AFTER DB connects */
async function createAdmin() {
    try {
        const exist = await User.findOne({ email: "admin@gmail.com" });

        if (!exist) {
            const hash = await bcrypt.hash("admin123", 10);

            await User.create({
                name: "Admin",
                email: "admin@gmail.com",
                password: hash,
                role: "admin",
            });

            console.log("✅ Admin created");
        } else {
            console.log("Admin already exists");
        }
    } catch (err) {
        console.error("Admin creation error:", err);
    }
}

/* 🔥 Start server AFTER DB connection */
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    createAdmin();

    app.listen(PORT, () =>
        console.log(`🚀 Server running on ${PORT}`)
    );
});