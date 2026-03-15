const express = require('express');
const { authMiddleware, adminMiddleware } = require("../middlewares/authMiddleware");
const Club = require('../models/club');
const User = require('../models/user');
const router = express.Router();

// Create a Club (Only Admins)
router.post("/create", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { name, description, officialEmail } = req.body;

        // Check if club already exists
        const existingClub = await Club.findOne({ name });
        if (existingClub) {
            return res.status(400).json({ message: "Club already exists" });
        }

        const newClub = new Club({
            name,
            description,
            officialEmail,
            createdBy: req.user.id
        });

        await newClub.save();
        res.status(201).json({ message: "Club created successfully", club: newClub });
    } catch (error) {
        res.status(500).json({ message: "Error creating club", error: error.message });
    }
});

// Get All Clubs (Public - for Explore Page)
router.get("/all", async (req, res) => {
    try {
        const clubs = await Club.find().populate("createdBy", "clubName email");
        res.status(200).json(clubs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching clubs", error });
    }
});

// Get Single Club Details (for View More page)
router.get("/:clubId", async (req, res) => {
    try {
        const club = await Club.findById(req.params.clubId)
            .populate("members.userId", "name email course branch year rollNo");

        if (!club) {
            return res.status(404).json({ message: "Club not found" });
        }
        res.status(200).json(club);
    } catch (error) {
        res.status(500).json({ message: "Error fetching club details", error });
    }
});

// Join a Club (Students, if recruitment open)
router.post("/join/:clubId", authMiddleware, async (req, res) => {
    try {
        const club = await Club.findById(req.params.clubId);
        if (!club) {
            return res.status(404).json({ message: "Club not found" });
        }

        if (!club.recruitmentOpen) {
            return res.status(400).json({ message: "Recruitment is closed for this club" });
        }

        const alreadyMember = club.members.some(member => member.userId.toString() === req.user.id);
        if (alreadyMember) {
            return res.status(400).json({ message: "You are already a member of this club" });
        }

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        club.members.push({
            userId: user._id,
            name: user.name,
            email: user.email,
            course: user.course,
            branch: user.branch,
            year: user.year,
            rollNo: user.rollNo
        });

        await club.save();
        res.status(200).json({ message: "Joined club successfully", club });
    } catch (error) {
        res.status(500).json({ message: "Error joining club", error });
    }
});

// Leave a Club
router.post("/leave/:clubId", authMiddleware, async (req, res) => {
    try {
        const club = await Club.findById(req.params.clubId);
        if (!club) {
            return res.status(404).json({ message: "Club not found" });
        }

        club.members = club.members.filter(member => member.userId.toString() !== req.user.id);
        await club.save();

        res.status(200).json({ message: "Left club successfully", club });
    } catch (error) {
        res.status(500).json({ message: "Error leaving club", error });
    }
});

// Toggle Recruitment Open/Close (Only Admin of that Club)
router.put("/toggle-recruitment/:clubId", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const club = await Club.findById(req.params.clubId);

        if (!club) {
            return res.status(404).json({ message: "Club not found" });
        }

        if (club.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized to change recruitment status of another club" });
        }

        club.recruitmentOpen = !club.recruitmentOpen;
        await club.save();

        res.status(200).json({ message: `Recruitment ${club.recruitmentOpen ? "opened" : "closed"}` });
    } catch (error) {
        res.status(500).json({ message: "Error toggling recruitment", error });
    }
});

// Delete a Club (Only Admin of that Club)
router.delete("/delete/:clubId", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const club = await Club.findById(req.params.clubId);

        if (!club) {
            return res.status(404).json({ message: "Club not found" });
        }

        if (club.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized to delete another club" });
        }

        await Club.findByIdAndDelete(req.params.clubId);
        res.status(200).json({ message: "Club deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting club", error });
    }
});

module.exports = router;