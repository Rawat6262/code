let mongoose = require('mongoose');
let modelschema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});
let user = mongoose.model('user', modelschema);
module.exports = user;