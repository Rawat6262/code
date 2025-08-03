let mongoose = require("mongoose");
let newschema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    }
}, { timestamps: true });
let userinfo = mongoose.model('userinfo', newschema);
module.exports = userinfo;