const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true
    },

    jobTitle: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      default: ""
    },

    jobType: {
      type: String,
      enum: ["Full-time", "Internship", "Part-time", "Contract"],
      default: "Full-time"
    },

    salary: {
      type: String,
      default: ""
    },

    jobUrl: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Interview",
        "Offer",
        "Rejected",
        "Withdrawn"
      ],
      default: "Applied"
    },

    appliedDate: {
      type: Date,
      default: Date.now
    },

    interviewDate: {
      type: Date,
      default: null
    },

    followUpDate: {
      type: Date,
      default: null
    },

    notes: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Application", applicationSchema);