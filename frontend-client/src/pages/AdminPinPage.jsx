import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminPinPage() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const correctPin = "123456"; // you can change this

  const handleSubmit = (e) => {
    e.preventDefault();

    if (pin === correctPin) {
      navigate("/admin"); 
    } else {
      setError("Incorrect PIN. Try again.");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Admin Verification</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: "250px" }}>
        <input
          type="password"
          placeholder="Enter 6-digit PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          maxLength={6}
          required
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "10px",
            borderRadius: "6px"
          }}
        />

        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "8px",
            width: "100%",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Submit
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
      )}
    </div>
  );
}

export default AdminPinPage;
