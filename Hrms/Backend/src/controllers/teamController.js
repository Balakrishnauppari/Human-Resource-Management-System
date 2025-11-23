const { Team, Employee, EmployeeTeam, Log } = require('../db');

exports.listTeams = async (req, res, next) => {
  try {
    const teams = await Team.findAll({ where: { organisation_id: req.user.orgId }});
    res.json(teams);
  } catch (err) { next(err); }
};

exports.createTeam = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const team = await Team.create({ name, description, organisation_id: req.user.orgId });
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'team_created', meta: { team_id: team.id }});
    res.status(201).json(team);
  } catch (err) { next(err); }
};

exports.updateTeam = async (req, res, next) => {
  try {
    const team = await Team.findOne({ where: { id: req.params.id, organisation_id: req.user.orgId }});
    if (!team) return res.status(404).json({ message: 'Not found' });
    await team.update(req.body);
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'team_updated', meta: { team_id: team.id }});
    res.json(team);
  } catch (err) { next(err); }
};

exports.deleteTeam = async (req, res, next) => {
  try {
    const team = await Team.findOne({ where: { id: req.params.id, organisation_id: req.user.orgId }});
    if (!team) return res.status(404).json({ message: 'Not found' });
    await team.destroy();
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'team_deleted', meta: { team_id: team.id }});
    res.json({ message: 'deleted' });
  } catch (err) { next(err); }
};

exports.assignEmployee = async (req, res, next) => {
  try {
    const { employeeId } = req.body;
    const teamId = req.params.teamId;
   
   
    // ensure the employee and team belong to the org
    const team = await Team.findOne({ where: { id: teamId, organisation_id: req.user.orgId }});
    const employee = await Employee.findOne({ where: { id: employeeId, organisation_id: req.user.orgId }});
    if (!team || !employee) return res.status(404).json({ message: 'Not found' });

    await EmployeeTeam.create({ employee_id: employeeId, team_id: teamId });
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'assigned_employee_to_team', meta: { employeeId, teamId }});
    res.json({ message: 'assigned' });
  } catch (err) { next(err); }
};

exports.unassignEmployee = async (req, res, next) => {
  try {
    const { employeeId } = req.body;
    const teamId = req.params.teamId;
    await EmployeeTeam.destroy({ where: { employee_id: employeeId, team_id: teamId }});
    await Log.create({ organisation_id: req.user.orgId, user_id: req.user.userId, action: 'unassigned_employee_from_team', meta: { employeeId, teamId }});
    res.json({ message: 'unassigned' });
  } catch (err) { next(err); }
};
