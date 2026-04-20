import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);

  async function login() {
    setLoading(true);

    const res = await fetch("http://localhost:4000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    setToken(data.token || "");
    setApiKey(data.apiKey || "");
    setLoading(false);
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>TraceQube SaaS</h1>
        <p style={styles.subtitle}>Developer API Dashboard</p>

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={login}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {token && (
          <div style={styles.panel}>
            <h3>Session Token</h3>
            <code style={styles.code}>{token}</code>

            <h3>API Key</h3>
            <code style={styles.code}>{apiKey}</code>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at top, #1e293b, #0f172a)",
    fontFamily: "Arial"
  },
  card: {
    width: 420,
    padding: 30,
    borderRadius: 16,
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "white",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)"
  },
  title: {
    fontSize: 28,
    marginBottom: 5
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 20
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    border: "none",
    outline: "none"
  },
  button: {
    width: "100%",
    padding: 12,
    borderRadius: 8,
    border: "none",
    background: "#6366f1",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },
  panel: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    background: "rgba(255,255,255,0.06)"
  },
  code: {
    display: "block",
    fontSize: 12,
    wordBreak: "break-all",
    marginBottom: 10
  }
};
