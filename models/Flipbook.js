const mongoose = require("mongoose");

const flipbookSchema = new mongoose.Schema(
    {
        title: String,
        description: String,
        pdf: String,
        pages: [String], // image URLs
    },
    { timestamps: true }
);

module.exports = mongoose.model("Flipbook", flipbookSchema);