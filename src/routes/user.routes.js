const router = require('express').Router();
const userController = require('../controllers/user.controller');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/rbac');
const validate = require('../middlewares/validate');
const { ROLES } = require('../utils/constants');
const {
  createUserSchema,
  updateUserSchema,
  assignRoleSchema,
  updateStatusSchema,
} = require('../validators/user.validator');

// All user routes require authentication and admin role
router.use(authenticate);
router.use(authorize(ROLES.ADMIN));

router.post('/', validate(createUserSchema), userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', validate(updateUserSchema), userController.updateUser);
router.patch('/:id/role', validate(assignRoleSchema), userController.assignRole);
router.patch('/:id/status', validate(updateStatusSchema), userController.updateStatus);
router.delete('/:id', userController.deleteUser);

module.exports = router;
