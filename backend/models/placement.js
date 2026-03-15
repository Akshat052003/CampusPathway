const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
    companyName: { type: String, required: true },
    jobTitle: { type: String, required: true },
    jobDescription: { type: String },
    mode: { type: String, enum: ['Online', 'Offline', 'Hybrid'], required: true }, // Drive Mode

    status: {
        type: String,
        enum: ['open', 'upcoming'], // Controls display (you can rename to 'driveType' if needed)
        required: true
    },
    driveType:{
        type : String,
        enum : ['on-campus' , 'off-campus' , 'internship'],
        required: true
    },

    eligibility: [{ type: Number }], // e.g., [2025, 2024]
    applicationDeadline: { type: Date, required: true },
    driveStartDate: { type: Date, required: true },
    pdfPath: { type: String }, // PDF file path (JD)
    isOnCampus: { type: Boolean, default: true },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    applicants: [
        {
            userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
            name: String,
            email: String,
            course: String,
            branch: String,
            year: String,
            rollNo: String,
            passingOutYear: Number,
            tenthPercent: Number,
            twelfthPercent: Number,
            currentCGPA: Number,
            skills: [String],
            resumePath: String // Resume upload via Multer
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model("Placement", placementSchema);