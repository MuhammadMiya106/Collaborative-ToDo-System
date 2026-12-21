const router = require('express').Router();

const protect = require('../middleware/auth');
const tasks = require('../controllers/taskController');

router.use(protect);

router.get('/', tasks.getTasks);
router.post('/', tasks.createTask);
router.get('/:id', tasks.getTask);
router.put('/:id', tasks.updateTask);
router.patch('/:id/complete', tasks.completeTask);
router.delete('/:id', tasks.deleteTask);

module.exports = router;