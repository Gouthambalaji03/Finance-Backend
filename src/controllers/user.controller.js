const userService = require('../services/user.service');
const ApiResponse = require('../utils/ApiResponse');

const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    ApiResponse.created(res, 'User created successfully.', { user });
  } catch (error) {
    next(error);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    ApiResponse.success(res, 'Users retrieved successfully.', { users });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    ApiResponse.success(res, 'User retrieved successfully.', { user });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    ApiResponse.success(res, 'User updated successfully.', { user });
  } catch (error) {
    next(error);
  }
};

const assignRole = async (req, res, next) => {
  try {
    const user = await userService.assignRole(req.params.id, req.body.role);
    ApiResponse.success(res, 'Role assigned successfully.', { user });
  } catch (error) {
    next(error);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const user = await userService.updateStatus(req.params.id, req.body.status);
    ApiResponse.success(res, 'User status updated successfully.', { user });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    ApiResponse.success(res, 'User deleted successfully.');
  } catch (error) {
    next(error);
  }
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, assignRole, updateStatus, deleteUser };
