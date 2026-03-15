const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    officialEmail: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    recruitmentOpen: { type: Boolean, default: false }, // Determines if students can join
    members: [{ 
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        name: { type: String, required: true },
        email: { type: String, required: true },
        course: { type: String, required: true },
        branch: { type: String, required: true },
        year: { type: String, required: true },
        rollNo: { type: String, required: true }
    }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true } // Admin managing the club
}, { timestamps: true });

module.exports = mongoose.model("Club",clubSchema)
