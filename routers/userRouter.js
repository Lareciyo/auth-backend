//url end-point determines how to handle those requests
const express = require('express') 
const { createUser } = require('../controllers/userControllers')
const { getUserById } = require('../controllers/userControllers')
const { updateUserById } = require('../controllers/userControllers')
const router = express.Router()


//CREATE => POST request
router.post('/create-user', createUser) 
//get user by id /:id
router.get('/:id', getUserById);

//update user by id /id
router.put('/:id', updateUserById)
module.exports = router
//404 = incorrect path => check endpoint in the router, as well as prefix that get to router you forgot the '/' before the routes request type (get, post, put, delete) you aren't '.use'ing your router