const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middlewares/authMiddleware');
const User = require('../models/user');
const Event = require('../models/events');
const Placement = require('../models/placement');
const Club = require('../models/club');

const router = express.Router();

// 1. Get Admin (Club) Profile
router.get('/profile', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName) {
            return res.status(403).json({ message: "Admin not found or club not assigned" });
        }

        const club = await Club.findOne({ name: admin.clubName }).populate('createdBy', 'email');
        if (!club) {
            return res.status(404).json({ message: "Associated club not found" });
        }

        res.status(200).json({
            clubName: club.name,
            officialEmail: club.createdBy.email,
            description: club.description,
            recruitmentOpen: club.recruitmentOpen,
            membersCount: club.members.length,
            createdAt: club.createdAt
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching club profile", error });
    }
});

// 2. Update Club Profile
router.put('/update-profile', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { description, officialEmail } = req.body;
        const admin = await User.findById(req.user.id);

        if (!admin || !admin.clubName) {
            return res.status(403).json({ message: "Unauthorized or missing club info" });
        }

        const club = await Club.findOne({ name: admin.clubName });
        if (!club) return res.status(404).json({ message: "Club not found" });

        if (description) club.description = description;
        if (officialEmail) club.officialEmail = officialEmail;

        await club.save();
        res.status(200).json({ message: "Club profile updated", club });
    } catch (error) {
        res.status(500).json({ message: "Error updating club profile", error });
    }
});

// 3. Toggle Recruitment Status
router.put('/toggle-recruitment', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName) return res.status(403).json({ message: "Unauthorized" });

        const club = await Club.findOne({ name: admin.clubName });
        if (!club) return res.status(404).json({ message: "Club not found" });

        club.recruitmentOpen = !club.recruitmentOpen;
        await club.save();

        res.status(200).json({ message: `Recruitment ${club.recruitmentOpen ? 'opened' : 'closed'}`, club });
    } catch (error) {
        res.status(500).json({ message: "Error toggling recruitment", error });
    }
});

// 4. View All Events by Club
router.get('/events', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName) return res.status(403).json({ message: "Club not assigned" });

        const club = await Club.findOne({ name: admin.clubName });
        const events = await Event.find({ club: club._id }).populate("club", "name");
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: "Error fetching events", error });
    }
});

// 5. Open Events
router.get('/open-events', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName) return res.status(403).json({ message: "Club not assigned" });

        const club = await Club.findOne({ name: admin.clubName });
        const openEvents = await Event.find({ club: club._id, status: 'open' }).populate("club", "name");
        res.status(200).json(openEvents);
    } catch (error) {
        res.status(500).json({ message: "Error fetching open events", error });
    }
});

// 6. Upcoming Events
router.get('/upcoming-events', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName) return res.status(403).json({ message: "Club not assigned" });

        const club = await Club.findOne({ name: admin.clubName });
        const upcomingEvents = await Event.find({ club: club._id, status: 'upcoming' }).populate("club", "name");
        res.status(200).json(upcomingEvents);
    } catch (error) {
        res.status(500).json({ message: "Error fetching upcoming events", error });
    }
});

// 7. Past Events
router.get('/past-events', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName) return res.status(403).json({ message: "Club not assigned" });

        const club = await Club.findOne({ name: admin.clubName });
        const today = new Date();
        const pastEvents = await Event.find({ club: club._id, date: { $lt: today } }).populate("club", "name");

        res.status(200).json(pastEvents);
    } catch (error) {
        res.status(500).json({ message: "Error fetching past events", error });
    }
});

// 8. View Placements (Only for T&P Cell)
router.get('/placements', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || admin.clubName !== 'Training and Placement Cell') {
            return res.status(403).json({ message: "Only Training & Placement Cell can view placements" });
        }

        const placements = await Placement.find({ createdBy: req.user.id });
        res.status(200).json(placements);
    } catch (error) {
        res.status(500).json({ message: "Error fetching placements", error });
    }
});

// 9. View Club Members
router.get('/club-members', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName) return res.status(403).json({ message: "Club not assigned" });

        const club = await Club.findOne({ name: admin.clubName });
        res.status(200).json(club.members);
    } catch (error) {
        res.status(500).json({ message: "Error fetching club members", error });
    }
});

module.exports = router;
