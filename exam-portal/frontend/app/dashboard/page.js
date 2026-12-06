"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { fmtDate } from "@/lib/format";
import { downloadHallTicket } from "@/lib/pdf";

export default function Dashboard() {
  const router = useRouter();
  const [me, setMe] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "student") { router.replace(role === "admin" ? "/admin" : "/login"); return; }
    api("/auth/me").then(setMe).catch((e) => setErr(e.message));
  }, [router]);

  if (err) return <div className="page"><div className="msg bad">{err}</div></div>;
  if (!me) return <div className="page muted">Loading...</div>;

  return (
    <div className="page">
      <div className="banner">
        <div>
          <div className="muted">Welcome</div>
          <h1>{me.name}</h1>
          <div>{me.place || "-"} · Username: {me.username}</div>
        </div>
        {me.photo && <img src={me.photo} alt="Your photo" />}
      </div>

      <div className="card">
        <h2>Your exams and timings</h2>
        {me.exams.length ? me.exams.map((e) => (
          <div className="row" key={e._id}>
            <div><b>{e.code} · {e.name}</b><div className="muted">{fmtDate(e.date)}, {e.time}</div></div>
          </div>
        )) : <p className="muted">No exams are assigned to you yet. Contact the examination section.</p>}
      </div>

      <div className="card">
        <h2>Hall ticket</h2>
        <p className="muted">Download it, print it and carry it with your college ID card.</p>
        <button className="btn" disabled={!me.exams.length} onClick={() => downloadHallTicket(me)}>Download hall ticket</button>
      </div>
    </div>
  );
}
