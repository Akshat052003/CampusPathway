const express = require('express');
const { authMiddleware } = require('../middlewares/authMiddleware');
const User = require('../models/user');
const Placement = require('../models/placement');
const Event = require('../models/events');
const Club = require('../models/club');

const router = express.Router()

router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ message: "User not found" });
        if (user.role !== 'student') return res.status(403).json({ message: "Only students allowed" });

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Error fetching profile", error });
    }
});

router.get('/events-registered', authMiddleware, async (req, res) => {
    try {
        const events = await Event.find({ 'attendees.userId': req.user.id });
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching registered events', error });
    }
});

router.get('/clubs-joined', authMiddleware, async (req, res) => {
    try {
        const clubs = await Club.find({ 'members.userId': req.user.id });
        res.status(200).json(clubs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching joined clubs', error });
    }
});

router.get('/placements-applied', authMiddleware, async (req, res) => {
    try {
        const placements = await Placement.find({ 'applicants.userId': req.user.id });
        res.status(200).json(placements);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching applied placements', error });
    }
});

// Update Student Profile
router.put('/update-profile', authMiddleware, async (req, res) => {
    try {
        const { name, mobileNo, course, branch, year, rollNo } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) return res.status(404).json({ message: "User not found" });
        if (user.role !== 'student') return res.status(403).json({ message: "Only students allowed" });

        if (name) user.name = name;
        if (mobileNo) user.mobileNo = mobileNo;
        if (course) user.course = course;
        if (branch) user.branch = branch;
        if (year) user.year = year;
        if (rollNo) user.rollNo = rollNo;

        await user.save();
        res.status(200).json({ message: "Profile updated successfully", user });

    } catch (error) {
        res.status(500).json({ message: "Error updating profile", error });
    }
});


module.exports = router