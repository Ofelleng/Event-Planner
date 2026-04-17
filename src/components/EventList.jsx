import { useState } from 'react';
import EditEventModal from './EditEventModal';
import { useEvents } from '../contexts/EventContext';

const EventList = ({ events }) => {
  const { deleteEvent } = useEvents();
  const [editingEvent, setEditingEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowModal(true);
  };

  const handleDelete = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      deleteEvent(eventId);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (events.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-calendar-x" style={{ fontSize: '3rem', color: '#6c757d' }}></i>
        <h3 className="mt-3 text-muted">No upcoming events</h3>
        <p className="text-muted">Click "Add Event" to create your first event!</p>
      </div>
    );
  }

  return (
    <>
      <div className="row">
        {events.map(event => (
          <div key={event.id} className="col-md-6 col-lg-4 mb-4">
            <div className="card event-card h-100">
              <div className="card-body">
                <h5 className="card-title">{event.eventName}</h5>
                <div className="card-text">
                  <p className="mb-1">
                    <i className="bi bi-calendar-date"></i> {formatDate(event.date)}
                  </p>
                  <p className="mb-1">
                    <i className="bi bi-clock"></i> {formatTime(event.time)}
                  </p>
                  <p className="mb-1">
                    <i className="bi bi-geo-alt"></i> {event.location}
                  </p>
                  <p className="mb-1">
                    <i className="bi bi-info-circle"></i> {event.description}
                  </p>
                </div>
              </div>
              <div className="card-footer bg-transparent">
                <button 
                  className="btn btn-sm btn-primary btn-edit"
                  onClick={() => handleEdit(event)}
                >
                  <i className="bi bi-pencil"></i> Edit
                </button>
                <button 
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(event.id)}
                >
                  <i className="bi bi-trash"></i> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <EditEventModal 
        show={showModal}
        onHide={() => setShowModal(false)}
        event={editingEvent}
      />
    </>
  ); 
};

export default EventList;