const mongoose = require("mongoose");

const doglistSchema = new mongoose.Schema({
  imgpath: {
    type: String,
    required: true,
  },
  name:{
    type: String,
    required: true,
  },
  category:{ 
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",   
    required: true,
  },
  age:{
    type: String,
    required: true,
  },
  gender:{
    type: String,
    required: true,
  }
});

module.exports = mongoose.model("Doglist", doglistSchema);