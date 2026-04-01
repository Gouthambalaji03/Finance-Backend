const { User } = require('../models');
const ApiError = require('../utils/ApiError');

const createUser = async (data) => {
  const existing = await User.findOne({ email: data.email });
  if (existing) throw new ApiError(409, 'Email is already registered.');
  return User.create(data);
};

const getAllUsers = async () => {
  return User.find().sort({ createdAt: -1 });
};

const getUserById = async (id) => {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

const updateUser = async (id, updates) => {
  const user = await User.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

const assignRole = async (id, role) => {
  const user = await User.findByIdAndUpdate(id, { role }, { new: true, runValidators: true });
  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

const updateStatus = async (id, status) => {
  const user = await User.findByIdAndUpdate(id, { status }, { new: true, runValidators: true });
  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) throw new ApiError(404, 'User not found.');
  return user;
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, assignRole, updateStatus, deleteUser };
