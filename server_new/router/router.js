let express = require("express");
let model = require("../model/model");
let router = express.Router();
let app = express();
app.use(express.urlencoded({ extended: false }));
router
    .route("/")
    .get((req, res) =>
        res.send("welcome on server && for registor go on /user/create")
    );
router
    .route("/users")
    .get(async(req, res) => {
        let ress = await model.find({});
        res.json(ress);
    })
    .post(async(req, res) => {
        let body = req.body;
        if (!body || !body.firstname || !body.lastname || !body.email) {
            return res.send("All field are requried");
        }
        await model.create({
            firstname: body.firstname,
            lastname: body.lastname,
            email: body.email,
        });
        console.log("data insert in data base");
        res.send("done");
    });
router.get("/user/:id", async(req, res) => {
    let find = await model.findById(req.params.id);
    return res.json(find);
});
router.delete("/user/:id", async(req, res) => {
    await model.findByIdAndDelete(req.params.id);
    return res.send(`${req.params.id} user has been deleted`);
});
module.exports = router;