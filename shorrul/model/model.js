let mongoose = require("mongoose");
let express = require("express");
let app = express();
app.use(express.json());
let urlschema = new mongoose.Schema({
    shorturl: {
        type: String,
        require: true,
        unique: true,
    },
    redirecturl: {
        type: String,
        require: true,
        unique: true,
    },
    histroytime: [{ timestamp: { type: Number } }],
}, { timestamps: true });
let urlmodel = mongoose.model("urlmodel", urlschema);
module.exports = urlmodel;