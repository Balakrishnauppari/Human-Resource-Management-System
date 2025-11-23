const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('employee_team', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employee_id: { type: DataTypes.INTEGER },
    team_id: { type: DataTypes.INTEGER },
    assigned_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  }, {
    tableName: 'employee_teams',
    timestamps: false
  });
};
