let express = require('express');
let fs = require('fs')
let app = express();
app.get('/', (req, res) => {
    let log = `${Date.now} new user ${req.url} ${req.path}`;
    fs.appendFile('./txt.txt', log, () => {
        return res.end('welcome to home page')
    })
});

app.get('/about', (req, res) => res.end('welcome to about page'));
app.listen(8002, () => console.log('server start'));