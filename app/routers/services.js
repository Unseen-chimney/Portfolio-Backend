var express = require('express');
var router = express.Router();

var serviceController = require('../controllers/services');

router.get('/', serviceController.list);
router.post('/', serviceController.create);
router.get('/:id', serviceController.servicesByID)
router.put('/:id', serviceController.update);
router.delete('/:id', serviceController.delete);
router.delete('/', serviceController.delete);

module.exports = router;