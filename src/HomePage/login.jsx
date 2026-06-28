import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../lib/api";

const Login = () => {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Signing in..." });

    try {
      const response = await loginUser({
        identifier: identifier.trim(),
        password: password.trim(),
      });
      const message =
        typeof response === "string"
          ? response
          : response?.message || "Login successful";
      setStatus({ type: "success", message });
      navigate("/user-dashboard", { state: { identifier: identifier.trim() } });
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Invalid login. Please check your credentials.",
      });
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {status.message ? (
          <div
            className={`alert ${status.type === "error" ? "alert-danger" : "alert-success"}`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </div>
        ) : null}
        <div className="form-floating mb-3 ">
          <input
            className="form-control"
            type="text"
            placeholder="name@example.com"
            value={identifier}
            required
            onChange={(e) => setIdentifier(e.target.value)}
          />
          <label htmlFor="floatingInput">Email or Username</label>
        </div>
        <div className="form-floating mb-3">
          <input
            type="password"
            className="form-control"
            id="floatingPassword"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <label htmlFor="floatingPassword">Password</label>
        </div>
        <button type="submit" className="btn btn-primary login">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
