const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    location: { type: String, required: true },
    registrationDeadline: { type: Date, required: true },
    status: { type: String, enum: ['open', 'upcoming'], default: 'open' },
    mode: {
        type: String,
        enum: ['online', 'offline'],  // restrict to these two values
        required: true,
    },
    pdfPath: { type: String }, // Event brochure or poster
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    club: { type: mongoose.Schema.Types.ObjectId, ref: "Club", required: true },
    attendees: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        name: String,
        email: String,
        course: String,
        branch: String,
        year: String,
        rollNo: String
    }]
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);