const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const routes = require('./routes/index.js');
const { connectDatabase } = require('./config/db.js');
const statusCodes = require('./helpers/userHelper');

dotenv.config();
const app = express();

// Connect to DB
connectDatabase();

const corsOptions = {
    origin: process.env.FRONTEND_URL,
    credentials: true,
};
app.use(cors(corsOptions));


app.use(express.json());

// Health check routes
app.get("/", (req, res) => res.send("Inventory API is Running"));

app.get("/health", (req, res) => {
    const status = statusCodes.find(item => item.code === 200);
    res.status(status.code).json({ success: true, message: status.message + " Server is running" });
});

// Log method and route
app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
});

// API routes
app.use('/api', routes);

// Handle 404
app.use((req, res) => {
    const status = statusCodes.find(item => item.code === 404);
    res.status(status.code).json({ success: false, message: "URL " + req.originalUrl + " " + status.message });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running at port ${PORT}`);
});
