let express = require('express')
let usermodel = require('../model/model')
let shortid = require('shortid')
let router = express.Router();
router.route('/').get(async(req, res) => {
        return res.render('home')
    })
    .post(async(req, res) => {
        let body = req.body;
        await usermodel.create({
            url: body.url,
            shourturl: shortid()
        })
    })
module.exports = router;