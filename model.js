const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    
  },
  password: {
    type: String,
    required: true,
  },

  
});
const todoSchema =new mongoose.Schema({
  title:{
    type: String,
    required: true,
  },
  description:{
    type: String,
    required: true,
  }
  
  
});
const User = mongoose.model("User", userSchema);
const Todo = mongoose.model("Todo", todoSchema);
 module.exports={User,Todo};
