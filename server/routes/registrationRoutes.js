import express from "express";
import mongoose from "mongoose";
import Registration from "../models/Registration.js";
import Event from "../models/Event.js";

const router = express.Router();

router.post("/:eventId", async (req, res) => {
  try {
    const { name, email } = req.body;
    const { eventId } = req.params;

    const cleanEmail = email.trim().toLowerCase();

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const objectId = new mongoose.Types.ObjectId(eventId);

    const alreadyRegistered = await Registration.findOne({
      event: objectId,
      email: cleanEmail
    });

    if (alreadyRegistered) {
      return res.status(400).json({
        message: "You have already registered for this event."
      });
    }

    const currentCount = await Registration.countDocuments({ event: objectId });
    if (currentCount >= event.capacity) {
      return res.status(400).json({ message: "Event is full" });
    }

    const registration = await Registration.create({
      event: objectId,
      name,
      email: cleanEmail
    });

    return res.status(201).json({
      message: "Registration successful!",
      registration
    });

  } catch (err) {
    return res.status(400).json({
      message: "Failed to register",
      error: err.message
    });
  }
});

export default router;
