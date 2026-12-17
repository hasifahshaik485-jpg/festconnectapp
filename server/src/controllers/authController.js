const authService = require('../services/authService');
const asyncHandler = require('../utils/asyncHandler');

const register = asyncHandler(async (req, res) => {
  res.status(201).json(await authService.register(req.body));
});

const login = asyncHandler(async (req, res) => {
  res.json(await authService.login(req.body));
});

const currentUser = asyncHandler(async (req, res) => {
  res.json({ user: await authService.getById(req.auth.sub) });
});

module.exports = { register, login, currentUser };
