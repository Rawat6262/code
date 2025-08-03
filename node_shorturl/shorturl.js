let express = require("express");
let path = require("path");
let { connection } = require("./connections/connection");
let app = express();
let router = require("./router/router");
let usermodel = require("./model/model");

connection("mongodb://127.0.0.1:27017/newurl")
    .then(() => console.log("data base created"))
    .catch((err) => console.log(err));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.resolve("./home"));
app.use("/", router);
app.get("/url", async(req, res) => {
    let body = req.body;
    let result = await usermodel.find({});
    return res.json(result)
});
app.listen(8000, () => {
    console.log("server has been created at port Number 8000");
});