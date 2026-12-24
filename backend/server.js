const express = require('express');
const cors = require('cors');
const Contact = require("./contact");
const ContactDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());


ContactDB();

app.use(userRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running at Port ${PORT}`);
});

