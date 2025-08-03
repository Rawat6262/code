let express = require("express");
const { handlesingup } = require("../controller/controller");
const userinfo = require("../model/newmodel");
let router = express.Router();

router.get('/', (req, res) => {
    return res.render('home')
})
router.post('/', handlesingup)
router.route('/login').get((req, res) => {
    res.render('login')
}).post(async(req, res) => {
    let { email, password } = req.body;
    let ress = await userinfo.findOne({ email, password })
    if (!ress) res.send('you need a singup')
    else {
        res.render('home')
    }
})
module.exports = router;