const Contact = require("../models/Contact");

const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch contacts",
      error: error.message,
    });
  }
};

const createContact = async (req, res) => {
  try {
    const { name, phone, relation, status } = req.body;

    if (!name || !phone || !relation) {
      return res.status(400).json({
        message: "Name, phone and type are required.",
      });
    }

    const contact = await Contact.create({
      name: name.trim(),
      phone: phone.trim(),
      relation: relation.trim(),
      status: status === "Primary" ? "Primary" : "Secondary",
    });

    res.status(201).json({
      message: "Contact created successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create contact",
      error: error.message,
    });
  }
};

const updateContact = async (req, res) => {
  try {
    const { name, phone, relation, status } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = name.trim();
    if (phone !== undefined) updates.phone = phone.trim();
    if (relation !== undefined) updates.relation = relation.trim();
    if (status !== undefined) {
      updates.status = status === "Primary" ? "Primary" : "Secondary";
    }

    const contact = await Contact.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    res.status(200).json({
      message: "Contact updated successfully",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update contact",
      error: error.message,
    });
  }
};

const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    res.status(200).json({
      message: "Contact deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete contact",
      error: error.message,
    });
  }
};

module.exports = {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
};
