import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    fetch(`http://localhost:5000/api/events/${id}`)
      .then((res) => res.json())
      .then((data) => setEvent(data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("");

    fetch(`http://localhost:5000/api/registrations/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => setMsg(data.message))
      .catch(() => setMsg("Error submitting registration"));
  };

  if (!event) return <p>Loading event...</p>;

  return (
    <div>
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <p><b>Date:</b> {new Date(event.date).toLocaleDateString()}</p>
      <p><b>Location:</b> {event.location}</p>
      <p><b>Capacity:</b> {event.capacity}</p>

      <h3>Register</h3>
      <form style={{ display: "flex", flexDirection: "column", maxWidth: "300px" }} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={{ marginBottom: "0.5rem" }}
        />

        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          style={{ marginBottom: "0.5rem" }}
        />

        <button type="submit">Register</button>
      </form>

      {msg && <p style={{ marginTop: "1rem" }}>{msg}</p>}
    </div>
  );
}

export default EventDetailPage;
