import mongoose, { Mongoose } from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true,
      unique: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    projects: {
      type: [String],
      default: [],
    },
    interests: {
      type: [String],
      default: [],
    },
    careerGoals: {
      type: String,
      default: "",
    },
    additionalInfo: {
      type: Object,
      default: {},
    },

    recentChanges: [
      {
        note: String,
        summary: String,
        updatedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.model("Student", studentSchema);
