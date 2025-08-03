const math = require("./math.js");
const fs = require("fs");
console.log(math.add(4, 5));
// fn.writefilesync('./hello.text', 'hey there')
fs.writeFileSync('./test.txt', 'hey there')
let read = fs.readFileSync('./test.txt', 'utf-8');
console.log(read)