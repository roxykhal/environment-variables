require('dotenv').config();

const express = require('express');

const app = express();

const port = process.env.SERVER_PORT;

app.get('/', (req, res) => {
    res.send('Server works');
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
    console.log(`Your secret key is ${process.env.SECRET_PASSWORD}`);
});


