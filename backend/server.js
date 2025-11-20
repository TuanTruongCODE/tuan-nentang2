const express = require('express');
const connectDB = require('./config/database');
const userRoutes = require('./routes/user.route');
const cors = require('cors');
require('dotenv').config();

const app = express();
connectDB(); // Kết nối MongoDB

app.use(cors());
app.use(express.json()); // Parse JSON

app.use('/api/v1/users', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});
