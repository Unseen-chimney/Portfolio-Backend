var express = require('express');
var router = express.Router();

var userController = require('../controllers/users');

router.get('/', userController.list);
router.post('/', userController.create);
router.get('/:id', userController.userByID)
router.put('/:id', userController.update);
router.delete('/:id', userController.delete);
router.delete('/', userController.delete);

module.exports = router;