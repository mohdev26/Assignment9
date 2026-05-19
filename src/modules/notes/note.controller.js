import Note from "./note.model.js";
export const createNote = async (req, res) => {
  const note = await Note.create({
    ...req.body,
    userId: req.userId,
  });

  res.json({
    message: "Note created",
    note,
  });
};

export const updateNote = async (req, res) => {
  const { noteId } = req.params;

  const note = await Note.findById(noteId);

  if (!note) {
    return res.json({ message: "Note not found" });
  }

  if (note.userId.toString() !== req.userId) {
    return res.json({ message: "You are not the owner" });
  }

  const updatedNote = await Note.findByIdAndUpdate(
    noteId,
    req.body,
    { new: true }
  );

  res.json({
    message: "updated",
    note: updatedNote,
  });
};

export const replaceNote = async (req, res) => {
  const { noteId } = req.params;

  const note = await Note.findById(noteId);

  if (!note) {
    return res.json({ message: "Note not found" });
  }

  if (note.userId.toString() !== req.userId) {
    return res.json({ message: "You are not the owner" });
  }

  const replacedNote = await Note.findOneAndReplace(
    { _id: noteId },
    {
      ...req.body,
      userId: req.userId,
    },
    { new: true }
  );

  res.json(replacedNote);
};

export const updateAllTitles = async (req, res) => {
  const { title } = req.body;

  const result = await Note.updateMany(
    { userId: req.userId },
    { title }
  );

  if (result.matchedCount === 0) {
    return res.json({ message: "No note found" });
  }

  res.json({ message: "All notes updated" });
};

export const deleteNote = async (req, res) => {
  const { noteId } = req.params;

  const note = await Note.findById(noteId);

  if (!note) {
    return res.json({ message: "Note not found" });
  }

  if (note.userId.toString() !== req.userId) {
    return res.json({ message: "You are not the owner" });
  }

  const deletedNote = await Note.findByIdAndDelete(noteId);

  res.json({
    message: "deleted",
    note: deletedNote,
  });
};

export const getPaginatedNotes = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 2;

  const skip = (page - 1) * limit;

  const notes = await Note.find({
    userId: req.userId,
  })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json(notes);
};

export const getNoteById = async (req, res) => {
  const { id } = req.params;

  const note = await Note.findById(id);

  if (!note) {
    return res.json({ message: "Note not found" });
  }

  if (note.userId.toString() !== req.userId) {
    return res.json({ message: "You are not the owner" });
  }

  res.json(note);
};

export const getNoteByContent = async (req, res) => {
  const { content } = req.query;

  const note = await Note.findOne({
    userId: req.userId,
    content,
  });

  if (!note) {
    return res.json({ message: "No note found" });
  }

  res.json(note);
};

export const getNotesWithUser = async (req, res) => {
  const notes = await Note.find({
    userId: req.userId,
  })
    .select("title userId createdAt")
    .populate("userId", "email");

  res.json(notes);
};

export const aggregateNotes = async (req, res) => {
  const { title } = req.query;

  const notes = await Note.aggregate([
    {
      $match: {
        userId: req.userId,
        title,
      },
    },

    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },

    {
      $unwind: "$user",
    },

    {
      $project: {
        title: 1,
        createdAt: 1,
        "user.name": 1,
        "user.email": 1,
      },
    },
  ]);

  res.json(notes);
};
export const deleteAllNotes = async (req, res) => {
  await Note.deleteMany({
    userId: req.userId,
  });

  res.json({ message: "Deleted" });
};