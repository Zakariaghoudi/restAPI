const express = require("express");
const userRoute = express.Router();
const User = require("../models/userModel");

// get all users

userRoute.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
    console.log("users founded");
  } catch (error) {
    console.log(error);
  }
});

// push new user
userRoute.post("/", async (req, res) => {
  const addUser = new User({
    name: req.body.name,
    email: req.body.email,
    age: req.body.age,
  });
  try {
    const savedUser = addUser.save();
    console.log(savedUser, "user added ");
  } catch (error) {
    console.log(error);
  }
});
// update user
userRoute.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
  } catch (error) {
    console.log(error);
  }
});

// remove user by id
userRoute.delete("/:id", async (req, res) => {
  try {
    const removedUser = await User.findByIdAndDelete(req.params.id);
  } catch (error) {
    console.log(error);
  }
});

module.exports = userRoute;
