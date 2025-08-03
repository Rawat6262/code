let mongoose = require('mongoose')
let userschema = new mongoose.Schema({
    url: {
        type: String,
        required: true,
        unique: true
    },
    shourturl: {
        type: String,
        required: true,
    }
}, { timestamps: true })

let usermodel = mongoose.model('usermodel', userschema);
module.exports = usermodel;