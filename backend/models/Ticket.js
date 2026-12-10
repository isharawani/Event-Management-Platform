
import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },

    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true
    },

    ticketName: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    price: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    sold: {
      type: Number,
      default: 0,
      min: 0
    },

    registrationStart: {
      type: Date,
      required: true
    },

    registrationEnd: {
      type: Date,
      required: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

// Calculate remaining seats
ticketSchema.virtual("availableSeats").get(function () {
  return this.quantity - this.sold;
});

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;
