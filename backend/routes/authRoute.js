const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const { authMiddleware, adminMiddleware } = require('../middlewares/authMiddleware');
const allowedClubs = require('../utils/allowedClubs')
const sendOTP = require('../utils/sendOTP')
const sendMail = require('../utils/sendMail')
const newUserRegistrationTemplate = require('../templates/newUserRegistration')
const generateOTP = require('../utils/generateOTP');
const forgotPasswordTemplate = require('../templates/forgotPassword');
const upload = require('../middlewares/profilePhotoUpload')
const clubLogoUpload = require('../middlewares/clubLogoUpload')


const router = express.Router();
const cookieParser = require('cookie-parser');
router.use(cookieParser());

// Student Registration
router.post("/register/student/init", async (req, res) => {
    const { email } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const otp = generateOTP();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        await User.findOneAndUpdate(
            { email },
            {
                email,
                name: 'temp',
                role: 'student',
                otp,
                otpExpiry
            },
            { upsert: true, new: true }
        );

        await sendOTP(email, otp);

        res.status(200).json({ message: "OTP sent to student email" });
    } catch (error) {
        console.error("OTP Send Error:", error);
        res.status(500).json({ message: "Error sending OTP", error });
    }
});
router.post("/register/student/verify", upload.single('profilePhoto'), async (req, res) => {
    const {
        name, email, password, confirmPassword,
        mobileNo, course, branch, year,
        rollNo, admissionYear, passingOutYear,
        otp
    } = req.body;

    const allowedYears = ["1", "2", "3", "4"];

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Student not found" });
        }

        if (user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        if (user.otpExpiry < new Date()) {
            return res.status(400).json({ message: "OTP expired" });
        }

        if (!allowedYears.includes(year)) {
            return res.status(400).json({ message: "Invalid year selected" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;
        if (!strongPasswordRegex.test(password)) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user.name = name;
        user.password = hashedPassword;
        user.mobileNo = mobileNo;
        user.course = course;
        user.branch = branch;
        user.year = year;
        user.rollNo = rollNo;
        user.admissionYear = admissionYear;
        user.passingOutYear = passingOutYear;
        user.profilePhoto = req.file?.filename || undefined; // Save uploaded photo filename
        user.otp = undefined;
        user.otpExpiry = undefined;

        await user.save();

        await sendMail(
            user.email,
            "New user successfully registered",
            newUserRegistrationTemplate(user.name)
        );

        res.status(200).json({ message: "Student registered successfully" });

    } catch (error) {
        console.error("Error in student registration:", error);
        res.status(500).json({ message: "Error registering student", error });
    }
});



// Admin Registration
router.post("/register/admin/init", async (req, res) => {
    const { clubName, email } = req.body;

    try {
        // ✅ Validate clubName-email pair
        const isAllowed = allowedClubs.some(
            (club) => club.clubName === clubName && club.email === email
        );

        if (!isAllowed) {
            return res.status(403).json({
                message: "Invalid club name or email. Please use the official credentials."
            });
        }

        // ⛔ Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Admin already exists" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        await User.findOneAndUpdate(
            { email },
            {
                clubName,
                email,
                role: 'admin',
                name:clubName,
                otp,
                otpExpiry
            },
            { upsert: true, new: true }
        );

        await sendOTP(email, otp);

        res.status(200).json({ message: "OTP sent to club email" });

    } catch (error) {
        console.error("OTP Send Error:", error);
        res.status(500).json({ message: "Error sending OTP", error });
    }
});


router.post("/register/admin/verify", clubLogoUpload.single("clubLogo"), async (req, res) => {
  const { email, otp, password, confirmPassword } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Admin not found" });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpiry < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;
    if (!strongPasswordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must include uppercase, lowercase, number, special character, and be at least 8 characters long",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.otp = undefined;
    user.otpExpiry = undefined;

    // ✅ FIX: Add this line
    user.name = user.clubName;

    if (req.file) {
      user.clubLogo = req.file.filename;
    }

    await user.save();

    res.status(200).json({ message: "Admin registered successfully" });
  } catch (error) {
    console.error("Admin Registration Error:", error);
    res.status(500).json({ message: "Error verifying admin registration", error });
  }
});

// User Login (Admin or Student)
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email, role: 'student' }); // 🔒 Only allow student
        if (!user) {
            return res.status(404).json({ message: 'Student not found' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: '1h',
        });

        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict'
        });

        res.status(200).json({ message: 'Student login successful', token });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
});
router.post('/login/admin/init', async (req, res) => {
    const { email, password, clubName } = req.body;

    try {
        const admin = await User.findOne({ email, role: 'admin' });
        if (!admin) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        if (admin.clubName !== clubName) {
            return res.status(400).json({ message: 'Club name does not match with this email' });
        }

        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        // Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        admin.otp = otp;
        admin.otpExpiry = otpExpiry;
        await admin.save();

        await sendOTP(email, otp);

        res.status(200).json({ message: 'OTP sent to admin email' });
    } catch (error) {
        console.error('Login OTP Error:', error);
        res.status(500).json({ message: 'Error sending OTP', error });
    }
});

router.post('/login/admin/verify', async (req, res) => {
    const { email, otp } = req.body;

    try {
        const user = await User.findOne({ email, role: 'admin' });
        if (!user) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        // Check OTP match
        if (user.otp !== otp) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        // Check OTP expiry
        if (user.otpExpiry < new Date()) {
            return res.status(400).json({ message: 'OTP expired' });
        }

        // OTP is valid → Login admin
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: '1h',
        });

        // Clear OTP after successful login
        user.otp = undefined;
        user.otpExpiry = undefined;
        await user.save();

        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict'
        });

        res.status(200).json({ message: "Admin login successful", token });
    } catch (error) {
        res.status(500).json({ message: "Error during OTP verification", error });
    }
});

// Logout
router.get('/logout', (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict'
        }).status(200).json({ message: "User logged out successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error logging out", error });
    }
});

// Refetch User
router.get('/refetch', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Error fetching user", error });
    }
});
router.post("/forgot-password/send-otp", async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        const otp = generateOTP();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        user.otp = otp;
        user.otpExpiry = otpExpiry;
        await user.save();

        await sendMail(email, "CampusPathway Password Reset OTP", forgotPasswordTemplate(user.name || "User", otp));
        res.status(200).json({ message: "OTP sent to your email address" });
    } catch (error) {
        console.error("Error sending forgot password OTP:", error);
        res.status(500).json({ message: "Failed to send OTP", error });
    }
});
router.post("/forgot-password/reset", async (req, res) => {
    const { email, otp, newPassword } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        if (user.otpExpiry < new Date()) {
            return res.status(400).json({ message: "OTP has expired" });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        user.otp = undefined;
        user.otpExpiry = undefined;

        await user.save();
        res.status(200).json({ message: "Password reset successful" });
    } catch (error) {
        res.status(500).json({ message: "Failed to reset password", error });
    }
});



// Dashboards
router.get('/admin/dashboard', authMiddleware, adminMiddleware, (req, res) => {
    res.status(200).json({ message: "Welcome to Admin Dashboard!" });
});

router.get('/student/dashboard', authMiddleware, (req, res) => {
    res.status(200).json({ message: `Welcome, ${req.user.role}!` });
});

module.exports = router;
