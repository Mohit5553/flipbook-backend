const express = require("express");
const router = express.Router();
const multer = require("multer");
const flipbook = require("../controllers/flipbookController");
const { verifyToken, isAdmin } = require("../middleware/auth");
/* Debug: check controller */
console.log("Flipbook controller:", flipbook);

/* Upload config */
const storage = multer.diskStorage({
    destination: "uploads/pdf",
    filename: (req, file, cb) => cb(null, Date.now() + ".pdf"),
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF allowed"));
        }
    },
});
/* Routes */
router.post(
    "/upload",
    verifyToken,
    isAdmin,
    upload.single("pdf"),
    flipbook.uploadBook
);
router.get("/", flipbook.getBooks);
router.get("/:id", flipbook.getBookById);
router.delete("/:id", verifyToken, isAdmin, flipbook.deleteBook);
module.exports = router;