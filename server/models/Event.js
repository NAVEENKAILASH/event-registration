import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    date: { type: Date, required: true },
    location: { type: String, default: "Online" },
    capacity: { type: Number, default: 3 }
  },
  { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;
