const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const teamCtrl = require('../controllers/teamController');

router.use(authMiddleware);
router.get('/', teamCtrl.listTeams);
router.post('/', teamCtrl.createTeam);
router.put('/:id', teamCtrl.updateTeam);
router.delete('/:id', teamCtrl.deleteTeam);

// assignments
router.post('/:teamId/assign', teamCtrl.assignEmployee);
router.post('/:teamId/unassign', teamCtrl.unassignEmployee);

module.exports = router;
