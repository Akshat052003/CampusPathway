const newUserRegistrationTemplate = (name) => `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
    <h2 style="color:#2E86C1;">Welcome to CampusPathway, ${name}!</h2>
    <p>🎉 Your account has been successfully created.</p>
    <p>Explore events, clubs, and placement opportunities tailored just for you.</p>
    <br>
    <p style="color:gray;">Regards,<br/>Team CampusPathway</p>
  </div>
`;

module.exports = newUserRegistrationTemplate;