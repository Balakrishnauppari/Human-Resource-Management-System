const { Log } = require('../db');

exports.getLogs = async (req, res, next) => {
  try {
    const where = { organisation_id: req.user.orgId };
    // optional filters
    const { userId, action, from, to } = req.query;
    if (userId) where.user_id = userId;
    if (action) where.action = action;
    if (from || to) {
      where.timestamp = {};
      if (from) where.timestamp['$gte'] = new Date(from);
      if (to) where.timestamp['$lte'] = new Date(to);
    }
    const logs = await Log.findAll({ where, order: [['timestamp', 'DESC']], limit: 100 });
    res.json(logs);
  } catch (err) { next(err); }
};
