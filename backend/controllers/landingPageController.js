
import LandingPage from "../models/LandingPage.js";
import Event from "../models/Event.js";

// 1. Create or initialize a landing page
export const createLandingPage = async (req, res) => {
  try {
    const { eventId } = req.params;

    // Check whether event belongs to logged-in organization
    const event = await Event.findOne({
      _id: eventId,
      organization: req.organization._id
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found."
      });
    }

    // Check if landing page already exists
    const existingPage = await LandingPage.findOne({
      event: eventId,
      organization: req.organization._id
    });

    if (existingPage) {
      return res.status(409).json({
        success: false,
        message: "Landing page already exists for this event."
      });
    }

    const landingPage = await LandingPage.create({
      event: eventId,
      organization: req.organization._id,
      heading: event.eventName,
      description: event.description,
      sections: [
        {
          sectionType: "About",
          title: "About the Event",
          content: event.description,
          order: 1
        },
        {
          sectionType: "Schedule",
          title: "Event Schedule",
          content: "",
          order: 2
        },
        {
          sectionType: "Speakers",
          title: "Our Speakers",
          content: "",
          order: 3
        },
        {
          sectionType: "FAQs",
          title: "Frequently Asked Questions",
          content: "",
          order: 4
        },
        {
          sectionType: "Contact",
          title: "Contact Us",
          content: event.contactEmail,
          order: 5
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: "Landing page created successfully",
      landingPage
    });
  } catch (error) {
    console.error("Create landing page error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create landing page"
    });
  }
};

// 2. Get landing page for an event
export const getLandingPage = async (req, res) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findOne({
      _id: eventId,
      organization: req.organization._id
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found."
      });
    }

    const landingPage = await LandingPage.findOne({
      event: eventId,
      organization: req.organization._id
    });

    if (!landingPage) {
      return res.status(404).json({
        success: false,
        message: "Landing page not found."
      });
    }

    res.status(200).json({
      success: true,
      landingPage
    });
  } catch (error) {
    console.error("Get landing page error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch landing page"
    });
  }
};

// 3. Update landing page
export const updateLandingPage = async (req, res) => {
  try {
    const { eventId } = req.params;

    const allowedFields = [
      "template",
      "heading",
      "subheading",
      "description",
      "bannerImage",
      "sections",
      "theme",
      "isPublished"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const landingPage = await LandingPage.findOneAndUpdate(
      {
        event: eventId,
        organization: req.organization._id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!landingPage) {
      return res.status(404).json({
        success: false,
        message: "Landing page not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Landing page updated successfully",
      landingPage
    });
  } catch (error) {
    console.error("Update landing page error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update landing page"
    });
  }
};
