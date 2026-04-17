const Help = () => {
  return (
    <div className="container py-4">
      <h1 className="mb-4">Help & Guidance</h1>
      
      <div className="help-section">
        <h3><i className="bi bi-person-plus"></i> Creating an Account</h3>
        <p>To get started with Event Planner, you need to create an account:</p>
        <ul>
          <li>Click on the "Register" link in the navigation bar</li>
          <li>Fill in your name, email address, username, and password</li>
          <li>All fields are required - make sure to provide valid information</li>
          <li>Your email must be in a valid format (e.g., name@example.com)</li>
          <li>Click "Register" to create your account</li>
        </ul>
      </div>

      <div className="help-section">
        <h3><i className="bi bi-box-arrow-in-right"></i> Logging In</h3>
        <p>Once you have an account, you can log in:</p>
        <ul>
          <li>Click on the "Login" link in the navigation bar</li>
          <li>Enter your username and password</li>
          <li>Click "Login" to access your dashboard</li>
        </ul>
      </div>

      <div className="help-section">
        <h3><i className="bi bi-calendar-plus"></i> Creating Events</h3>
        <p>To add a new event to your dashboard:</p>
        <ul>
          <li>Navigate to the "Add Event" page using the navigation menu</li>
          <li>Fill in all event details: name, date, time, location, and description</li>
          <li>All fields are required for a complete event</li>
          <li>Click "Add Event" to save it to your dashboard</li>
        </ul>
      </div>

      <div className="help-section">
        <h3><i className="bi bi-pencil-square"></i> Managing Events</h3>
        <p>From your dashboard, you can manage your events:</p>
        <ul>
          <li><strong>View Events:</strong> Your dashboard shows all upcoming events in a card layout</li>
          <li><strong>Edit Events:</strong> Click the "Edit" button on any event card to modify its details</li>
          <li><strong>Delete Events:</strong> Click the "Delete" button to remove an event (confirmation required)</li>
          <li><strong>Updates:</strong> Any changes you make are immediately saved and reflected on your dashboard</li>
        </ul>
      </div>

      <div className="help-section">
        <h3><i className="bi bi-lightbulb"></i> Tips for Effective Event Organization</h3>
        <ul>
          <li><strong>Plan Ahead:</strong> Add events as soon as you schedule them to avoid conflicts</li>
          <li><strong>Use Descriptive Names:</strong> Clear event names help you quickly identify important activities</li>
          <li><strong>Include Locations:</strong> Always add location details to avoid last-minute confusion</li>
          <li><strong>Write Detailed Descriptions:</strong> Include preparation notes, items to bring, or special instructions</li>
          <li><strong>Regular Reviews:</strong> Check your dashboard daily to stay on top of upcoming commitments</li>
          <li><strong>Keep It Updated:</strong> Delete cancelled events and update changed ones to maintain accuracy</li>
        </ul>
      </div>

      <div className="help-section">
        <h3><i className="bi bi-question-circle"></i> Need More Help?</h3>
        <p>If you encounter any issues or have questions:</p>
        <ul>
          <li>Make sure you're logged in to access your events</li>
          <li>Check that all form fields are filled correctly when adding/editing events</li>
          <li>Remember that your events are saved locally in your browser</li>
          <li>Clear browser cache if you experience any display issues</li>
        </ul>
      </div>
    </div>
  );
};

export default Help;