let express = require("express");
let connection = require("./connection/connection");
let router = require("./router/route");
let app = express();
let path = require("path");
connection("mongodb://127.0.0.1:27017/interview")
    .then(() => {
        console.log("database connection has been istablist");
    })
    .catch((e) => console.log(e));
app.set("view engine", "ejs");
app.set("views", path.resolve("./view"));
app.use(express.urlencoded({ extended: false }))
app.use("/", router);
app.listen(8000, () => {
    console.log("server has been created at port No 8000");
});