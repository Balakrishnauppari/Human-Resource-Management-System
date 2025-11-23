const { Employee, Log, EmployeeTeam, Team } = require('../db');

exports.listEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.findAll({ where: { organisation_id: req.user.orgId }});
    res.json(employees);
  } catch (err) { next(err); }
};

exports.getEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findOne({ where: { id: req.params.id, organisation_id: req.user.orgId }, include: Team });
    if (!emp) return res.status(404).json({ message: 'Not found' });
    res.json(emp);
  } catch (err) { next(err); }
};

exports.createEmployee = async (req, res, next) => {
  try {
    const { first_name, last_name, email, phone } = req.body;
    const emp = await Employee.create({ first_name, last_name, email, phone, organisation_id: req.user.orgId });
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'employee_created', meta: { employee_id: emp.id }});
    res.status(201).json(emp);
  } catch (err) { next(err); }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findOne({ where: { id: req.params.id, organisation_id: req.user.orgId }});
    if (!emp) return res.status(404).json({ message: 'Not found' });
    await emp.update(req.body);
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'employee_updated', meta: { employee_id: emp.id }});
    res.json(emp);
  } catch (err) { next(err); }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findOne({ where: { id: req.params.id, organisation_id: req.user.orgId }});
    if (!emp) return res.status(404).json({ message: 'Not found' });
    await emp.destroy();
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'employee_deleted', meta: { employee_id: emp.id }});
    res.json({ message: 'deleted' });
  } catch (err) { next(err); }
};
