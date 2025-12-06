import { Routes, Route, Link } from "react-router-dom";
import EventListPage from "./pages/EventListPage";
import EventDetailPage from "./pages/EventDetailPage";
import AdminPinPage from "./pages/AdminPinPage";
import AdminEventCreatePage from "./pages/AdminEventCreatePage";



function App() {
  return (
    <div style={{ padding: "1rem" }}>
      <header 
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem"
        }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <h1>Event Registration</h1>
        </Link>

        <button
          onClick={() => window.location.href = "/admin-pin"}
          style={{
            padding: "8px 14px",
            background: "#333",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          Admin
        </button>
      </header>


      <Routes>
        <Route path="/" element={<EventListPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />
        <Route path="/admin-pin" element={<AdminPinPage />} />
        <Route path="/admin" element={<AdminEventCreatePage />} />

      </Routes>
    </div>
  );
}

export default App;
