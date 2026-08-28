import Inquiry from "../models/Inquiry.js";

const DUMMY_INQUIRIES = [
  {
    leadName: "Alexander Wright",
    email: "alex.wright@techcorp.com",
    phone: "(555) 234-5678",
    type: "In-Person Tour Request",
    property: "Modern Waterfront Villa (MLS-98432)",
    preferredDate: "Saturday, Aug 29 @ 2:00 PM",
    message: "Hello, I would like to schedule an in-person tour for this property with my buyer agent.",
    status: "New",
    assignedAgent: "Sarah Connor",
    receivedTime: "10 mins ago"
  },
  {
    leadName: "Elena Rostova",
    email: "elena.rostova@gmail.com",
    phone: "(555) 876-5432",
    type: "Contact Agent Form",
    property: "Downtown Penthouse Suite (MLS-88210)",
    preferredDate: "Immediate",
    message: "Are pets allowed in this penthouse unit? Also what is the minimum lease term?",
    status: "In Contact",
    assignedAgent: "Michael Scott",
    receivedTime: "2 hours ago"
  },
  {
    leadName: "David Miller",
    email: "david.m@austinhomes.org",
    phone: "(555) 345-6789",
    type: "Zestimate Valuation",
    property: "124 Oak Street, Austin, TX 78701",
    preferredDate: "N/A",
    message: "I am planning to sell my 4 bed house in Austin. Looking for an updated Zestimate & seller consultation.",
    status: "Closed",
    assignedAgent: "Rachel Green",
    receivedTime: "1 day ago"
  },
  {
    leadName: "Sophia Loren",
    email: "sophia.loren@designstudio.io",
    phone: "(555) 998-1122",
    type: "Mortgage Pre-Approval",
    property: "General Inquiry",
    preferredDate: "N/A",
    message: "Looking to get connected with a loan officer for mortgage rates on a $1.2M home.",
    status: "New",
    assignedAgent: "Unassigned",
    receivedTime: "3 hours ago"
  }
];

// @desc    Get all inquiries / leads
// @route   GET /api/inquiries
// @access  Public / Admin
export const getInquiries = async (req, res) => {
  try {
    let inquiries = await Inquiry.find({}).sort({ createdAt: -1 });

    // Seed sample leads if DB is empty
    if (inquiries.length === 0) {
      inquiries = await Inquiry.insertMany(DUMMY_INQUIRIES);
    }

    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch inquiries" });
  }
};

// @desc    Get single inquiry by ID
// @route   GET /api/inquiries/:id
// @access  Public / Admin
export const getInquiryById = async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (inquiry) {
      res.json(inquiry);
    } else {
      res.status(404).json({ message: "Inquiry not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch inquiry" });
  }
};

// @desc    Create a new tour or contact lead
// @route   POST /api/inquiries
// @access  Public
export const createInquiry = async (req, res) => {
  try {
    const { leadName, email, phone, type, property, preferredDate, message, assignedAgent } = req.body;

    if (!leadName || !email || !message) {
      return res.status(400).json({ message: "Please provide lead name, email, and message" });
    }

    const inquiry = new Inquiry({
      leadName,
      email,
      phone: phone || "(555) 123-4567",
      type: type || "In-Person Tour Request",
      property: property || "General Property Inquiry",
      preferredDate: preferredDate || "Immediate",
      message,
      status: "New",
      assignedAgent: assignedAgent || "Sarah Connor",
      receivedTime: "Just now"
    });

    const createdInquiry = await inquiry.save();
    res.status(201).json(createdInquiry);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to submit inquiry" });
  }
};

// @desc    Update inquiry status
// @route   PUT /api/inquiries/:id
// @access  Admin
export const updateInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);

    if (inquiry) {
      inquiry.status = req.body.status || inquiry.status;
      inquiry.assignedAgent = req.body.assignedAgent || inquiry.assignedAgent;
      if (req.body.message) inquiry.message = req.body.message;

      const updatedInquiry = await inquiry.save();
      res.json(updatedInquiry);
    } else {
      res.status(404).json({ message: "Inquiry not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update inquiry" });
  }
};

// @desc    Delete an inquiry
// @route   DELETE /api/inquiries/:id
// @access  Admin
export const deleteInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id);

    if (inquiry) {
      await Inquiry.deleteOne({ _id: req.params.id });
      res.json({ message: "Inquiry removed successfully" });
    } else {
      res.status(404).json({ message: "Inquiry not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to delete inquiry" });
  }
};
