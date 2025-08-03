let express = require('express')
let user = require('../model/model')
let router = express.Router();
router.get('/home', (req, res) => {
    res.send('welcome to home page');
})
router.get('/login', (req, res) => {
    res.render('login')
})
router.get('/signup', (req, res) => {
    res.render('signup')
})
router.post('/signup', async(req, res) => {
    let body = req.body
    await user.create({
        name: body.name,
        password: body.password,
        email: body.password
    })
    res.redirect('/home')
})
module.exports = router;