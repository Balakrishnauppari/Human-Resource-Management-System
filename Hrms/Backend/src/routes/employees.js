const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const empCtrl = require('../controllers/employeeController');

router.use(authMiddleware);
router.get('/', empCtrl.listEmployees);
router.get('/:id', empCtrl.getEmployee);
router.post('/', empCtrl.createEmployee);
router.put('/:id', empCtrl.updateEmployee);
router.delete('/:id', empCtrl.deleteEmployee);

module.exports = router;
