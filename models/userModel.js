const mongoose = require("mongoose");
const User = mongoose.Schema;

const userSchema = new User({
  name: { type: String, required: true },
  email: {
    type: String,
    required: true, 
    unique: true, //email should be unique
  },
  age: { type: Number, required: true },
});

// create and export the user model
module.exports = mongoose.model("User", userSchema);
