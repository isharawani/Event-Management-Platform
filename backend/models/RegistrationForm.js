
import mongoose from "mongoose";

// Schema for individual registration fields
const fieldSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true
    },
    fieldType: {
      type: String,
      enum: [
        "shortText",
        "longText",
        "email",
        "phone",
        "number",
        "dropdown",
        "radio",
        "checkbox",
        "date"
      ],
      required: true
    },
    placeholder: {
      type: String,
      default: ""
    },
    isRequired: {
      type: Boolean,
      default: false
    },
    options: {
      type: [String],
      default: []
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { _id: true }
);

// Main registration form schema
const registrationFormSchema = new mongoose.Schema(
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
    formTitle: {
      type: String,
      default: "Event Registration Form"
    },
    description: {
      type: String,
      default: ""
    },
    fields: {
      type: [fieldSchema],
      default: []
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const RegistrationForm = mongoose.model(
  "RegistrationForm",
  registrationFormSchema
);

export default RegistrationForm;
