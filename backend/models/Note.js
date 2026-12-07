import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "archived", "trash"],
      default: "active",
    },
    archivedAt: Date,
    deletedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Note", noteSchema);