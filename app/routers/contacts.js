var express = require('express');
var router = express.Router();

var ContactController = require('../controllers/contacts');
var authController = require('../controllers/auth');

router.get('/', ContactController.list);
router.post('/', authController.logtoken, authController.requireSignin, ContactController.create);
router.get('/:id', authController.logtoken, authController.requireSignin, ContactController.hasAuthorization, ContactController.contactsByID)
router.put('/:id', authController.logtoken, authController.requireSignin, ContactController.hasAuthorization, ContactController.update);
router.delete('/:id', authController.logtoken, authController.requireSignin, ContactController.hasAuthorization, ContactController.delete);
router.delete('/', authController.logtoken, authController.requireSignin, ContactController.hasAuthorization, ContactController.delete);

module.exports = router;