
import Participant from "../models/Participant.js";
import Event from "../models/Event.js";
import Ticket from "../models/Ticket.js";

// @desc Get all participants for an event
// @route GET /api/participants/:eventId
export const getEventParticipants = async (req, res) => {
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

    const participants = await Participant.find({
      event: event._id,
      organization: req.organization._id
    })
      .populate("ticket", "ticketName price")
      .sort({ registeredAt: -1 });

    res.status(200).json({
      success: true,
      count: participants.length,
      participants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// @desc Get one participant
// @route GET /api/participants/single/:participantId
export const getParticipantById = async (req, res) => {
  try {
    const participant = await Participant.findOne({
      _id: req.params.participantId,
      organization: req.organization._id
    }).populate("ticket", "ticketName price");

    if (!participant) {
      return res.status(404).json({
        success: false,
        message: "Participant not found."
      });
    }

    res.status(200).json({
      success: true,
      participant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// @desc Search participants
// @route GET /api/participants/:eventId/search?keyword=rahul
export const searchParticipants = async (req, res) => {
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

    const keyword = req.query.keyword?.trim();

    if (!keyword) {
      return res.status(400).json({
        success: false,
        message: "Please provide a search keyword."
      });
    }

    const participants = await Participant.find({
      event: event._id,
      organization: req.organization._id,
      $or: [
        { fullName: { $regex: keyword, $options: "i" } },
        { email: { $regex: keyword, $options: "i" } },
        { registrationId: { $regex: keyword, $options: "i" } }
      ]
    })
      .populate("ticket", "ticketName price")
      .sort({ registeredAt: -1 });

    res.status(200).json({
      success: true,
      count: participants.length,
      participants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// @desc Filter participants by status
// @route GET /api/participants/:eventId/filter?status=Confirmed
export const filterParticipants = async (req, res) => {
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

    const allowedStatuses = ["Confirmed", "Cancelled"];
    const status = req.query.status;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Confirmed or Cancelled."
      });
    }

    const participants = await Participant.find({
      event: event._id,
      organization: req.organization._id,
      registrationStatus: status
    })
      .populate("ticket", "ticketName price")
      .sort({ registeredAt: -1 });

    res.status(200).json({
      success: true,
      count: participants.length,
      participants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// @desc Cancel participant registration
// @route PUT /api/participants/single/:participantId/cancel
export const cancelParticipant = async (req, res) => {
  try {
    const participant = await Participant.findOne({
      _id: req.params.participantId,
      organization: req.organization._id
    });

    if (!participant) {
      return res.status(404).json({
        success: false,
        message: "Participant not found."
      });
    }

    if (participant.registrationStatus === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Registration is already cancelled."
      });
    }

    // Release the reserved ticket
    const ticketUpdate = await Ticket.updateOne(
      {
        _id: participant.ticket,
        event: participant.event,
        organization: req.organization._id,
        sold: { $gt: 0 }
      },
      {
        $inc: { sold: -1 }
      }
    );

    if (ticketUpdate.modifiedCount !== 1) {
      return res.status(409).json({
        success: false,
        message: "Ticket reservation could not be released."
      });
    }

    participant.registrationStatus = "Cancelled";
    await participant.save();

    res.status(200).json({
      success: true,
      message: "Participant registration cancelled successfully.",
      participant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc Export event participants as CSV
// @route GET /api/participants/:eventId/export
export const exportParticipantsCSV = async (req, res) => {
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

    const participants = await Participant.find({
      event: event._id,
      organization: req.organization._id
    })
      .populate("ticket", "ticketName price")
      .sort({ registeredAt: -1 });

    // Escape CSV values safely
    const escapeCSV = (value) => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };

    const headers = [
      "Registration ID",
      "Full Name",
      "Email",
      "Phone",
      "Ticket",
      "Ticket Price",
      "Registration Status",
      "Registered At"
    ];

    const rows = participants.map((participant) => [
      participant.registrationId,
      participant.fullName,
      participant.email,
      participant.phone,
      participant.ticket?.ticketName || "",
      participant.ticket?.price ?? "",
      participant.registrationStatus,
      participant.registeredAt.toISOString()
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(","))
    ].join("\n");

    res.setHeader("Content-Type", "text/csv; charset=utf-8");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${event.slug}-participants.csv"`
    );

    res.status(200).send("\uFEFF" + csvContent);

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


