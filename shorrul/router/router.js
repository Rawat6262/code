let express = require('express')
let router = express.Router();
let { handlegetreq, handlepostreq, handleshortid, handlehome, handlesingup } = require('../controller/controller')

// router.get('/', )
router.route('/url').get(handlegetreq).post(handlepostreq);
router.get('/url/:shortid', handleshortid)
router.get('/home', handlehome)
    // router.post('/', handlesingup)

module.exports = router;