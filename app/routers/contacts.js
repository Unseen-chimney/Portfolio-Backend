var express = require('express');
var router = express.Router();

var ContactController = require('../controllers/contacts');

router.get('/', ContactController.list);
router.post('/', ContactController.create);
router.get('/:id', ContactController.contactsByID)
router.put('/:id', ContactController.update);
router.delete('/:id', ContactController.delete);
router.delete('/', ContactController.delete);

module.exports = router;