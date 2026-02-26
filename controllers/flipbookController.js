const Flipbook = require("../models/Flipbook");
const pdf = require("pdf-poppler");
const path = require("path");
const fs = require("fs");

/* Upload + convert PDF */
exports.uploadBook = async (req, res) => {
    try {
        const { title, description } = req.body;

        const pdfPath = req.file.path;

        const folderName = Date.now().toString();

        const outputDir = path.join(
            __dirname,
            "../uploads/images",
            folderName
        );

        fs.mkdirSync(outputDir, { recursive: true });

        const options = {
            format: "png",
            out_dir: outputDir,
            out_prefix: "page",
            page: null,
        };

        await pdf.convert(pdfPath, options);

        const files = fs.readdirSync(outputDir);

        const pages = files.map(
            (f) => `/uploads/images/${folderName}/${f}`
        );

        const book = await Flipbook.create({
            title,
            description,
            pdf: req.file.filename,
            pages,
        });

        res.json(book);
    } catch (err) {
        console.error("PDF conversion error:", err);
        res.status(500).json(err);
    }
};

/* 🔥 GET ALL BOOKS */
exports.getBooks = async (req, res) => {
    try {
        const books = await Flipbook.find();
        res.json(books);
    } catch (err) {
        res.status(500).json(err);
    }
};

/* 🔥 GET SINGLE BOOK */
exports.getBookById = async (req, res) => {
    try {
        const book = await Flipbook.findById(req.params.id);
        res.json(book);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.deleteBook = async (req, res) => {
    await Flipbook.findByIdAndDelete(req.params.id);
    res.send("Deleted");
};