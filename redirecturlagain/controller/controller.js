let express = require('express');

let router = express.Router();

router.get('/', (req, res) => {
    res.end('welcome in port 8000')
})
router.get('/login', (req, res) => {
    res.render('../view/login.ejs');
})

module.exports = router;