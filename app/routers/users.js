var express = require('express');
var router = express.Router();

var userController = require('../controllers/users');

router.post('/create', userController.create);
router.get('/list', userController.list);


module.exports = router;