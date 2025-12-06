import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/EventListPage.css";

function EventListPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.log("Error fetching events:", err));
  }, []);

  return (
    <div className="event-page-container">
      <h2 className="event-title">Upcoming Events</h2>

      <div className="event-grid">
        {events.map((event) => (
          <div className="event-card" key={event._id}>
            <h3>{event.title}</h3>
            <p className="event-description">{event.description}</p>

            <p>
              <b>Date:</b> {new Date(event.date).toLocaleDateString()}
            </p>

            <Link to={`/events/${event._id}`} className="event-link">
              View & Register
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventListPage;
