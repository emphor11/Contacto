const express = require("express")
const Contact = require("../models/Contact")
const router = express.Router()

router.post("/", async (req, res) => {
    try {
      const contact = await Contact.create(req.body);
      res.status(201).json(contact);
    } catch (err) {
      res.status(400).json({ error: "Invalid data" });
    }
})

router.get("/", async (req, res) => {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
})

router.delete("/:email", async (req, res) => {
    try {
      const { email } = req.params;
  
      const deletedContact = await Contact.findOneAndDelete({ email });
  
      if (!deletedContact) {
        return res.status(404).json({ message: "Contact not found" });
      }
  
      res.json({ message: "Contact deleted successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
  
module.exports = router
  

