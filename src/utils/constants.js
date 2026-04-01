const ROLES = {
  ADMIN: 'admin',
  ANALYST: 'analyst',
  VIEWER: 'viewer',
};

const RECORD_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

const CATEGORIES = [
  'salary',
  'freelance',
  'investment',
  'rent',
  'utilities',
  'groceries',
  'transport',
  'entertainment',
  'healthcare',
  'education',
  'other',
];

const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

module.exports = { ROLES, RECORD_TYPES, CATEGORIES, USER_STATUS };
