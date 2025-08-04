//using db
const { isAlpha, isAlphanumeric } = require("validator");
const isEmail = require("validator/lib/isEmail");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

//export is the ES6 way which is more modern
const createUser = async (req, res) => {
  //try catch always goes into the async function every time
  try {
    const { firstName, lastName, email, username, password } = req.body;
 const errorObj = {};

    if (!isAlpha(firstName)) {
      //Looks for alphabets only for the name validation
      errorObj.firstName = "First Name must be alphabetical";
    }
    if (!isAlpha(lastName)) {
      errorObj.lastName = "Last Name must be alphabetical";
    }
    if (!isAlphanumeric(username)) {
      errorObj.username = "Username must be alphanumerical";
    }
    if (!isEmail(email)) {
      errorObj.email = "Email must be valid.";
    }
    if (Object.keys(errorObj).length > 0) {
      return res.status(400).json({ message: "Data invalid.", errorObj });

        //encryption data for securing passwords
    const hashedPassword = await bcrypt.hash(password, 12); //offsetting encryption(salting => jumble up the rounds to encrypt 12 times)
    //make a document for the DB


    } 
      const newUser = new User({
        //database integrity
        firstName, //no nums or symbols for validation
        lastName, //Validate
        email, //Validate
        username,
        password: hashedPassword, //security, VAlidate at the end
      });
      // newUser.save()
      res.json({ message: "User created.", user: newUser });
    
    } catch (error) {
    res.status(500).json({ message: "Error creating user.", error: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
       const user = await User.findById(req.params.id);

    if (!user) {
       res.status(404).json({
        message: "User not found",
      });
    }
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving user", error: error.message });
  }
};

const updateUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    const updates = req.body;
    const updatedUser = await User.findByIdAndUpdate(userId, updates, {new: true});

    if (!updatedUser) {
       res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User updated", user: updatedUser });
  } catch (error) {
res.status(500).json({ message: 'Error updating user', error: error.message})
  }
};

module.exports = { 
    createUser,
    getUserById, 
    updateUserById };
