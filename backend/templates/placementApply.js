const placementApplicationTemplate = (name, companyName, jobTitle) => `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
    <h2 style="color:#2E86C1;">Hi ${name},</h2>
    <p>📄 You’ve successfully applied for:</p>
    <h3 style="color:#117A65;">${jobTitle} at ${companyName}</h3>
    <p>You will receive updates from our T&P Cell soon.</p>
    <br>
    <p style="color:gray;">All the best!<br/>Team CampusPathway</p>
  </div>
`;
