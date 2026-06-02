import express from "express";

import {
  createContact,
  getAllContacts,
  deleteContact,
} from "../controllers/contact.controllers.js";

import { validateContact } from "../validation/contact.validation.js";

const router = express.Router();

router.post("/", validateContact, createContact);

router.get("/", getAllContacts);

router.delete("/:id", deleteContact);

export default router;