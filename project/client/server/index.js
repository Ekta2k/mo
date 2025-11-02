const express = require('express');
const { connectDB } = require('./dbconfig');
const dotEnv = require('dotenv');
dotEnv.config();
const app = express();


connectDB();  // calling database connection function
app.get('/', (req, res) => {   // creating  server
  

    res.send('Hello from your server!');
},)

app.listen(8007, () => {
    console.log('Server statrted on port 8007'); // creating a server port
},)