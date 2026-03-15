const eventCreationTemplate = ( eventTitle, eventDate) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ccc; padding: 20px; border-radius: 8px;">
    <h2 style="color: #2E86C1;">Hello Admin,</h2>
    <p>✅ Your event has been <strong>successfully created</strong> on <strong>CampusPathway</strong>.</p>
    <h3 style="color: #117A65;">Event: ${eventTitle}</h3>
    <p><strong>Date:</strong> ${eventDate}</p>
    <p>Students can now view and register for this event. Make sure to promote it to get maximum participation!</p>
    <br/>
    <p>Thanks for contributing to your club's engagement 🎉</p>
    <br/>
    <p style="color: gray;">Regards,<br/>Team CampusPathway</p>
  </div>
`;

module.exports = eventCreationTemplate;
