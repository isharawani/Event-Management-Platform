
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    // Organization that owns this event
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true
    },

    // Basic event information
    eventName: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    // Date and time
    eventDate: {
      type: Date,
      required: true
    },

    startTime: {
      type: String,
      required: true
    },

    endTime: {
      type: String,
      required: true
    },

    // Location details
    location: {
      type: String,
      required: true
    },

    eventType: {
      type: String,
      enum: ["Online", "Offline"],
      required: true
    },

    // Organizer details
    organizerName: {
      type: String,
      required: true
    },

    contactEmail: {
      type: String,
      required: true
    },

    // Event banner
    banner: {
      type: String,
      default: ""
    },

    // Publishing status
    status: {
      type: String,
      enum: ["Draft", "Published", "Closed", "Cancelled"],
      default: "Draft"
    },

    // Public event URL identifier
    slug: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  {
    timestamps: true
  }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;
