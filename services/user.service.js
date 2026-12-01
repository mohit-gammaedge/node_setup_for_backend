// services/user.service.js
const User = require('../models/user.model');
exports.fetchAllUsers = () => User.find();