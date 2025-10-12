var express = require('express');
var router = express.Router();

var ProjectsController = require('../controllers/projects');

router.get('/', ProjectsController.list);
router.post('/', ProjectsController.create);
router.get('/:id', ProjectsController.projectsByID);
router.put('/:id', ProjectsController.update);
router.delete('/:id', ProjectsController.delete);
router.delete('/', ProjectsController.delete);

module.exports = router;