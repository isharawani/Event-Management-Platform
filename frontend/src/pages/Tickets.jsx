import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Plus, Ticket, Trash2, Edit, ArrowLeft } from "lucide-react";
import api from "../services/api";
import "./Tickets.css";

function Tickets() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

const [formData, setFormData] = useState({
  ticketName: "",
  description: "",
  price: 0,
  quantity: 100,
  registrationStart: "",
  registrationEnd: ""
});

  const loadTickets = async () => {
    try {
      const response = await api.get(`/tickets/${id}`);
      setTickets(response.data.tickets || []);
    } catch (error) {
      console.error("Error loading tickets:", error);
      alert(error.response?.data?.message || "Failed to load tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

const resetForm = () => {
  setFormData({
    ticketName: "",
    description: "",
    price: 0,
    quantity: 100,
    registrationStart: "",
    registrationEnd: ""
  });

  setEditingId(null);
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.ticketName.trim()) {
      alert("Please enter a ticket name.");
      return;
    }

    if (Number(formData.price) < 0 || Number(formData.quantity) < 1) {
      alert("Enter a valid price and quantity.");
      return;
    }
if (!formData.registrationStart || !formData.registrationEnd) {
  alert("Please select registration start and end dates.");
  return;
}

if (
  new Date(formData.registrationEnd) <=
  new Date(formData.registrationStart)
) {
  alert("Registration end date must be after the start date.");
  return;
}

    const payload = {
      ticketName: formData.ticketName.trim(),
      description: formData.description,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      registrationStart: new Date(formData.registrationStart).toISOString(),
      registrationEnd: new Date(formData.registrationEnd).toISOString()
    };

    try {
      if (editingId) {
        await api.put(`/tickets/single/${editingId}`, payload);
        alert("Ticket updated successfully!");
      } else {
        await api.post(`/tickets/${id}`, payload);
        alert("Ticket created successfully!");
      }

      resetForm();
      loadTickets();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save ticket.");
    }
  };

  const handleEdit = (ticket) => {
    setEditingId(ticket._id);
    setFormData({
      ticketName: ticket.ticketName || "",
      description: ticket.description || "",
      price: ticket.price ?? 0,
      quantity: ticket.quantity ?? 100,
      registrationStart: ticket.registrationStart
        ? new Date(ticket.registrationStart).toISOString().slice(0, 16)
        : "",
      registrationEnd: ticket.registrationEnd
        ? new Date(ticket.registrationEnd).toISOString().slice(0, 16)
        : ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (ticketId) => {
    if (!window.confirm("Are you sure you want to delete this ticket?")) {
      return;
    }

    try {
      await api.delete(`/tickets/single/${ticketId}`);
      alert("Ticket deleted successfully!");
      loadTickets();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete ticket.");
    }
  };

  return (
    <div className="tickets-page">
      <header className="tickets-header">
        <button
          className="ticket-back-btn"
          onClick={() => navigate(`/events/${id}`)}
        >
          <ArrowLeft size={18} /> Back to Event
        </button>

        <div>
          <h1>Ticket Management</h1>
          <p>Create and manage ticket categories for your event.</p>
        </div>
      </header>

      <div className="tickets-layout">
        <section className="ticket-form-card">
          <h2>
            <Plus size={20} />
            {editingId ? "Edit Ticket" : "Create Ticket"}
          </h2>

          <form onSubmit={handleSubmit}>
            <label>Ticket Name</label>
            <input
              name="ticketName"
              value={formData.ticketName}
              onChange={handleChange}
              placeholder="e.g. General Admission"
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe this ticket category"
              rows="3"
            />
            <label>Registration Start Date</label>
           <input
             type="datetime-local"
             name="registrationStart"
             value={formData.registrationStart}
             onChange={handleChange}
             required
           />

           <label>Registration End Date</label>
           <input
             type="datetime-local"
             name="registrationEnd"
             value={formData.registrationEnd}
             onChange={handleChange}
             required
           />           

            <label>Ticket Price (₹)</label>
            <input
              type="number"
              name="price"
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
            />

            <label>Total Quantity</label>
            <input
              type="number"
              name="quantity"
              min="1"
              value={formData.quantity}
              onChange={handleChange}
              required
            />

            <div className="ticket-form-actions">
              <button type="submit" className="ticket-primary-btn">
                {editingId ? "Update Ticket" : "Create Ticket"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="ticket-cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="ticket-list-section">
          <div className="ticket-list-heading">
            <div>
              <h2>Ticket Categories</h2>
              <p>{tickets.length} ticket categories</p>
            </div>
            <Ticket size={28} />
          </div>

          {loading ? (
            <p>Loading tickets...</p>
          ) : tickets.length === 0 ? (
            <div className="ticket-empty">
              <Ticket size={38} />
              <h3>No tickets created yet</h3>
              <p>Create your first ticket category.</p>
            </div>
          ) : (
            <div className="ticket-cards">
              {tickets.map((ticket) => (
                <article className="ticket-card" key={ticket._id}>
                  <div className="ticket-card-top">
                    <div>
                      <h3>{ticket.ticketName}</h3>
                      <p>{ticket.description || "No description"}</p>
                    </div>
                    <span className="ticket-price">
                      {Number(ticket.price) === 0
                        ? "FREE"
                        : `₹${ticket.price}`}
                    </span>
                  </div>

                  <div className="ticket-quantity">
                    <span>Total: {ticket.quantity}</span>
                    <span>Sold: {ticket.sold}</span>
                    <span>
                      Available:{" "}
                      {Math.max(0, ticket.quantity - ticket.sold)}
                    </span>
                  </div>

                  <div className="ticket-card-actions">
                    <button onClick={() => handleEdit(ticket)}>
                      <Edit size={16} /> Edit
                    </button>
                    <button
                      className="ticket-delete-btn"
                      onClick={() => handleDelete(ticket._id)}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Tickets;
