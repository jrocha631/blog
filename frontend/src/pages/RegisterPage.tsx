import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/api";
import { setSession } from "../services/auth";

export function RegisterPage() {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");

    try {
      const auth = await register({ displayName, email, password });
      setSession(auth);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Register failed");
    }
  }

  return (
    <section className="panel">
      <h2>Register</h2>
      <form onSubmit={submit} className="form">
        <input
          type="text"
          placeholder="Display name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
        />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input
          type="password"
          placeholder="Password (min 8 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />
        <button type="submit">Create account</button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </section>
  );
}

