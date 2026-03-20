const express = require('express');
const db = require('./models/index')
const routes = require('./routes/url')
const app = express();

app.use(express.json())

app.use('/url', routes)

const PORT = 8000;
app.listen(PORT, () => console.log(`Server is running at: ${PORT}`)
);