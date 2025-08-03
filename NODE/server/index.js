let ser = require('http');
let fs = require('fs');
// let url = require('url')
let url = require('url')

let myser = ser.createServer((req, res) => {
    let log = `${ Date.now().toLocaleString()}   ${req.url} new user\n `;
    let myurl = url.parse(req.url);
    fs.appendFile('./txt.txt', log, () => {
        switch (req.url) {
            case "/":
                res.end('you are at home page', myurl.pathname)
                break;
            case "/about":
                res.end('you are at about page')
                break;
            case '/contact':
                res.end('you are at contact page')
                break;
            default:
                res.end('404 error')
                break;
        }
    })


})

myser.listen(8000, () => console.log('ser start'))