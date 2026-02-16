import "./auth.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
  const savedUser = localStorage.getItem("user");

  // ❌ Account hi nahi bana
  if (!savedUser) {
    setError("Create your account first");
    return;
  }

  const user = JSON.parse(savedUser);

  // ❌ Username ya password galat
  if (username !== user.username || password !== user.password) {
    setError("Create your account first");
    return;
  }

  // ✅ Login success
  localStorage.setItem("loggedIn", "true");
  navigate("/");
};

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error-message">{error}</p>}

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="auth-footer">
          Don’t have an account?{" "}
          <Link to="/signup">
            <span>Sign up</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
