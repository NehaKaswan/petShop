const express = require("express");
const router = express.Router();

const Doglist = require("../Module/Adoption");

// ===============================
// ADD DOG
// ===============================
router.post("/api/addDoglist", async (req, res) => {
  try {
    const newDog = await Doglist.create(req.body);
    res.json({ msg: "Dog added successfully", data: newDog });
  } catch (error) {
    console.error("Add Error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===============================
// GET DOGS WITH CATEGORY NAME
// ===============================
router.get("/api/getDoglist", async (req, res) => {
  try {
    const allDoglist = await Doglist.find()
      .populate("category", "category"); // 👈 THIS IS THE IMPORTANT FIX

    res.json({ allDoglist });
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({ msg: "Server error!" });
  }
});

// ===============================
// DELETE DOG
// ===============================
router.delete("/api/deleteDoglist/:id", async (req, res) => {
  try {
    const deletedDog = await Doglist.findByIdAndDelete(req.params.id);

    if (!deletedDog) {
      return res.status(404).json({ msg: "Dog not found" });
    }

    res.json({ msg: "Dog deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ msg: "Server error!" });
  }
});

module.exports = router;