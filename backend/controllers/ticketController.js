
import Ticket from "../models/Ticket.js";
import Event from "../models/Event.js";

// @desc Create a ticket category
// @route POST /api/tickets/:eventId
export const createTicket = async (req, res) => {
  try {
    const {
      ticketName,
      description,
      price,
      quantity,
      registrationStart,
      registrationEnd
    } = req.body;

    // Check required fields
    if (
      !ticketName ||
      price === undefined ||
      quantity === undefined ||
      !registrationStart ||
      !registrationEnd
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required ticket details."
      });
    }

    // Validate price and quantity
    if (
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Price must be 0 or more and quantity must be at least 1."
      });
    }

    const startDate = new Date(registrationStart);
    const endDate = new Date(registrationEnd);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate <= startDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid registration dates."
      });
    }

    // Check event ownership
    const event = await Event.findOne({
      _id: req.params.eventId,
      organization: req.organization._id
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found."
      });
    }

    // Create ticket
    const ticket = await Ticket.create({
      event: event._id,
      organization: req.organization._id,
      ticketName,
      description,
      price: Number(price),
      quantity: Number(quantity),
      registrationStart: startDate,
      registrationEnd: endDate
    });

    res.status(201).json({
      success: true,
      message: "Ticket category created successfully.",
      ticket
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// @desc Get all tickets for an event
// @route GET /api/tickets/:eventId
export const getEventTickets = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.eventId,
      organization: req.organization._id
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found."
      });
    }

    const tickets = await Ticket.find({
      event: event._id,
      organization: req.organization._id
    }).sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: tickets.length,
      tickets
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// @desc Update a ticket
// @route PUT /api/tickets/:ticketId
export const updateTicket = async (req, res) => {
  try {
    const allowedFields = [
      "ticketName",
      "description",
      "price",
      "quantity",
      "registrationStart",
      "registrationEnd",
      "isActive"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (updates.price !== undefined) {
      if (
        !Number.isFinite(Number(updates.price)) ||
        Number(updates.price) < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Ticket price cannot be negative."
        });
      }
      updates.price = Number(updates.price);
    }

    if (updates.quantity !== undefined) {
      if (
        !Number.isInteger(Number(updates.quantity)) ||
        Number(updates.quantity) < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Ticket quantity must be at least 1."
        });
      }
      updates.quantity = Number(updates.quantity);
    }

    const ticket = await Ticket.findOne({
      _id: req.params.ticketId,
      organization: req.organization._id
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found."
      });
    }

    const newQuantity = updates.quantity ?? ticket.quantity;

    if (newQuantity < ticket.sold) {
      return res.status(400).json({
        success: false,
        message: "Quantity cannot be less than tickets already sold."
      });
    }

    const start = new Date(
      updates.registrationStart ?? ticket.registrationStart
    );

    const end = new Date(
      updates.registrationEnd ?? ticket.registrationEnd
    );

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end <= start
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration dates."
      });
    }

    Object.assign(ticket, updates);
    await ticket.save();

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully.",
      ticket
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// @desc Delete a ticket
// @route DELETE /api/tickets/:ticketId
export const deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findOne({
      _id: req.params.ticketId,
      organization: req.organization._id
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found."
      });
    }

    if (ticket.sold > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete a ticket with existing registrations."
      });
    }

    await ticket.deleteOne();

    res.status(200).json({
      success: true,
      message: "Ticket deleted successfully."
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
