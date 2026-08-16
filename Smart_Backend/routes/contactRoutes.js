const express = require("express");
const auth = require("../middlewares/auth");
const { requireAdmin } = require("../middlewares/roles");
const {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");

const router = express.Router();

router.get("/", auth, getContacts);
router.post("/", auth, requireAdmin, createContact);
router.put("/:id", auth, requireAdmin, updateContact);
router.delete("/:id", auth, requireAdmin, deleteContact);

module.exports = router;
