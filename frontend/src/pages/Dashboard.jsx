
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  LayoutDashboard,
  Calendar,
  Users,
  Settings,
  LogOut,
  Plus,
  TrendingUp,
  Clock,
  CheckCircle,
  Menu
} from "lucide-react";

import api from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const organization = JSON.parse(
    localStorage.getItem("organization") || "{}"
  );

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/dashboard");
        setStats(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("organization");
    navigate("/login");
  };

  const statCards = [
    {
      title: "Total Events",
      value: stats?.totalEvents ?? 0,
      icon: Calendar,
      color: "green"
    },
    {
      title: "Published Events",
      value: stats?.publishedEvents ?? 0,
      icon: CheckCircle,
      color: "blue"
    },
    {
      title: "Total Registrations",
      value: stats?.totalRegistrations ?? 0,
      icon: Users,
      color: "orange"
    },
    {
      title: "Upcoming Events",
      value: stats?.upcomingEvents?.length ?? 0,
      icon: Clock,
      color: "purple"
    }
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="dashboard-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="dashboard-logo">
          <CalendarDays size={25} />
          <span>EventFlow</span>
        </div>

        <div className="dashboard-org">
          <div className="dashboard-org-avatar">
            {organization.organizationName?.charAt(0) || "O"}
          </div>
          <div>
            <h4>{organization.organizationName || "Organization"}</h4>
            <p>Organization Account</p>
          </div>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="dashboard-nav">
          <Link to="/dashboard" className="active">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link to="/events">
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

        <button className="dashboard-logout" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <button
            className="dashboard-menu-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={22} />
          </button>

          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's what's happening with your events.</p>
          </div>

          <button
            className="dashboard-create-button"
            onClick={() => navigate("/events/create")}
          >
            <Plus size={18} />
            Create Event
          </button>
        </header>

        {error && (
          <div className="dashboard-error">
            {error}
          </div>
        )}

        <section className="dashboard-stats">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div className="dashboard-stat-card" key={card.title}>
                <div className={`dashboard-stat-icon ${card.color}`}>
                  <Icon size={22} />
                </div>

                <div>
                  <p>{card.title}</p>
                  <h2>{card.value}</h2>
                </div>

                <TrendingUp
                  size={18}
                  className="dashboard-stat-trend"
                />
              </div>
            );
          })}
        </section>

        <section className="dashboard-content-grid">
          <div className="dashboard-panel">
            <div className="dashboard-panel-header">
              <div>
                <h2>Upcoming Events</h2>
                <p>Your next scheduled events</p>
              </div>

              <Link to="/events">View all</Link>
            </div>

            {stats?.upcomingEvents?.length > 0 ? (
              <div className="dashboard-event-list">
                {stats.upcomingEvents.map((event) => (
                  <div className="dashboard-event-item" key={event._id}>
                    <div className="dashboard-event-date">
                      <span>
                        {new Date(event.eventDate).toLocaleDateString(
                          "en-IN",
                          { day: "2-digit" }
                        )}
                      </span>
                      <small>
                        {new Date(event.eventDate).toLocaleDateString(
                          "en-IN",
                          { month: "short" }
                        )}
                      </small>
                    </div>

                    <div className="dashboard-event-info">
                      <h3>{event.eventName}</h3>
                      <p>
                        {event.location} · {event.startTime}
                      </p>
                    </div>

                    <span className="dashboard-status published">
                      Published
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="dashboard-empty">
                <Calendar size={35} />
                <h3>No upcoming events</h3>
                <p>Create an event to see it here.</p>
              </div>
            )}
          </div>

          <div className="dashboard-panel">
            <div className="dashboard-panel-header">
              <div>
                <h2>Recent Registrations</h2>
                <p>Latest participant activity</p>
              </div>
            </div>

            {stats?.recentRegistrations?.length > 0 ? (
              <div className="dashboard-registration-list">
                {stats.recentRegistrations.map((participant) => (
                  <div
                    className="dashboard-registration-item"
                    key={participant._id}
                  >
                    <div className="dashboard-participant-avatar">
                      {participant.fullName?.charAt(0) || "P"}
                    </div>

                    <div className="dashboard-participant-info">
                      <h3>{participant.fullName}</h3>
                      <p>
                        {participant.event?.eventName ||
                          "Event registration"}
                      </p>
                    </div>

                    <span
                      className={`dashboard-status ${
                        participant.registrationStatus?.toLowerCase()
                      }`}
                    >
                      {participant.registrationStatus}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="dashboard-empty">
                <Users size={35} />
                <h3>No registrations yet</h3>
                <p>Participants will appear here.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
