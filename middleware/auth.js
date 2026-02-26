const jwt = require("jsonwebtoken");
console.log("Auth routes loaded");
exports.verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).send("No token");

    const decoded = jwt.verify(token, "secret");
    req.user = decoded;
    next();
};

exports.isAdmin = (req, res, next) => {
    if (req.user.role !== "admin")
        return res.status(403).send("Admin only");
    next();
};