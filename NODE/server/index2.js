let fs = require('fs');
let http = require("http");
let url = require('url');

let myser = http.createServer((req, res) => {
    let myurl = url.parse(req.url);
    let log = `${myurl.pathname } new user \n`;
    fs.appendFile('txt2.txt', log, () => {
        switch (myurl.pathname) {
            case "/":
                res.end("welcome to home page")
                break;
            case "/about":
                res.end("welcome to about page")
                break;
            case "/contact":
                res.end("welcome to contact page")
                break;
            default:
                res.end('404 error');
                break;
        }
    })
});
myser.listen(8001, () => {
    console.log("server start");
});