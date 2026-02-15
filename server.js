require('dotenv').config();
const express = require('express');
const attendanceRoutes = require('./routes');

const app = express();

app.use(express.json());

app.disable('x-powered-by');

// Use attendance routes
app.use('/attendance', attendanceRoutes);

// Export app for testing; only start server when run directly
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
