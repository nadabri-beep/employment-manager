const express = require('express');
const auth = require('./models/authModel.js');
const app = express()

app.use(express.json())

const authRoutes= require('./routes/authRoute');


app.use('/auth',authRoutes)

app.listen(3000,()=>console.log('server is running on http://localhost:3000'))
