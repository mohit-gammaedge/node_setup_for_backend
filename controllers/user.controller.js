// controllers/user.controller.js
const userService = require('../services/user.service');
exports.getUsers = async (req, res) => {
  const users = await userService.fetchAllUsers();
  res.status(200).json(users);
};