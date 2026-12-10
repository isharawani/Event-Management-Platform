
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  CalendarDays,
  Search,
  Plus,
  MapPin,
  Clock,
  Pencil,
  Trash2,
  Eye,
  LayoutDashboard,
  Calendar,
  Users,
  Settings,
  LogOut,
  Menu
} from "lucide-react";

import api from "../services/api";
import "./Events.css";

function Events() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const organization = JSON.parse(
    localStorage.getItem("organization") || "{}"
  );

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await api.get("/events");
      setEvents(response.data.events || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load events."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (eventId, eventName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${eventName}"?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/events/${eventId}`);

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event._id !== eventId)
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to delete event."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("organization");
    navigate("/login");
  };

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.eventName?.toLowerCase().includes(search.toLowerCase()) ||
      event.category?.toLowerCase().includes(search.toLowerCase()) ||
      event.location?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || event.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="events-layout">
      <aside className={`events-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="events-logo">
          <CalendarDays size={25} />
          <span>EventFlow</span>
        </div>

        <div className="events-org">
          <div className="events-org-avatar">
            {organization.organizationName?.charAt(0) || "O"}
          </div>
          <div>
            <h4>{organization.organizationName || "Organization"}</h4>
            <p>Organization Account</p>
          </div>
        </div>

        <p className="events-sidebar-label">WORKSPACE</p>

        <nav className="events-nav">
          <Link to="/dashboard">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link to="/events" className="active">
            <Calendar size={19} />
            My Events
          </Link>

          <Link to="/participants">
            <Users size={19} />
            Participants
          </Link>

          <Link to="/settings">
            <Settings size={19} />
            Settings
          </Link>
        </nav>

        <button className="events-logout" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="events-main">
        <header className="events-header">
          <button
            className="events-menu-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={22} />
          </button>

          <div>
            <h1>My Events</h1>
            <p>Manage, organize and track all your events.</p>
          </div>

          <button
            className="events-create-button"
            onClick={() => navigate("/events/create")}
          >
            <Plus size={18} />
            Create Event
          </button>
        </header>

        {error && <div className="events-error">{error}</div>}

        <section className="events-toolbar">
          <div className="events-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by event, category or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Closed">Closed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </section>

        <div className="events-results">
          <span>
            Showing <strong>{filteredEvents.length}</strong> events
          </span>
        </div>

        {loading ? (
          <div className="events-loading">
            <div className="events-spinner"></div>
            <p>Loading events...</p>
          </div>
        ) : filteredEvents.length > 0 ? (
          <section className="events-grid">
            {filteredEvents.map((event) => (
              <article className="event-card" key={event._id}>
                <div className="event-card-banner">
                  <div className="event-card-category">
                    {event.category}
                  </div>

                  <span
                    className={`event-card-status ${event.status?.toLowerCase()}`}
                  >
                    {event.status}
                  </span>

                  <div className="event-card-banner-icon">
                    <CalendarDays size={36} />
                  </div>
                </div>

                <div className="event-card-content">
                  <h2>{event.eventName}</h2>

                  <p className="event-card-description">
                    {event.description}
                  </p>

                  <div className="event-card-details">
                    <div>
                      <Calendar size={16} />
                      {new Date(event.eventDate).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric"
                        }
                      )}
                    </div>

                    <div>
                      <Clock size={16} />
                      {event.startTime} - {event.endTime}
                    </div>

                    <div>
                      <MapPin size={16} />
                      {event.location}
                    </div>
                  </div>

                  <div className="event-card-actions">
                    <button
                      className="event-view-button"
                      onClick={() => navigate(`/events/${event._id}`)}
                    >
                      <Eye size={16} />
                      View
                    </button>

                    <button
                      className="event-edit-button"
                      onClick={() =>
                        navigate(`/events/edit/${event._id}`)
                      }
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      className="event-delete-button"
                      onClick={() =>
                        handleDelete(event._id, event.eventName)
                      }
                      title="Delete event"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="events-empty">
            <CalendarDays size={45} />
            <h2>No events found</h2>
            <p>
              {search || statusFilter !== "All"
                ? "Try changing your search or filter."
                : "Create your first event to get started."}
            </p>

            {!search && statusFilter === "All" && (
              <button
                className="events-create-button"
                onClick={() => navigate("/events/create")}
              >
                <Plus size={18} />
                Create Event
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default Events;
