import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    leadName: {
      type: String,
      required: [true, "Lead name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      default: "(555) 000-0000"
    },
    type: {
      type: String,
      enum: ["In-Person Tour Request", "Contact Agent Form", "Zestimate Valuation", "Mortgage Pre-Approval"],
      default: "In-Person Tour Request"
    },
    property: {
      type: String,
      required: [true, "Property name/address is required"]
    },
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property"
    },
    preferredDate: {
      type: String,
      default: "Immediate"
    },
    message: {
      type: String,
      required: [true, "Inquiry message is required"]
    },
    status: {
      type: String,
      enum: ["New", "In Contact", "Closed"],
      default: "New"
    },
    assignedAgent: {
      type: String,
      default: "Sarah Connor"
    },
    receivedTime: {
      type: String,
      default: "Just now"
    }
  },
  {
    timestamps: true
  }
);

const Inquiry = mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);

export default Inquiry;
