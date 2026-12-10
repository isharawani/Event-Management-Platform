
import Event from "../models/Event.js";

// CREATE EVENT
export const createEvent = async (req, res) => {
  try {
    const {
      eventName,
      description,
      category,
      eventDate,
      startTime,
      endTime,
      location,
      eventType,
      organizerName,
      contactEmail
    } = req.body;

    // Validate required fields
    if (
      !eventName ||
      !description ||
      !category ||
      !eventDate ||
      !startTime ||
      !endTime ||
      !location ||
      !eventType ||
      !organizerName ||
      !contactEmail
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required event details"
      });
    }

    // Generate a readable unique slug
    const slug =
      eventName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now();

    // Create event
    const event = await Event.create({
      organization: req.organization._id,
      eventName,
      description,
      category,
      eventDate,
      startTime,
      endTime,
      location,
      eventType,
      organizerName,
      contactEmail,
      slug
    });

    return res.status(201).json({
      success: true,
      message: "Event created successfully",
      event
    });

  } catch (error) {
    console.error("Create event error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create event"
    });
  }
};


// GET ALL EVENTS OF LOGGED-IN ORGANIZATION
export const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({
      organization: req.organization._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: events.length,
      events
    });

  } catch (error) {
    console.error("Get events error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch events"
    });
  }
};


// GET SINGLE EVENT
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      organization: req.organization._id
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    return res.status(200).json({
      success: true,
      event
    });

  } catch (error) {
    console.error("Get event error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch event"
    });
  }
};


// UPDATE EVENT
export const updateEvent = async (req, res) => {
  try {
    const allowedFields = [
      "eventName",
      "description",
      "category",
      "eventDate",
      "startTime",
      "endTime",
      "location",
      "eventType",
      "organizerName",
      "contactEmail",
      "banner",
      "status"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const event = await Event.findOneAndUpdate(
      {
        _id: req.params.id,
        organization: req.organization._id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event updated successfully",
      event
    });

  } catch (error) {
    console.error("Update event error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update event"
    });
  }
};


// DELETE EVENT
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({
      _id: req.params.id,
      organization: req.organization._id
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully"
    });

  } catch (error) {
    console.error("Delete event error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete event"
    });
  }
};
