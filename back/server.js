const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// **Express app create pannitu athu keela routes, middleware podanum**
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes import (after app create!)
const contactRoutes = require('./routes/contact');
app.use('/api', contactRoutes);

// MongoDB connect (ippo podalam)
mongoose.connect('mongodb://localhost:27017/yourDbName', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected!'))
.catch(err => console.log('MongoDB connect error:', err));

// Test route
app.get("/", (req, res) => { res.send("Backend up & running!"); });

app.listen(5000, () => console.log("Server started on port 5000"));
