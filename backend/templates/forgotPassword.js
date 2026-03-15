const forgotPasswordTemplate = (name, otp) => `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
    <h2 style="color:#C0392B;">Hi ${name},</h2>
    <p>We received a request to reset your password.</p>
    <p>Your OTP for resetting your CampusPathway password is:</p>
    <h3 style="color:#117A65;">${otp}</h3>
    <p>This OTP is valid for 10 minutes. Do not share it with anyone.</p>
    <br>
    <p>If you did not request a password reset, please ignore this email.</p>
    <br>
    <p style="color:gray;">Regards,<br/>Team CampusPathway</p>
  </div>
`;

module.exports = forgotPasswordTemplate;
