import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const EventContext = createContext();

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within EventProvider');
  }
  return context;
};

export const EventProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load events when user changes
  useEffect(() => {
    if (currentUser) {
      loadEvents();
    } else {
      setEvents([]);
      setLoading(false);
    }
  }, [currentUser]);

  const loadEvents = () => {
    if (!currentUser) return;
    
    const storedEvents = localStorage.getItem(`events_${currentUser.username}`);
    if (storedEvents) {
      const parsedEvents = JSON.parse(storedEvents);
      // Sort events by date and time
      const sortedEvents = parsedEvents.sort((a, b) => a.timestamp - b.timestamp);
      setEvents(sortedEvents);
    } else {
      setEvents([]);
    }
    setLoading(false);
  };

  const saveEvents = (newEvents) => {
    if (!currentUser) return;
    localStorage.setItem(`events_${currentUser.username}`, JSON.stringify(newEvents));
    setEvents(newEvents.sort((a, b) => a.timestamp - b.timestamp));
  };

  const addEvent = (eventData) => {
    const timestamp = new Date(`${eventData.date}T${eventData.time}`).getTime();
    const newEvent = {
      id: Date.now(),
      ...eventData,
      timestamp,
      createdAt: new Date().toISOString()
    };
    
    const updatedEvents = [...events, newEvent];
    saveEvents(updatedEvents);
    return newEvent;
  };

  const updateEvent = (eventId, updatedData) => {
    const timestamp = new Date(`${updatedData.date}T${updatedData.time}`).getTime();
    const updatedEvents = events.map(event => 
      event.id === eventId 
        ? { ...event, ...updatedData, timestamp }
        : event
    );
    saveEvents(updatedEvents);
  };

  const deleteEvent = (eventId) => {
    const updatedEvents = events.filter(event => event.id !== eventId);
    saveEvents(updatedEvents);
  };

  const getUpcomingEvents = () => {
    const now = new Date().getTime();
    return events.filter(event => event.timestamp >= now);
  };

  const value = {
    events,
    loading,
    addEvent,
    updateEvent,
    deleteEvent,
    getUpcomingEvents
  };

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  );
};