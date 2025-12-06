import { useState } from "react";

function AdminEventCreatePage() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    capacity: ""
  });

  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        setMessage("Event created successfully!");
        setForm({
          title: "",
          description: "",
          date: "",
          location: "",
          capacity: ""
        });
      })
      .catch(() => setMessage("Error creating event."));
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Create New Event</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: "300px"
        }}
      >
        <input
          type="text"
          placeholder="Event Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          style={{ marginBottom: "8px", padding: "8px" }}
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
          style={{ marginBottom: "8px", padding: "8px", height: "70px" }}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
          style={{ marginBottom: "8px", padding: "8px" }}
        />

        <input
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          required
          style={{ marginBottom: "8px", padding: "8px" }}
        />

        <input
          type="number"
          placeholder="Capacity"
          value={form.capacity}
          onChange={(e) => setForm({ ...form, capacity: e.target.value })}
          required
          style={{ marginBottom: "8px", padding: "8px" }}
        />

        <button
          type="submit"
          style={{
            padding: "10px",
            background: "#28a745",
            border: "none",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Create Event
        </button>

        {message && (
          <p style={{ marginTop: "10px", fontWeight: "bold" }}>{message}</p>
        )}
      </form>
    </div>
  );
}

export default AdminEventCreatePage;
