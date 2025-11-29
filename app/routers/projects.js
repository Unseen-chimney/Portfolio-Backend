var express = require('express');
var router = express.Router();

var ProjectsController = require('../controllers/projects');
var authController = require('../controllers/auth');

router.get('/',  ProjectsController.list);
router.post('/', authController.logtoken, authController.requireSignin, ProjectsController.create);
router.get('/:id', ProjectsController.projectsByID);
router.put('/:id', authController.logtoken, authController.requireSignin, ProjectsController.hasAuthorization, ProjectsController.update);
router.delete('/:id', authController.logtoken, authController.requireSignin, ProjectsController.hasAuthorization, ProjectsController.delete);
router.delete('/', authController.logtoken, authController.requireSignin, ProjectsController.hasAuthorization, ProjectsController.delete);

module.exports = router;