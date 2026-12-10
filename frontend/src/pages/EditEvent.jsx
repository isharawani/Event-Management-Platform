
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "./CreateEvent.css";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    eventName: "",
    description: "",
    category: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    location: "",
    eventType: "Offline",
    organizerName: "",
    contactEmail: "",
    status: "Draft"
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/events/${id}`);
        const event = response.data.event;

        setFormData({
          eventName: event.eventName || "",
          description: event.description || "",
          category: event.category || "",
          eventDate: event.eventDate
            ? event.eventDate.slice(0, 10)
            : "",
          startTime: event.startTime || "",
          endTime: event.endTime || "",
          location: event.location || "",
          eventType: event.eventType || "Offline",
          organizerName: event.organizerName || "",
          contactEmail: event.contactEmail || "",
          status: event.status || "Draft"
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load event."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await api.put(`/events/${id}`, formData);
      alert("Event updated successfully!");
      navigate("/events");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update event."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading event details...</p>;

  return (
    <div className="create-event-page">
      <main className="create-event-content">
        <div className="create-event-header">
          <div>
            <h1>Edit Event</h1>
            <p>Update your event information.</p>
          </div>
        </div>

        {error && <p className="error-message">{error}</p>}

        <form
          className="create-event-form"
          onSubmit={handleSubmit}
        >
          <h2 className="form-section-title">Event Information</h2>

          <div className="form-grid">
            <div className="form-group full-width">
              <label>Event Name</label>
              <input
                name="eventName"
                value={formData.eventName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <input
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Event Date</label>
              <input
                type="date"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Start Time</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>End Time</label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Event Type</label>
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
              >
                <option value="Offline">Offline</option>
                <option value="Online">Online</option>
              </select>
            </div>

            <div className="form-group">
              <label>Organizer Name</label>
              <input
                name="organizerName"
                value={formData.organizerName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Event Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
                <option value="Closed">Closed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="form-btn form-btn-secondary"
              onClick={() => navigate("/events")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="form-btn form-btn-primary"
              disabled={saving}
            >
              {saving ? "Saving..." : "Update Event"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default EditEvent;
