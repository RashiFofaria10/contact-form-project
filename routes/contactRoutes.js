const express = require("express");

const router = express.Router();

const Contact = require("../models/Contact");

router.post("/", async (req, res) => {

  try {

    const newContact = new Contact({

      name: req.body.name,
      email: req.body.email,
      message: req.body.message

    });

    await newContact.save();

    res.status(200).json({
      message: "Form submitted successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error saving form data"
    });

  }

});

module.exports = router;