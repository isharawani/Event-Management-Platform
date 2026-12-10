
import jwt from "jsonwebtoken";
import Organization from "../models/Organization.js";

const protect = async (req, res, next) => {
  try {
    let token;

    // Check Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please login."
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find logged-in organization
    const organization = await Organization.findById(decoded.id)
      .select("-password");

    if (!organization) {
      return res.status(401).json({
        success: false,
        message: "Organization not found."
      });
    }

    // Attach organization to request
    req.organization = organization;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token."
    });
  }
};

export default protect;
