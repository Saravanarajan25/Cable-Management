require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDatabase } = require('./database');

const authRoutes = require('./routes/auth');
const homesRoutes = require('./routes/homes');
const paymentsRoutes = require('./routes/payments');
const dashboardRoutes = require('./routes/dashboard');
const exportRoutes = require('./routes/export');
const { startBillingService } = require('./services/billingService');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Basic health routes
app.get('/', (req, res) => {
    res.json({ status: 'OK', message: 'CablePay Backend Server is running' });
});

app.get('/api', (req, res) => {
    res.json({
        status: 'OK',
        message: 'CablePay API is available',
        endpoints: [
            '/api/auth',
            '/api/homes',
            '/api/payments',
            '/api/dashboard',
            '/api/export'
        ]
    });
});

// Routes
app.use('/api', authRoutes); // This enables /api/login
app.use('/api/homes', homesRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/export', exportRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'CablePay Backend is healthy' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Initialize database and start server
initDatabase()
    .then(() => {
        startBillingService();
        app.listen(PORT, () => {
            console.log(`\n🚀 CablePay Backend Server running on http://localhost:${PORT}`);
            console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
            console.log(`\n✅ Ready to accept requests\n`);
        });
    })
    .catch((err) => {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    });
