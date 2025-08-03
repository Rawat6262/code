let urlmodel = require("../model/model");
let userinfo = require('../model/newmodel')
let express = require("express");
let shortid = require('shortid')
let app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }))
async function handlegetreq(req, res) {
    let rss = await urlmodel.find({});
    res.send(rss);
}
async function handlepostreq(req, res) {
    let body = req.body;
    await urlmodel.create({
        shorturl: shortid(),
        redirecturl: body.url
    });
    res.send('data insert in your db')
}
async function handleshortid(req, res) {
    let short = req.params.shortid;
    let ress = await urlmodel.findOneAndUpdate({shorturl: short }, {
        $push: {
            histroytime: {
                timestamp: Date.now()
            }
        }
    });
    // console.log('done')
    return res.redirect(ress.redirecturl);
}

async function handlehome(req, res) {
    let ress = await urlmodel.find({});
    console.log(ress)
    return res.render('home', { ar: ress })
}
async function handlesingup(req, res) {
    let { name, email, password } = req.body;
    await userinfo.create({
        name,
        email,
        password
    })
    return res.render('home', { msg: 'singup is done' })
}

module.exports = {
    handlegetreq,
    handlepostreq,
    handleshortid,
    handlehome,
    handlesingup
};