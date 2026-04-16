import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = () => {
    if (!name || !selectedEvent) {
      setMessage("⚠️ Please select event and enter name");
      setSuccess(false);
      return;
    }

    axios
      .post("http://localhost:8080/api/rsvp", {
        name: name,
        eventId: selectedEvent,
      })
      .then((res) => {
        setMessage("🎉 " + res.data);
        setSuccess(true);
        setName("");
        setSelectedEvent("");
      })
      .catch(() => {
        setMessage("❌ Something went wrong");
        setSuccess(false);
      });
  };

  return (
    <div style={styles.page}>
      <div style={styles.glassCard}>
        <h1 style={styles.title}>🎟️ RSVP System</h1>

        <label style={styles.label}>Select Event</label>
        <select
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
          style={styles.input}
        >
          <option value="">Choose an event</option>
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name}
            </option>
          ))}
        </select>

        <label style={styles.label}>Your Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSubmit} style={styles.button}>
          Submit RSVP
        </button>

        {message && (
          <div style={success ? styles.successBox : styles.errorBox}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial",
  },

  glassCard: {
    width: "380px",
    padding: "30px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    color: "white",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
  },

  label: {
    fontSize: "13px",
    marginTop: "10px",
    display: "block",
    opacity: 0.9,
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "5px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    fontSize: "14px",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(90deg, #ff6a00, #ee0979)",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },

  successBox: {
    marginTop: "15px",
    padding: "10px",
    background: "rgba(0,255,0,0.2)",
    borderRadius: "8px",
    textAlign: "center",
  },

  errorBox: {
    marginTop: "15px",
    padding: "10px",
    background: "rgba(255,0,0,0.2)",
    borderRadius: "8px",
    textAlign: "center",
  },
};

export default App;