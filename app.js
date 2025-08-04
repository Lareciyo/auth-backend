
const express = require('express')
const logger = require('morgan')
const userRouter = require('./routers/userRouter')
// const productRoute = require('./routes/server.js')

const app = express();//building the backend of an app

//middleware
app.use(express.json());
app.use(logger('dev'));//development only unnecessary to log every call
app.use('/api/users', userRouter)






module.exports = app;//exporting this build, app does not work without a database