const express = require('express');
const connectDB = require('./config/db');

// Connect to database
connectDB();

const app = express();

app.use(express.json());

// Define routes
app.use('/api/vendors', require('./routes/vendorRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/sales', require('./routes/saleRoutes'));
app.use('/api/markets', require('./routes/marketRoutes'));
app.use('/api/stalls', require('./routes/stallRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;