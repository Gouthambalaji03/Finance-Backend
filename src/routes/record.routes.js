const router = require('express').Router();
const recordController = require('../controllers/record.controller');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/rbac');
const validate = require('../middlewares/validate');
const { ROLES } = require('../utils/constants');
const { createRecordSchema, updateRecordSchema } = require('../validators/record.validator');

router.use(authenticate);

// Viewers, analysts, and admins can read
router.get('/', authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER), recordController.getRecords);
router.get('/:id', authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER), recordController.getRecordById);

// Only admins can create, update, delete
router.post('/', authorize(ROLES.ADMIN), validate(createRecordSchema), recordController.createRecord);
router.put('/:id', authorize(ROLES.ADMIN), validate(updateRecordSchema), recordController.updateRecord);
router.delete('/:id', authorize(ROLES.ADMIN), recordController.deleteRecord);

module.exports = router;
