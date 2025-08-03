let express = require("express");
let { connection } = require("./connection/connection");
let router = require('./router/router')
let staticrouter = require('./router/staticroute')
let path = require('path');
let app = express();
// let ejs = require('ejs')
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
connection("mongodb://127.0.0.1:27017/short")
    .then(() => {
        console.log("data base created");
    })
    .catch((err) => {
        console.log(err);
    });
app.use('/', router);
app.use('/singup', staticrouter)
app.use('/', staticrouter)
app.set('view engine', 'ejs');
app.set('views', path.resolve('./view'))
app.listen(3000, () => console.log('your server start at 3000'));