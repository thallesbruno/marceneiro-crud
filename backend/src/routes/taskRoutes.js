const express = require('express');
const controller = require('../controllers/taskController');

const router = express.Router();

router.get('/', controller.listTasks);
router.get('/:id', controller.getTaskById);
router.post('/', controller.createTask);
router.put('/:id', controller.updateTask);
router.patch('/:id/status', controller.updateTaskStatus);
router.delete('/:id', controller.deleteTask);

module.exports = router;
