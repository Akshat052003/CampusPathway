const express = require('express')
const router = express.Router()
const Placement = require('../models/placement')
const User = require('../models/user')
const Club = require('../models/club')
const {authMiddleware , adminMiddleware} = require('../middlewares/authMiddleware')
const upload = require('../middlewares/upload')
const resumeUpload = require('../middlewares/resumeUpload');
const { parse } = require("json2csv");
const path = require('path');
const fs = require('fs');
const sendMail = require('../utils/sendMail')
const placementApplicationTemplate = require('../templates/placementApply')

router.post('/create', authMiddleware, adminMiddleware, upload.single('pdf'), async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || admin.clubName !== 'Training and Placement Cell') {
            return res.status(403).json({ message: 'Unauthorized: Only Training and Placement Cell admins can create placements' });
        }
    const {
        companyName,
        jobTitle,
        jobDescription,
        mode,
        status,
        eligibility,
        applicationDeadline,
        driveStartDate,
        isOnCampus
    } = req.body;

        const newPlacement = new Placement({
            companyName,
            jobTitle,
            jobDescription,
            mode,
            status,
            eligibility: JSON.parse(eligibility), // Convert from string to array
            applicationDeadline,
            driveStartDate,
            isOnCampus,
            pdfPath: req.file ? req.file.path : null,
            createdBy: req.user.id
        });

        await newPlacement.save();
        res.status(201).json({ message: "Placement drive created", placement: newPlacement });

    } catch (error) {
        console.error("Error creating placement drive:", error);
        res.status(500).json({ message: "Error creating placement drive", error: error.message });
    }
});

// Get all placements (admin or public view)
router.get("/all", async (req, res) => {
    try {
        const placements = await Placement.find().populate("createdBy", "clubName email");
        res.status(200).json(placements);
    } catch (error) {
        res.status(500).json({ message: "Error fetching placements", error });
    }
});

router.get('/open', async (req, res) => {
    try {
        const openDrives = await Placement.find({ status: 'open' });
        res.status(200).json(openDrives);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching open drives', error });
    }
});

router.get('/upcoming', async (req, res) => {
    try {
        const upcomingDrives = await Placement.find({ status: 'upcoming' });
        res.status(200).json(upcomingDrives);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching upcoming drives', error });
    }
});

router.get("/off-campus", authMiddleware, async (req, res) => {
    try {
        const offCampusDrives = await Placement.find({ isOnCampus: false });
        res.status(200).json(offCampusDrives);
    } catch (error) {
        res.status(500).json({ message: "Error fetching off-campus drives", error });
    }
});

router.post('/apply/:placementId', authMiddleware, resumeUpload.single('resume'), async (req, res) => {
    try {
        const placement = await Placement.findById(req.params.placementId);
        if (!placement) return res.status(404).json({ message: "Placement not found" });

        const user = await User.findById(req.user.id);
        if (!user || user.role !== 'student') {
            return res.status(403).json({ message: "Only students can apply" });
        }
        if (!placement.eligibility.includes(user.passingOutYear)) {
            return res.status(403).json({ message: "You are not eligible to apply for this placement drive." });
        }

        // Check for duplicate application
        const alreadyApplied = placement.applicants.some(app => app.userId.toString() === req.user.id);
        if (alreadyApplied) return res.status(400).json({ message: "Already applied" });

        const { tenthPercent, twelfthPercent, currentCGPA, skills } = req.body;
        const resumePath = req.file ? req.file.path : null;

        placement.applicants.push({
            userId: user._id,
            name: user.name,
            email: user.email,
            course: user.course,
            branch: user.branch,
            year: user.year,
            rollNo: user.rollNo,
            passingOutYear: user.passingOutYear,
            tenthPercent,
            twelfthPercent,
            currentCGPA,
            skills: skills.split(',').map(skill => skill.trim()), // assuming comma-separated string
            resume: resumePath
        });

        await placement.save();
        res.status(200).json({ message: "Application submitted successfully" });
    } catch (error) {
        console.error("Apply Error:", error);
        res.status(500).json({ message: "Error applying for placement", error });
    }
});
router.get("/export/:placementId", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || admin.clubName !== 'Training and Placement Cell') {
            return res.status(403).json({ message: 'Unauthorized: Only Training and Placement Cell admins can create placements' });
        }
        const placement = await Placement.findById(req.params.placementId);
        if (!placement) {
            return res.status(404).json({ message: "Placement not found" });
        }

        const applicants = placement.applicants;

        if (!applicants.length) {
            return res.status(400).json({ message: "No applicants found" });
        }

        const fields = [
            "name", "email", "course", "branch", "year", "rollNo",
            "passingOutYear", "tenthPercent", "twelfthPercent", "currentCGPA", "skills"
        ];

        const opts = { fields };
        const csv = parse(applicants, opts); // Ensure you are importing parse from 'json2csv'

        res.header("Content-Type", "text/csv");
        res.attachment("applicants.csv");
        return res.send(csv);

    } catch (error) {
        console.error("CSV Export Error:", error); // 👈 ADD THIS LINE
        res.status(500).json({ message: "CSV export error", error });
    }
});
router.get('/resume/:filename', authMiddleware, adminMiddleware, (req, res) => {
    const filePath = path.join(__dirname, '..', 'uploads', 'resumes', req.params.filename);
    fs.access(filePath, fs.constants.F_OK, err => {
        if (err) return res.status(404).json({ message: 'Resume not found' });
        res.download(filePath);
    });
});
router.put('/edit/:placementId', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || admin.clubName !== 'Training and Placement Cell') {
            return res.status(403).json({ message: 'Unauthorized: Only Training and Placement Cell admins can create placements' });
        }
        const updated = await Placement.findByIdAndUpdate(req.params.placementId, req.body, { new: true });
        if (!updated) return res.status(404).json({ message: "Placement not found" });
        res.status(200).json({ message: "Placement updated", placement: updated });
    } catch (error) {
        res.status(500).json({ message: "Error updating placement", error });
    }
});
router.delete('/delete/:placementId', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || admin.clubName !== 'Training and Placement Cell') {
            return res.status(403).json({ message: 'Unauthorized: Only Training and Placement Cell admins can create placements' });
        }
        const deleted = await Placement.findByIdAndDelete(req.params.placementId);
        if (!deleted) return res.status(404).json({ message: "Placement not found" });
        res.status(200).json({ message: "Placement deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting placement", error });
    }
});

router.put('/application/edit/:placementId', authMiddleware, resumeUpload.single('resume'), async (req, res) => {
    try {
        const { placementId } = req.params;
        const {
            tenthPercent,
            twelfthPercent,
            currentCGPA,
            skills,
            resume
        } = req.body;

        const placement = await Placement.findById(placementId);
        if (!placement) return res.status(404).json({ message: "Placement not found" });

        const applicantIndex = placement.applicants.findIndex(app => app.userId?.toString() === req.user.id);
        if (applicantIndex === -1) {
            return res.status(403).json({ message: "You have not applied for this drive" });
        }

        // Preserve previous applicant data
        const prevApplicant = placement.applicants[applicantIndex];

        const updatedApplicant = {
            ...prevApplicant.toObject(), // Safely copy previous data
            tenthPercent,
            twelfthPercent,
            currentCGPA,
            skills: skills.split(',').map(skill => skill.trim()),
            resume: req.file ? req.file.path : prevApplicant.resume
        };

        placement.applicants[applicantIndex] = updatedApplicant;

        await placement.save();
        res.status(200).json({ message: "Application updated successfully" });

    } catch (error) {
        console.error("Error updating application:", error);
        res.status(500).json({ message: "Error updating application", error });
    }
});
router.delete("/application/withdraw/:placementId", authMiddleware, async (req, res) => {
    try {
        const placement = await Placement.findById(req.params.placementId);
        if (!placement) {
            return res.status(404).json({ message: "Placement not found" });
        }

        const alreadyApplied = placement.applicants.some(app => app.userId?.toString() === req.user.id);
        if (!alreadyApplied) {
            return res.status(400).json({ message: "You have not applied for this drive" });
        }

        // Remove the applicant
        placement.applicants = placement.applicants.filter(app => {
            return app.userId && app.userId.toString() !== req.user.id;
        });

        await placement.save();
        res.status(200).json({ message: "Application withdrawn successfully" });

    } catch (error) {
        console.error("Error withdrawing application", error);
        res.status(500).json({ message: "Error withdrawing application", error });
    }
});
 

router.get("/applicants/:placementId", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || admin.clubName !== 'Training and Placement Cell') {
            return res.status(403).json({ message: 'Unauthorized: Only Training and Placement Cell admins can create placements' });
        }
        const placement = await Placement.findById(req.params.placementId).populate("applicants.userId", "name email");
        if (!placement) {
            return res.status(404).json({ message: "Placement not found" });
        }
        res.status(200).json(placement.applicants);
    } catch (error) {
        res.status(500).json({ message: "Error fetching applicants", error });
    }
});

module.exports = router