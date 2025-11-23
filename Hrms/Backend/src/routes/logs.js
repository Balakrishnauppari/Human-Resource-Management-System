const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const logCtrl = require('../controllers/logController');

router.use(authMiddleware);
router.get('/', logCtrl.getLogs);

module.exports = router;
