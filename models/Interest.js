import mongoose from "mongoose";

const interestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    projectId: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Interest || mongoose.model("Interest", interestSchema);
