let mongoose = require('mongoose');
let userschema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
    },
    lastname: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
}, { timestamps: true });
let model = mongoose.model("model", userschema);
module.exports = model;