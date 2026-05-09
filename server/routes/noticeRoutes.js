const express = require("express");

const router = express.Router();

const Notice = require("../models/Notice");

router.post("/", async (req, res) => {

  try {

    const { title, content } = req.body;

    const newNotice = new Notice({
      title,
      content,
    });

    await newNotice.save();

    res.status(201).json({
      success: true,
      message: "Notice added successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

});

router.get("/", async (req, res) => {

  try {

    const notices = await Notice.find().sort({
      createdAt: -1,
    });

    res.status(200).json(notices);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

});

router.delete("/:id", async (req, res) => {

  try {

    await Notice.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Notice deleted",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

});

module.exports = router;