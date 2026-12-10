
import RegistrationForm from "../models/RegistrationForm.js";
import Event from "../models/Event.js";

// 1. Create registration form
export const createRegistrationForm = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { formTitle, description, fields } = req.body;

    // Verify event ownership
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

    // Check existing form
    const existingForm = await RegistrationForm.findOne({
      event: eventId
    });

    if (existingForm) {
      return res.status(409).json({
        success: false,
        message: "Registration form already exists."
      });
    }

    const registrationForm = await RegistrationForm.create({
      event: eventId,
      organization: req.organization._id,
      formTitle: formTitle || "Event Registration Form",
      description: description || "",
      fields: fields || []
    });

    res.status(201).json({
      success: true,
      message: "Registration form created successfully",
      registrationForm
    });
  } catch (error) {
    console.error("Create registration form error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 2. Get registration form
export const getRegistrationForm = async (req, res) => {
  try {
    const { eventId } = req.params;

    const registrationForm = await RegistrationForm.findOne({
      event: eventId,
      organization: req.organization._id
    });

    if (!registrationForm) {
      return res.status(404).json({
        success: false,
        message: "Registration form not found."
      });
    }

    res.status(200).json({
      success: true,
      registrationForm
    });
  } catch (error) {
    console.error("Get registration form error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch registration form"
    });
  }
};

// 3. Update registration form
export const updateRegistrationForm = async (req, res) => {
  try {
    const { eventId } = req.params;

    const allowedFields = [
      "formTitle",
      "description",
      "fields",
      "isActive"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const registrationForm = await RegistrationForm.findOneAndUpdate(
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

    if (!registrationForm) {
      return res.status(404).json({
        success: false,
        message: "Registration form not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Registration form updated successfully",
      registrationForm
    });
  } catch (error) {
    console.error("Update registration form error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update registration form"
    });
  }
};
