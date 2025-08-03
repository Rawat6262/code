let express = require('express');
let mongoose = require('mongoose')
let app = express();
let path = require('path')
let Connection = require('./connection/Conection');
const { log } = require('node:console');
const router = require('./controller/controller');

Connection('mongodb://127.0.0.1:27017/againredirecturl').then(() => console.log('database created')).catch((e) => console.log(e));

app.use('/', router)
app.set('view engine', 'ejs');
app.set('views', path.resolve('./view'))
app.listen(8000, () => {
    console.log('server has benn created at port no 8000')
})