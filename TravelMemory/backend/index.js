const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT;
const conn = require('./conn');

app.use(express.json());
app.use(cors());

const tripRoutes = require('./routes/trip.routes');
app.use('/trip', tripRoutes);

// ✅ Add this default route
app.get('/', (req, res) => {
    res.send('🚀 Travel Memory Backend is running successfully!');
});

app.get('/hello', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});

