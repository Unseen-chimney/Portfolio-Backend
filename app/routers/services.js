var express = require('express');
var router = express.Router();

var serviceController = require('../controllers/services');
var authController = require('../controllers/auth')

router.get('/', serviceController.list);
router.post('/', authController.logtoken, authController.requireSignin, serviceController.create);
router.get('/:id', serviceController.servicesByID)
router.put('/:id', authController.logtoken, authController.requireSignin, serviceController.hasAuthorization, serviceController.update);
router.delete('/:id', authController.logtoken, authController.requireSignin, serviceController.hasAuthorization, serviceController.delete);
router.delete('/', authController.logtoken, authController.requireSignin, serviceController.hasAuthorization, serviceController.delete);

module.exports = router;