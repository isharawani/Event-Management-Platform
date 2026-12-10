
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays } from "lucide-react";
import api from "../services/api";
import "./CreateEvent.css";

function CreateEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    eventName: "",
    description: "",
    category: "Technology",
    eventDate: "",
    startTime: "",
    endTime: "",
    location: "",
    eventType: "Offline",
    organizerName: "",
    contactEmail: "",
    status: "Draft",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.eventDate < new Date().toISOString().split("T")[0]) {
      setError("Please choose a future event date.");
      return;
    }

    if (formData.startTime >= formData.endTime) {
      setError("End time must be later than start time.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/events", formData);

      alert(response.data.message || "Event created successfully!");
      navigate("/events");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create event. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-event-page">
      <aside className="create-event-sidebar">
        <div className="create-event-brand">
          <CalendarDays size={28} />
          <span>EventSphere</span>
        </div>

        <nav className="create-event-nav">
          <button onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>

          <button
            className="active"
            onClick={() => navigate("/events")}
          >
            My Events
          </button>
        </nav>
      </aside>

      <main className="create-event-main">
        <button
          className="create-event-back"
          onClick={() => navigate("/events")}
        >
          <ArrowLeft size={18} />
          Back to Events
        </button>

        <div className="create-event-heading">
          <h1>Create New Event</h1>
          <p>Fill in the details to create your event.</p>
        </div>

        <form className="create-event-form" onSubmit={handleSubmit}>
          <section className="create-event-section">
            <h2>Basic Information</h2>

            <label>
              Event Name *
              <input
                type="text"
                name="eventName"
                value={formData.eventName}
                onChange={handleChange}
                placeholder="e.g. Web Development Bootcamp"
                required
              />
            </label>

            <label>
              Description *
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your event..."
                rows="4"
                required
              />
            </label>

            <label>
              Category *
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option>Technology</option>
                <option>Education</option>
                <option>Business</option>
                <option>Workshop</option>
                <option>Conference</option>
                <option>Entertainment</option>
                <option>Other</option>
              </select>
            </label>
          </section>

          <section className="create-event-section">
            <h2>Date and Time</h2>

            <div className="create-event-grid">
              <label>
                Event Date *
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </label>

              <label>
                Start Time *
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                End Time *
                <input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
          </section>

          <section className="create-event-section">
            <h2>Location and Organizer</h2>

            <label>
              Event Type *
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                required
              >
                <option value="Offline">Offline</option>
                <option value="Online">Online</option>
              </select>
            </label>

            <label>
              Location / Meeting Link *
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter venue or online meeting link"
                required
              />
            </label>

            <div className="create-event-grid">
              <label>
                Organizer Name *
                <input
                  type="text"
                  name="organizerName"
                  value={formData.organizerName}
                  onChange={handleChange}
                  placeholder="Organizer name"
                  required
                />
              </label>

              <label>
                Contact Email *
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  placeholder="contact@example.com"
                  required
                />
              </label>
            </div>
          </section>

          <section className="create-event-section">
            <h2>Publishing</h2>

            <label>
              Event Status
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Draft">Save as Draft</option>
                <option value="Published">Publish Event</option>
              </select>
            </label>
          </section>

          {error && <p className="create-event-error">{error}</p>}

          <div className="create-event-actions">
            <button
              type="button"
              className="create-event-cancel"
              onClick={() => navigate("/events")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="create-event-submit"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Event"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default CreateEvent;
