const { Sequelize } = require('sequelize');

// SQLite DB
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',  // your DB file
  logging: false,
});

// load models
const Organisation = require('./models/organisation')(sequelize);
const User = require('./models/user')(sequelize);
const Employee = require('./models/employee')(sequelize);
const Team = require('./models/team')(sequelize);
const EmployeeTeam = require('./models/employeeTeam')(sequelize);
const Log = require('./models/log')(sequelize);

// associations
Organisation.hasMany(User, { foreignKey: 'organisation_id' });
User.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Employee, { foreignKey: 'organisation_id' });
Employee.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Team, { foreignKey: 'organisation_id' });
Team.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Employee.belongsToMany(Team, { through: EmployeeTeam, foreignKey: 'employee_id', otherKey: 'team_id' });
Team.belongsToMany(Employee, { through: EmployeeTeam, foreignKey: 'team_id', otherKey: 'employee_id' });

module.exports = {
  sequelize,
  Organisation,
  User,
  Employee,
  Team,
  EmployeeTeam,
  Log
};
