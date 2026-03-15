const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendOTP = async (toEmail, otp) => {
    const mailOptions = {
        from: `"CampusPathway" <${process.env.EMAIL_USER}>`,
        to: toEmail,
        subject: 'CampusPathway OTP Verification',
        html: `
            <h2>CampusPathway OTP</h2>
            <p> Dear User, your OTP for CampusPathway portal  is : <b>${otp}</b></p>
            <p>This OTP is valid for 10 minutes. Do not share it with anyone.</p>
        `
    };

    return transporter.sendMail(mailOptions);
};

module.exports = sendOTP;