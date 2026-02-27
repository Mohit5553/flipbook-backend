const Flipbook = require("../models/Flipbook");
const { fromPath } = require("pdf2pic");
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

        // create folder
        fs.mkdirSync(outputDir, { recursive: true });

        // pdf2pic options
        const options = {
            density: 100,
            saveFilename: "page",
            savePath: outputDir,
            format: "png",
            width: 800,
            height: 1000,
        };

        const convert = fromPath(pdfPath, options);

        // ⭐ IMPORTANT: convert all pages automatically
        const result = await convert.bulk(-1, true);

        // collect page images
        const pages = result.map((item) => {
            const fileName = path.basename(item.path);
            return `/uploads/images/${folderName}/${fileName}`;
        });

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

/* GET ALL BOOKS */
exports.getBooks = async (req, res) => {
    try {
        const books = await Flipbook.find();
        res.json(books);
    } catch (err) {
        res.status(500).json(err);
    }
};

/* GET SINGLE BOOK */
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