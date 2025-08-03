let mongoose = require('mongoose');

async function connec(url) {
    return mongoose.connect(url);
}
module.exports = { connec }