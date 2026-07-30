import express from "express";
import {submitForm, getAllForms,getFormById, updateForm, deleteForm} from "../controllers/formController.js";

import validateForm from "../middleware/validateForm.js";

const router = express.Router();

router.post("/", validateForm, submitForm);

router.get("/", getAllForms);

router.get("/:id", getFormById);

router.put("/:id", validateForm, updateForm);

router.delete("/:id", deleteForm);

export default router;