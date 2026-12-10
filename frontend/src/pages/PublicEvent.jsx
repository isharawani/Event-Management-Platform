
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  CheckCircle,
  LoaderCircle
} from "lucide-react";
import api from "../services/api";
import "./PublicEvent.css";

function PublicEvent() {
  const { slug } = useParams();

  const [eventData, setEventData] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState("");
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const response = await api.get(`/public/events/${slug}`);
        setEventData(response.data);

        const tickets = response.data.tickets || [];
        if (tickets.length > 0) {
          setSelectedTicket(tickets[0]._id);
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load this event."
        );
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [slug]);

  const registrationForm = eventData?.registrationForm;
  const fields = [...(registrationForm?.fields || [])].sort(
    (a, b) => a.order - b.order
  );

  const handleAnswer = (fieldId, value) => {
    setAnswers((previous) => ({
      ...previous,
      [fieldId]: value
    }));
  };

  const handleCheckbox = (fieldId, option, checked) => {
    const current = answers[fieldId] || [];

    const updated = checked
      ? [...current, option]
      : current.filter((item) => item !== option);

    handleAnswer(fieldId, updated);
  };

  const renderField = (field) => {
    const commonProps = {
      id: field._id,
      required: field.isRequired,
      placeholder: field.placeholder || `Enter ${field.label}`,
      value: answers[field._id] || "",
      onChange: (e) => handleAnswer(field._id, e.target.value)
    };

    switch (field.fieldType) {
      case "shortText":
        return <input {...commonProps} type="text" />;

      case "email":
        return <input {...commonProps} type="email" />;

      case "phone":
        return <input {...commonProps} type="tel" />;

      case "number":
        return <input {...commonProps} type="number" />;

      case "date":
        return <input {...commonProps} type="date" />;

      case "longText":
        return (
          <textarea
            {...commonProps}
            rows="4"
          />
        );

      case "dropdown":
        return (
          <select {...commonProps}>
            <option value="">Select {field.label}</option>
            {(field.options || []).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case "radio":
        return (
          <div className="public-options">
            {(field.options || []).map((option) => (
              <label key={option}>
                <input
                  type="radio"
                  name={field._id}
                  value={option}
                  required={field.isRequired}
                  checked={answers[field._id] === option}
                  onChange={() => handleAnswer(field._id, option)}
                />
                {option}
              </label>
            ))}
          </div>
        );

      case "checkbox":
        return (
          <div className="public-options">
            {(field.options || []).map((option) => (
              <label key={option}>
                <input
                  type="checkbox"
                  checked={(answers[field._id] || []).includes(option)}
                  onChange={(e) =>
                    handleCheckbox(field._id, option, e.target.checked)
                  }
                />
                {option}
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!selectedTicket) {
      setError("Please select a ticket.");
      return;
    }

    const responses = fields.map((field) => ({
      fieldId: field._id,
      answer: answers[field._id] ?? ""
    }));

    setSubmitting(true);

    try {
      const response = await api.post(
        `/public/events/${slug}/register`,
        {
          ticketId: selectedTicket,
          responses
        }
      );

      setSuccess(response.data.participant);
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="public-state">
        <LoaderCircle className="loading-icon" />
        <p>Loading event...</p>
      </div>
    );
  }

  if (error && !eventData) {
    return (
      <div className="public-state">
        <h2>Event unavailable</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!eventData) return null;

  const { event, landingPage, tickets } = eventData;

  if (success) {
    return (
      <div className="public-page">
        <div className="success-card">
          <CheckCircle size={64} />
          <h1>Registration Successful!</h1>
          <p>Your registration has been confirmed.</p>

          <div className="confirmation-details">
            <p><strong>Name:</strong> {success.fullName}</p>
            <p><strong>Email:</strong> {success.email}</p>
            <p><strong>Ticket:</strong> {success.ticket}</p>
            <p><strong>Registration ID:</strong></p>
            <h3>{success.registrationId}</h3>
          </div>

          <p>Please save your registration ID for future reference.</p>
        </div>
      </div>
    );
  }

  const theme = landingPage.theme || {};

  return (
    <div
      className="public-page"
      style={{
        "--public-primary": theme.primaryColor || "#426B50",
        "--public-background": theme.backgroundColor || "#F1F4EC",
        fontFamily: theme.fontFamily || "Inter, sans-serif"
      }}
    >
      <header className="public-header">
        <div className="public-brand">EVENTORA</div>
        <span>Event Registration</span>
      </header>

      <main>
        <section
          className="public-hero"
          style={{
            backgroundImage: landingPage.bannerImage
              ? `linear-gradient(#0007,#0007), url("${landingPage.bannerImage}")`
              : undefined
          }}
        >
          <div className="public-hero-content">
            <span className="public-tag">
              {event.category || "EVENT"}
            </span>

            <h1>
              {landingPage.heading || event.eventName}
            </h1>

            <h2>{landingPage.subheading}</h2>

            <p>
              {landingPage.description || event.description}
            </p>

            <div className="public-event-meta">
              <span><CalendarDays size={18} /> {new Date(event.eventDate).toLocaleDateString()}</span>
              <span><Clock size={18} /> {event.startTime} - {event.endTime}</span>
              <span><MapPin size={18} /> {event.location}</span>
            </div>
          </div>
        </section>

        <div className="public-content">
          <div className="public-sections">
            {(landingPage.sections || [])
              .filter((section) => section.isVisible)
              .sort((a, b) => a.order - b.order)
              .map((section) => (
                <section className="public-section" key={section._id}>
                  <h2>{section.title || section.sectionType}</h2>

                  {section.content && <p>{section.content}</p>}

                  {section.image && (
                    <img
                      src={section.image}
                      alt={section.title || section.sectionType}
                    />
                  )}
                </section>
              ))}
          </div>

          <section className="public-registration" id="register">
            <div className="registration-heading">
              <span><Ticket size={19} /> JOIN THE EVENT</span>
              <h2>Register Now</h2>
              <p>
                Complete the form below to reserve your place.
              </p>
            </div>

            {tickets.length === 0 ? (
              <p>No tickets are currently available.</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3>Select Your Ticket</h3>

                <div className="public-ticket-list">
                  {tickets.map((ticket) => {
                    const available = ticket.quantity - ticket.sold;

                    return (
                      <label
                        key={ticket._id}
                        className={`public-ticket ${
                          selectedTicket === ticket._id ? "selected" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="ticket"
                          checked={selectedTicket === ticket._id}
                          disabled={
                            available <= 0 ||
                            new Date(ticket.registrationStart) > new Date() ||
                            new Date(ticket.registrationEnd) < new Date()
                          }
                          onChange={() => setSelectedTicket(ticket._id)}
                        />

                        <div>
                          <strong>{ticket.ticketName}</strong>
                          <p>{ticket.description}</p>
                          <small>
                            {Math.max(available, 0)} seats available
                          </small>
                        </div>

                        <strong>
                          {Number(ticket.price) === 0
                            ? "FREE"
                            : `₹${ticket.price}`}
                        </strong>
                      </label>
                    );
                  })}
                </div>

                <h3 className="form-section-heading">
                  {registrationForm?.formTitle || "Your Details"}
                </h3>

                {registrationForm?.description && (
                  <p>{registrationForm.description}</p>
                )}

                {fields.map((field) => (
                  <div className="public-field" key={field._id}>
                    <label htmlFor={field._id}>
                      {field.label}
                      {field.isRequired && <span> *</span>}
                    </label>

                    {renderField(field)}
                  </div>
                ))}

                {error && <p className="public-error">{error}</p>}

                <button
                  type="submit"
                  className="public-submit"
                  disabled={submitting || tickets.length === 0}
                >
                  {submitting ? "Submitting..." : "Complete Registration"}
                </button>
              </form>
            )}
          </section>
        </div>
      </main>

      <footer className="public-footer">
        Powered by Eventora
      </footer>
    </div>
  );
}

export default PublicEvent;
