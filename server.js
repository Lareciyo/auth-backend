//DEPENDENCIES IN SERVER.JS
const mongoose = require('mongoose');
const app = require('./app');

 async function connectDb(){
 try {
   await mongoose.connect('mongodb://localhost:27017/auth-backend')
   console.log('MONGO CONNECTED')
    app.listen(3000, ()=>{
        console.log('Server started on port 3000')
    })
 } catch (error) {
    console.log(error)
 }   
}
connectDb()
//await is how you handle a promise then.() is the promise

