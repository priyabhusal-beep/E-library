const express = require('express');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(express.json());

const PORT = 5000;

app.get('/', (req, res) => {
    res.send("Nova_Shop Backend is running!");
});

app.listen(PORT, () => {
    System.out.println(`Server is running on http://localhost:${PORT}`);
});