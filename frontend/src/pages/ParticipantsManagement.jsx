
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./ParticipantsManagement.css";

function ParticipantsManagement() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchParticipants = async () => {
      try {
        const response = await api.get(`/participants/${id}`);
        setParticipants(response.data.participants || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load participants."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchParticipants();
  }, [id]);

  if (loading) {
    return <div className="participants-page">Loading participants...</div>;
  }

  return (
    <div className="participants-page">
      <button onClick={() => navigate(`/events/${id}`)}>
        ← Back to Event
      </button>

      <h1>Manage Participants</h1>
      <button
  onClick={async () => {
    try {
      const response = await api.get(`/participants/${id}/export`, {
        responseType: "blob"
      });

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = url;
      link.download = "participants.csv";
      link.click();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert("Failed to export participants.");
    }
  }}
>
  Export CSV
</button>

      {error && <p className="error-message">{error}</p>}

      {!error && participants.length === 0 && (
        <p>No participants registered yet.</p>
      )}

      {participants.length > 0 && (
        <table className="participants-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Registration ID</th>
              <th>Ticket</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {participants.map((participant) => (
              <tr key={participant._id}>
                <td>{participant.fullName}</td>
                <td>{participant.email}</td>
                <td>{participant.registrationId}</td>
                <td>
                  {participant.ticket?.ticketName ||
                    participant.ticketName ||
                    "General Admission"}
                </td>
                <td>{participant.status || "Registered"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ParticipantsManagement;
