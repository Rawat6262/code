let express = require("express");
// let multer = require('multer')
let multer = require("multer");
let path = require("path");
let app = express();
let port = 3000;
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
let storage = multer.diskStorage({
    destination: (req, file, cb) => {
        return cb("null", "./upload");
    },
    filename: (req, file, cb) => {
        return cb("null", `yy`);
    },
});
const upload = multer({ storage });
app.get("/", (req, res) => {
    return res.render("upload");
});
app.post("/upload", upload.single("uploadfile"), (req, res) => {
    console.log(req);
});
app.listen(port, () => console.log("sever created at 3000"));