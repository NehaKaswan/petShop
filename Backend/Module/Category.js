const mongoose = require("mongoose");

const cateSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
  },
});

// ✅ Correct export
module.exports = mongoose.model("Category", cateSchema);

  