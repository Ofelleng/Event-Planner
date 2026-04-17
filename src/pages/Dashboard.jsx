import { useEffect } from 'react';
import { useEvents } from '../contexts/EventContext';
import EventList from '../components/EventList';

const Dashboard = () => {
  const { getUpcomingEvents, loading } = useEvents();
  const upcomingEvents = getUpcomingEvents();

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading events...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>My Dashboard</h1>
        <div className="badge bg-primary fs-6">
          {upcomingEvents.length} Upcoming Event{upcomingEvents.length !== 1 ? 's' : ''}
        </div>
      </div>
      
      <EventList events={upcomingEvents} />
    </div>
  );
};

export default Dashboard;