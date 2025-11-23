require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, Organisation, User } = require('./db');

async function seed() {
  await sequelize.sync({ force: true }); // CAUTION: drops existing tables
  const org = await Organisation.create({ name: 'Test Org' });
  const hash = await bcrypt.hash('password123', 10);
  const user = await User.create({ organisation_id: org.id, email: 'admin@test.com', password_hash: hash, name: 'Admin' });
  console.log('Seed complete. Admin:', user.email, 'password: password123');
  process.exit(0);
}
seed().catch(err => { console.error(err); process.exit(1); });
