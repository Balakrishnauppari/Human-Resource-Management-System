const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('organisation', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  }, {
    tableName: 'organisations',
    timestamps: false
  });
};
