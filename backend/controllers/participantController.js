
import { randomUUID } from "node:crypto";

import Event from "../models/Event.js";
import LandingPage from "../models/LandingPage.js";
import RegistrationForm from "../models/RegistrationForm.js";
import Ticket from "../models/Ticket.js";
import Participant from "../models/Participant.js";
import nodemailer from "nodemailer";

// @desc Get public event details
// @route GET /api/public/events/:slug
export const getPublicEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      slug: req.params.slug,
      status: "Published"
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Published event not found."
      });
    }

    const landingPage = await LandingPage.findOne({
      event: event._id,
      organization: event.organization,
      isPublished: true
    });

    if (!landingPage) {
      return res.status(404).json({
        success: false,
        message: "Event landing page is not published."
      });
    }

    const registrationForm = await RegistrationForm.findOne({
      event: event._id,
      organization: event.organization,
      isActive: true
    });

    const tickets = await Ticket.find({
      event: event._id,
      organization: event.organization,
      isActive: true
    }).sort({ price: 1 });

    res.status(200).json({
      success: true,
      event,
      landingPage,
      registrationForm,
      tickets
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// @desc Register a participant for a public event
// @route POST /api/public/events/:slug/register
export const registerParticipant = async (req, res) => {
  let reservedTicketId = null;

  try {
    const { ticketId, responses } = req.body;

    // Find published event
    const event = await Event.findOne({
      slug: req.params.slug,
      status: "Published"
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Published event not found."
      });
    }

    // Check published landing page
    const landingPage = await LandingPage.findOne({
      event: event._id,
      organization: event.organization,
      isPublished: true
    });

    if (!landingPage) {
      return res.status(400).json({
        success: false,
        message: "Event registration is not available."
      });
    }

    // Get active registration form
    const registrationForm = await RegistrationForm.findOne({
      event: event._id,
      organization: event.organization,
      isActive: true
    });

    if (!registrationForm) {
      return res.status(400).json({
        success: false,
        message: "Registration form is not available."
      });
    }

    if (!ticketId || !Array.isArray(responses)) {
      return res.status(400).json({
        success: false,
        message: "Please select a ticket and provide your form responses."
      });
    }

    // Validate submitted form fields
    const submittedResponses = [];

    for (const field of registrationForm.fields) {
      const submitted = responses.find(
        (item) => String(item.fieldId) === String(field._id)
      );

      const answer = submitted?.answer;
      const hasAnswer =
        Array.isArray(answer)
          ? answer.length > 0
          : answer !== undefined &&
            answer !== null &&
            String(answer).trim() !== "";

      if (field.isRequired && !hasAnswer) {
        return res.status(400).json({
          success: false,
          message: `${field.label} is required.`
        });
      }

      if (!hasAnswer) {
        continue;
      }

      if (
        ["dropdown", "radio"].includes(field.fieldType) &&
        !field.options.includes(answer)
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid option selected for ${field.label}.`
        });
      }

      if (field.fieldType === "checkbox") {
        if (
          !Array.isArray(answer) ||
          answer.some((value) => !field.options.includes(value))
        ) {
          return res.status(400).json({
            success: false,
            message: `Invalid selection for ${field.label}.`
          });
        }
      }

      if (
        field.fieldType === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(answer))
      ) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid email address."
        });
      }

      if (
        field.fieldType === "number" &&
        !Number.isFinite(Number(answer))
      ) {
        return res.status(400).json({
          success: false,
          message: `${field.label} must be a valid number.`
        });
      }

      submittedResponses.push({
        fieldId: field._id,
        label: field.label,
        answer
      });
    }

    // Extract standard participant details from form answers
    const getAnswer = (fieldType, labelCheck) => {
      const response = submittedResponses.find((item) => {
        const field = registrationForm.fields.id(item.fieldId);

        return (
          field?.fieldType === fieldType &&
          labelCheck(item.label.toLowerCase())
        );
      });

      return response?.answer;
    };

    const fullName = getAnswer(
      "shortText",
      (label) => label.includes("name")
    );

    const email = getAnswer(
      "email",
      () => true
    );

    const phone = getAnswer(
      "phone",
      () => true
    );

    if (!fullName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "The registration form must include Full Name, Email and Phone fields."
      });
    }

    // Reserve one seat atomically to prevent overbooking
    const now = new Date();

    const ticket = await Ticket.findOneAndUpdate(
      {
        _id: ticketId,
        event: event._id,
        organization: event.organization,
        isActive: true,
        registrationStart: { $lte: now },
        registrationEnd: { $gte: now },
        $expr: { $lt: ["$sold", "$quantity"] }
      },
      {
        $inc: { sold: 1 }
      },
      { new: true }
    );

    if (!ticket) {
      return res.status(400).json({
        success: false,
        message: "This ticket is unavailable, sold out, or registration is closed."
      });
    }

    reservedTicketId = ticket._id;

    // Generate a unique registration ID
    const registrationId =
      `REG-${Date.now()}-${randomUUID().slice(0, 8).toUpperCase()}`;

    const participant = await Participant.create({
      event: event._id,
      organization: event.organization,
      ticket: ticket._id,
      registrationId,
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      responses: submittedResponses
    });

// Send registration confirmation email
let emailSent = false;

try {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS?.replace(/\s/g, "")
    }
  });

  await transporter.sendMail({
    from: `"Event Management Platform" <${process.env.EMAIL_USER}>`,
    to: participant.email,
    subject: `Registration Confirmation - ${event.eventName}`,

    text: `
Hello ${participant.fullName},

Your registration has been completed successfully!

Event: ${event.eventName}
Ticket: ${ticket.ticketName}
Registration ID: ${participant.registrationId}

Please keep your Registration ID for future reference.

Thank you for registering!
Event Management Platform
    `,

    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="color: #426B50;">
          Registration Confirmed!
        </h2>

        <p>Hello ${participant.fullName},</p>

        <p>
          Your registration for
          <strong>${event.eventName}</strong>
          has been completed successfully.
        </p>

        <div style="
          background: #F1F4EC;
          padding: 15px;
          border-radius: 10px;
        ">
          <p><strong>Event:</strong> ${event.eventName}</p>
          <p><strong>Ticket:</strong> ${ticket.ticketName}</p>
          <p><strong>Registration ID:</strong> ${participant.registrationId}</p>
        </div>

        <p>Please keep your Registration ID for future reference.</p>

        <p>Thank you for registering!</p>
        <p><strong>Event Management Platform</strong></p>
      </div>
    `
  });

  emailSent = true;
  console.log("Confirmation email sent to:", participant.email);

} catch (emailError) {
  console.error("Confirmation email failed:", emailError.message);
}

res.status(201).json({
  success: true,
  message: emailSent
    ? "Registration completed successfully. Confirmation email sent."
    : "Registration completed successfully, but confirmation email could not be sent.",

  emailSent,

  participant: {
    registrationId: participant.registrationId,
    fullName: participant.fullName,
    email: participant.email,
    phone: participant.phone,
    ticket: ticket.ticketName,
    registeredAt: participant.registeredAt
  }
});



  } catch (error) {
    // Restore the seat if participant creation fails
    if (reservedTicketId) {
      await Ticket.updateOne(
        { _id: reservedTicketId, sold: { $gt: 0 } },
        { $inc: { sold: -1 } }
      );
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered for this event."
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
