const mongoose = require('mongoose');
const { mongoUri } = require('./config/env');
const { User, FinancialRecord } = require('./models');

const seed = async () => {
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB for seeding...');

  // Clear existing data
  await User.deleteMany({});
  await FinancialRecord.deleteMany({});
  console.log('Cleared existing data.');

  // Create users
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    status: 'active',
  });

  const analyst = await User.create({
    name: 'Analyst User',
    email: 'analyst@example.com',
    password: 'analyst123',
    role: 'analyst',
    status: 'active',
  });

  const viewer = await User.create({
    name: 'Viewer User',
    email: 'viewer@example.com',
    password: 'viewer123',
    role: 'viewer',
    status: 'active',
  });

  console.log('Created users: admin, analyst, viewer');

  // Create sample financial records
  const records = [
    { amount: 5000, type: 'income', category: 'salary', date: new Date('2026-01-15'), notes: 'January salary', createdBy: admin._id },
    { amount: 5000, type: 'income', category: 'salary', date: new Date('2026-02-15'), notes: 'February salary', createdBy: admin._id },
    { amount: 5000, type: 'income', category: 'salary', date: new Date('2026-03-15'), notes: 'March salary', createdBy: admin._id },
    { amount: 1200, type: 'expense', category: 'rent', date: new Date('2026-01-01'), notes: 'Monthly rent', createdBy: admin._id },
    { amount: 1200, type: 'expense', category: 'rent', date: new Date('2026-02-01'), notes: 'Monthly rent', createdBy: admin._id },
    { amount: 1200, type: 'expense', category: 'rent', date: new Date('2026-03-01'), notes: 'Monthly rent', createdBy: admin._id },
    { amount: 150, type: 'expense', category: 'utilities', date: new Date('2026-01-10'), notes: 'Electricity bill', createdBy: admin._id },
    { amount: 300, type: 'expense', category: 'groceries', date: new Date('2026-01-20'), notes: 'Weekly groceries', createdBy: admin._id },
    { amount: 800, type: 'income', category: 'freelance', date: new Date('2026-02-10'), notes: 'Freelance web project', createdBy: admin._id },
    { amount: 200, type: 'expense', category: 'entertainment', date: new Date('2026-02-14'), notes: 'Movie and dinner', createdBy: admin._id },
    { amount: 2000, type: 'income', category: 'investment', date: new Date('2026-03-01'), notes: 'Stock dividends', createdBy: admin._id },
    { amount: 500, type: 'expense', category: 'healthcare', date: new Date('2026-03-05'), notes: 'Medical checkup', createdBy: admin._id },
    { amount: 100, type: 'expense', category: 'transport', date: new Date('2026-03-10'), notes: 'Monthly metro pass', createdBy: admin._id },
    { amount: 450, type: 'expense', category: 'education', date: new Date('2026-03-12'), notes: 'Online course subscription', createdBy: admin._id },
    { amount: 350, type: 'expense', category: 'other', date: new Date('2026-03-20'), notes: 'Miscellaneous expenses', createdBy: admin._id },
  ];

  await FinancialRecord.insertMany(records);
  console.log(`Created ${records.length} financial records.`);

  console.log('\n--- Seed Complete ---');
  console.log('Login credentials:');
  console.log('  Admin:   admin@example.com / admin123');
  console.log('  Analyst: analyst@example.com / analyst123');
  console.log('  Viewer:  viewer@example.com / viewer123');

  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
