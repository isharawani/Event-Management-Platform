
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CalendarDays, Clock, MapPin, User, Mail, Pencil, Globe } from "lucide-react";
import api from "../services/api";
import "./EventDetails.css";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/events/${id}`);
        setEvent(response.data.event);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load event details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) return <p className="details-message">Loading event...</p>;

  if (error) return <p className="details-error">{error}</p>;

  if (!event) return <p className="details-message">Event not found.</p>;

  return (
    <div className="event-details-page">
      <main className="event-details-content">
        <button
          className="back-button"
          onClick={() => navigate("/events")}
        >
          ← Back to Events
        </button>

        <div className="details-header">
          <div>
            <span className={`event-status ${event.status?.toLowerCase()}`}>
              {event.status}
            </span>
            <h1>{event.eventName}</h1>
            <p>{event.category}</p>
          </div>

          <button
            className="edit-details-button"
            onClick={() => navigate(`/events/edit/${event._id}`)}
          >
            <Pencil size={16} /> Edit Event
          </button>
        </div>

        <section className="details-card">
          <h2>About This Event</h2>
          <p>{event.description}</p>

          <div className="event-info-grid">
            <div className="event-info-item">
              <CalendarDays />
              <div>
                <small>Event Date</small>
                <strong>
                  {new Date(event.eventDate).toLocaleDateString("en-IN")}
                </strong>
              </div>
            </div>

            <div className="event-info-item">
              <Clock />
              <div>
                <small>Event Time</small>
                <strong>{event.startTime} - {event.endTime}</strong>
              </div>
            </div>

            <div className="event-info-item">
              <MapPin />
              <div>
                <small>Location</small>
                <strong>{event.location}</strong>
              </div>
            </div>

            <div className="event-info-item">
              <Globe />
              <div>
                <small>Event Type</small>
                <strong>{event.eventType}</strong>
              </div>
            </div>

            <div className="event-info-item">
              <User />
              <div>
                <small>Organizer</small>
                <strong>{event.organizerName}</strong>
              </div>
            </div>

            <div className="event-info-item">
              <Mail />
              <div>
                <small>Contact Email</small>
                <strong>{event.contactEmail}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="details-card">
          <h2>Manage Your Event</h2>

          <div className="management-grid">
            <button onClick={() => navigate(`/events/${id}/landing-page`)}>
              Landing Page Builder
            </button>

            <button onClick={() => navigate(`/events/${id}/registration-form`)}>
              Registration Form
            </button>

            <button onClick={() => navigate(`/events/${id}/tickets`)}>
              Manage Tickets
            </button>

            <button onClick={() => navigate(`/events/${id}/participants`)}>
              Manage Participants
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default EventDetails;
