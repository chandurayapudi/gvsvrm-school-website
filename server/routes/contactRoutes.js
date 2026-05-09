const express = require("express");

const router = express.Router();

const Contact = require("../models/Contact");

router.post("/", async (req, res) => {

  try {

    const { name, phone, message } = req.body;

    const newContact = new Contact({
      name,
      phone,
      message,
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: "Contact saved successfully",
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

    const contacts = await Contact.find().sort({
      createdAt: -1,
    });

    res.status(200).json(contacts);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

});
router.delete("/:id", async (req, res) => {

  try {

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

});

module.exports = router;