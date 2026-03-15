const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middlewares/authMiddleware');
const Event = require('../models/events');
const User = require('../models/user');
const Club = require('../models/club');
const eventUpload = require('../middlewares/eventUpload');
const { Parser } = require('json2csv');
const router = express.Router();
const sendMail = require('../utils/sendMail')
const eventRegistrationTemplate = require('../templates/eventRegistration')
const eventCreationTemplate = require('../templates/eventCreation')

// CREATE EVENT (Admin only)
router.post("/create", authMiddleware, adminMiddleware, eventUpload.single('pdf'), async (req, res) => {
    try {
        const { title, description, date, time, location, registrationDeadline, status, mode } = req.body;

        const admin = await User.findById(req.user.id);
        const club = await Club.findOne({ name: admin.clubName });
        if (!club) return res.status(404).json({ message: "Club not found for admin" });

        const event = new Event({
            title,
            description,
            date,
            time,
            location,
            registrationDeadline,
            status,
            mode,
            club: club._id,
            createdBy: req.user.id,
            pdfPath: req.file ? req.file.path : null
        });

        await event.save();
        await event.populate("club", "name");
        await sendMail(
            admin.email,
            "Event Created Successfully",
            eventCreationTemplate(event.title, event.date)
        );
        res.status(201).json({ message: "Event created successfully", event });
    } catch (error) {
        res.status(500).json({ message: "Error creating event", error });
    }
});

// GET ALL EVENTS (Public)
router.get("/all", async (req, res) => {
    try {
        const events = await Event.find()
            .populate("club", "name")
            .populate("createdBy", "clubName email");
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: "Error fetching events", error });
    }
});

// FILTER EVENTS
router.get("/open", async (req, res) => {
    const now = new Date();
    try {
        const openEvents = await Event.find({ status: 'open', registrationDeadline: { $gte: now } });
        res.status(200).json(openEvents);
    } catch (error) {
        res.status(500).json({ message: "Error fetching open events", error });
    }
});

router.get("/upcoming", async (req, res) => {
    const now = new Date();
    try {
        const upcomingEvents = await Event.find({ status: 'upcoming', date: { $gt: now } });
        res.status(200).json(upcomingEvents);
    } catch (error) {
        res.status(500).json({ message: "Error fetching upcoming events", error });
    }
});

// REGISTER FOR EVENT
router.post("/register/:eventId", authMiddleware, async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId);
        if (!event) return res.status(404).json({ message: "Event not found" });

        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        const isAlreadyRegistered = event.attendees.some(a => a.userId.toString() === req.user.id);
        if (isAlreadyRegistered) return res.status(400).json({ message: "Already registered" });

        const now = new Date();
        if (now >= event.registrationDeadline) {
            return res.status(403).json({ message: "Registration deadline passed" });
        }

        event.attendees.push({
            userId: user._id,
            name: user.name,
            email: user.email,
            course: user.course,
            branch: user.branch,
            year: user.year,
            rollNo: user.rollNo
        });

        await event.save();
        await sendMail(
            user.email,
            "Event Registration Confirmed",
            eventRegistrationTemplate(user.name , event.title)
        );
        res.status(200).json({ message: "Successfully registered" });

    } catch (error) {
        res.status(500).json({ message: "Registration error", error });
    }
});

// WITHDRAW FROM EVENT
router.delete("/withdraw/:eventId", authMiddleware, async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId);
        if (!event) return res.status(404).json({ message: "Event not found" });

        const now = new Date();
        if (now > event.registrationDeadline) {
            return res.status(403).json({ message: "Withdrawal deadline passed" });
        }

        const isRegistered = event.attendees.some(a => a.userId?.toString() === req.user.id);
        if (!isRegistered) {
            return res.status(400).json({ message: "You are not registered for this event" });
        }

        event.attendees = event.attendees.filter(a => a.userId?.toString() !== req.user.id);

        await event.save();
        res.status(200).json({ message: "Successfully withdrawn from event" });

    } catch (error) {
        console.error("Withdrawal Error:", error);
        res.status(500).json({ message: "Error withdrawing from event", error });
    }
});

// EXPORT ATTENDEES (CSV, only if admin of the club)
router.get("/export/:eventId", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId).populate("club", "name");
        if (!event) return res.status(404).json({ message: "Event not found" });

        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName || event.club.name !== admin.clubName) {
            return res.status(403).json({ message: "Unauthorized: Cannot export this club's attendees" });
        }

        const csvFields = ['name', 'email', 'course', 'branch', 'year', 'rollNo'];
        const csvParser = new Parser({ fields: csvFields });
        const csvData = csvParser.parse(event.attendees);

        res.header('Content-Type', 'text/csv');
        res.attachment(`event_${event._id}_attendees.csv`);
        res.send(csvData);
    } catch (error) {
        res.status(500).json({ message: "CSV export error", error });
    }
});

// DELETE EVENT (Admin only, same club)
router.delete("/delete/:eventId", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId).populate("club", "name");
        if (!event) return res.status(404).json({ message: "Event not found" });

        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName || event.club.name !== admin.clubName) {
            return res.status(403).json({ message: "Unauthorized: Cannot delete event from another club" });
        }

        await Event.findByIdAndDelete(req.params.eventId);
        res.status(200).json({ message: "Event deleted" });
    } catch (error) {
        res.status(500).json({ message: "Deletion error", error });
    }
});

// UPDATE EVENT (Admin only, same club)
router.put("/update/:eventId", authMiddleware, adminMiddleware, eventUpload.single('pdf'), async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId).populate("club", "name");
        if (!event) return res.status(404).json({ message: "Event not found" });

        const admin = await User.findById(req.user.id);
        if (!admin || !admin.clubName || event.club.name !== admin.clubName) {
            return res.status(403).json({ message: "Unauthorized: Cannot edit event of another club" });
        }

        const updateData = {
            ...req.body,
            pdfPath: req.file ? req.file.path : event.pdfPath
        };

        const updatedEvent = await Event.findByIdAndUpdate(req.params.eventId, updateData, { new: true });
        res.status(200).json({ message: "Event updated", event: updatedEvent });
    } catch (error) {
        res.status(500).json({ message: "Update error", error });
    }
});

module.exports = router; 