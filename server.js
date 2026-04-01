const app = require('./src/app');
const connectDB = require('./src/config/db');
const { port } = require('./src/config/env');

const start = async () => {
  try {
    await connectDB();
    app.listen(port, '0.0.0.0', () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

start();
