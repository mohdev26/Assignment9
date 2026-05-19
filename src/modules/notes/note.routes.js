import { Router } from "express";
import auth from "../../middleware/auth.js";
import {
  createNote,
  updateNote,
  replaceNote,
  updateAllTitles,
  deleteNote,
  getPaginatedNotes,
  getNoteById,
  getNoteByContent,
  getNotesWithUser,
  aggregateNotes,
  deleteAllNotes,
} from "./note.controller.js";

const router = Router();

router.post("/", auth, createNote);


router.patch("/all", auth, updateAllTitles);
router.patch("/:noteId", auth, updateNote);
router.put("/replace/:noteId", auth, replaceNote);


router.get("/paginate-sort", auth, getPaginatedNotes);
router.get("/note-by-content", auth, getNoteByContent);
router.get("/note-with-user", auth, getNotesWithUser);
router.get("/aggregate", auth, aggregateNotes);

router.get("/:id", auth, getNoteById);

router.delete("/:noteId", auth, deleteNote);
router.delete("/", auth, deleteAllNotes);

export default router;