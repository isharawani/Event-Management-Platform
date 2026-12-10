
import Organization from "../models/Organization.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// ORGANIZATION REGISTER
export const registerOrganization = async (req, res) => {
  try {
    const {
      organizationName,
      email,
      phone,
      password,
      description
    } = req.body;

    // Check required fields
    if (!organizationName || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters"
      });
    }

    // Check if organization already exists
    const existingOrganization = await Organization.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingOrganization) {
      return res.status(409).json({
        success: false,
        message: "Organization already registered with this email"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create organization
    const organization = await Organization.create({
      organizationName,
      email,
      phone,
      password: hashedPassword,
      description
    });

    // Generate token
    const token = generateToken(organization._id);

    return res.status(201).json({
      success: true,
      message: "Organization registered successfully",
      token,
      organization: {
        id: organization._id,
        organizationName: organization.organizationName,
        email: organization.email,
        phone: organization.phone,
        description: organization.description
      }
    });

  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during registration"
    });
  }
};

// ORGANIZATION LOGIN
export const loginOrganization = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    // Find organization
    const organization = await Organization.findOne({
      email: email.toLowerCase().trim()
    });

    if (!organization) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      organization.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Generate token
    const token = generateToken(organization._id);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      organization: {
        id: organization._id,
        organizationName: organization.organizationName,
        email: organization.email,
        phone: organization.phone,
        description: organization.description
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during login"
    });
  }
};
