
import Event from "../models/Event.js";
import Participant from "../models/Participant.js";

// @desc Get organization dashboard statistics
// @route GET /api/dashboard
export const getDashboardStats = async (req, res) => {
  try {
    const organizationId = req.organization._id;
    const today = new Date();

    // Count events
    const totalEvents = await Event.countDocuments({
      organization: organizationId
    });

    const publishedEvents = await Event.countDocuments({
      organization: organizationId,
      status: "Published"
    });

    const draftEvents = await Event.countDocuments({
      organization: organizationId,
      status: "Draft"
    });

    // Count participants
    const totalRegistrations = await Participant.countDocuments({
      organization: organizationId
    });

    const confirmedRegistrations = await Participant.countDocuments({
      organization: organizationId,
      registrationStatus: "Confirmed"
    });

    const cancelledRegistrations = await Participant.countDocuments({
      organization: organizationId,
      registrationStatus: "Cancelled"
    });

    // Find upcoming published events
    const upcomingEvents = await Event.find({
      organization: organizationId,
      status: "Published",
      eventDate: { $gte: today }
    })
      .sort({ eventDate: 1 })
      .limit(5);

    // Find recent registrations
    const recentRegistrations = await Participant.find({
      organization: organizationId
    })
      .populate("event", "eventName eventDate")
      .populate("ticket", "ticketName price")
      .sort({ registeredAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      dashboard: {
        totalEvents,
        publishedEvents,
        draftEvents,
        totalRegistrations,
        confirmedRegistrations,
        cancelledRegistrations,
        upcomingEvents,
        recentRegistrations
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
