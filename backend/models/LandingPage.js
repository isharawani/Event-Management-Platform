
import mongoose from "mongoose";

// Schema for individual landing page sections
const sectionSchema = new mongoose.Schema(
  {
    sectionType: {
      type: String,
      enum: [
        "About",
        "Schedule",
        "Speakers",
        "Sponsors",
        "Venue",
        "FAQs",
        "Contact",
        "Highlights"
      ],
      required: true
    },
    title: {
      type: String,
      default: ""
    },
    content: {
      type: String,
      default: ""
    },
    image: {
      type: String,
      default: ""
    },
    isVisible: {
      type: Boolean,
      default: true
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { _id: true }
);

// Main landing page schema
const landingPageSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      unique: true
    },
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true
    },
    template: {
      type: String,
      enum: ["Modern", "Professional", "Minimal"],
      default: "Modern"
    },
    heading: {
      type: String,
      default: ""
    },
    subheading: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    bannerImage: {
      type: String,
      default: ""
    },
    sections: {
      type: [sectionSchema],
      default: []
    },
    theme: {
      primaryColor: {
        type: String,
        default: "#2563EB"
      },
      backgroundColor: {
        type: String,
        default: "#FFFFFF"
      },
      fontFamily: {
        type: String,
        default: "Arial"
      }
    },
    isPublished: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

const LandingPage = mongoose.model(
  "LandingPage",
  landingPageSchema
);

export default LandingPage;
