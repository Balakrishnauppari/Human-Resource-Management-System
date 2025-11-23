const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Organisation, User, Log } = require('../db');

exports.register = async (req, res, next) => {
  try {
    const { orgName, adminName, email, password } = req.body;
    if (!orgName || !email || !password) return res.status(400).json({ message: 'Missing fields' });

    // create org
    const organisation = await Organisation.create({ name: orgName });

    const pwHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      organisation_id: organisation.id,
      email,
      password_hash: pwHash,
      name: adminName
    });

    // log
    await Log.create({
      organisation_id: organisation.id,
      user_id: user.id,
      action: 'organisation_created',
      meta: { orgName, userId: user.id }
    });

    const token = jwt.sign({ userId: user.id, orgId: organisation.id }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ userId: user.id, orgId: user.organisation_id }, process.env.JWT_SECRET, { expiresIn: '8h' });

    // log login
    await Log.create({
      organisation_id: user.organisation_id,
      user_id: user.id,
      action: 'user_logged_in',
      meta: { email: user.email }
    });

    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    next(err);
  }
};
