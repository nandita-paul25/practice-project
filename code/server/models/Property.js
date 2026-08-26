import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Property title is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Property price is required"],
    },
    address: {
      type: String,
      required: [true, "Property address is required"],
    },
    city: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    zipCode: {
      type: String,
      required: true,
    },
    bedrooms: {
      type: Number,
      required: true,
    },
    bathrooms: {
      type: Number,
      required: true,
    },
    sqft: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ["Single Family", "Townhouse", "Condo", "Multi-Family", "Land"],
      default: "Single Family",
    },
    listingStatus: {
      type: String,
      enum: ["For Sale", "For Rent", "Sold", "Pending"],
      default: "For Sale",
    },
    images: [
      {
        type: String,
      },
    ],
    description: {
      type: String,
    },
    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const Property = mongoose.model("Property", propertySchema);
export default Property;
