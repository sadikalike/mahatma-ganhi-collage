"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, saveSession } from "@/lib/api";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const d = await api("/auth/login", { method: "POST", body: { username, password } });
      saveSession(d);
      router.push(d.role === "admin" ? "/admin" : "/dashboard");
    } catch (x) {
      setErr(x.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <div className="login">
        <div className="login-art">
          <img src="/college.jpg" alt="College building" />
          <div>
            <div className="muted">Examination Portal</div>
            <h2>Mahatma Gandhi Memorial College, Udupi</h2>
            <ul><li>See your exams and timings</li><li>Download your hall ticket</li></ul>
          </div>
        </div>
        <form className="login-form" onSubmit={submit}>
          <h1>Login</h1>
          <p className="muted">Enter the username and password given by the college.</p>
          <label htmlFor="u">Username</label>
          <input id="u" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
          <label htmlFor="p">Password</label>
          <input id="p" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
          {err && <div className="msg bad" role="alert">{err}</div>}
          <p><button className="btn block" disabled={busy}>{busy ? "Logging in..." : "Log in"}</button></p>
          <p className="muted">Lost your password? Contact the examination section.</p>
          <p className="muted"><Link href="/">Back to home</Link></p>
        </form>
      </div>
    </div>
  );
}
