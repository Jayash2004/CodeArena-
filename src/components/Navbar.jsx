import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">CodeArena</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/problems">Problems</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/signup" className="login-btn">Sign Up</Link>
        
        {/* Logout Button added here */}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

        <button
          onClick={() => document.body.classList.toggle("light")}
          className="theme-btn"
        >
          🌙
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

