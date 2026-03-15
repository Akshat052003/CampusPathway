const eventRegistrationTemplate = (name, eventTitle) => `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
    <h2 style="color:#2E86C1;">Hi ${name},</h2>
    <p>🎉 You have successfully registered for the event:</p>
    <h3 style="color:#117A65;">${eventTitle}</h3>
    <p>We're excited to have you with us! You’ll receive further updates on your registered email.</p>
    <br>
    <p>Keep exploring and learning on CampusPathway 🚀</p>
    <br>
    <p style="color:gray;">Regards,<br/>Team CampusPathway</p>
  </div>
`;

module.exports = eventRegistrationTemplate;
