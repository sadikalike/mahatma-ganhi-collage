"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { fmtDate } from "@/lib/format";
import { resizeImage } from "@/lib/image";

const emptyStudent = { name: "", place: "", username: "", password: "", exams: [] };
const emptyExam = { code: "", name: "", date: "", time: "" };

export default function Admin() {
  const router = useRouter();
  const [students, setStudents] = useState([]);
  const [exams, setExams] = useState([]);
  const [note, setNote] = useState(null);
  const [sForm, setSForm] = useState(emptyStudent);
  const [eForm, setEForm] = useState(emptyExam);
  const [sErr, setSErr] = useState("");
  const [eErr, setEErr] = useState("");

  const load = useCallback(async () => {
    const [s, e] = await Promise.all([api("/students"), api("/exams")]);
    setStudents(s);
    setExams(e);
  }, []);

  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") { router.replace("/login"); return; }
    load().catch((e) => setNote({ type: "bad", text: e.message }));
  }, [router, load]);

  const ok = (text) => setNote({ type: "ok", text });
  const fail = (e) => setNote({ type: "bad", text: e.message });

  async function addStudent(ev) {
    ev.preventDefault();
    setSErr("");
    try {
      await api("/students", { method: "POST", body: sForm });
      ok(`Student added. Username: ${sForm.username.toUpperCase()}, password: ${sForm.password}. Share these with the student.`);
      setSForm(emptyStudent);
      await load();
    } catch (e) { setSErr(e.message); }
  }

  async function toggleExam(s, examId, on) {
    const next = on ? [...s.exams, examId] : s.exams.filter((x) => x !== examId);
    try {
      await api(`/students/${s._id}/exams`, { method: "PUT", body: { exams: next } });
      setStudents((list) => list.map((x) => (x._id === s._id ? { ...x, exams: next } : x)));
    } catch (e) { fail(e); }
  }

  async function upload(s, file) {
    if (!file) return;
    try {
      const photo = await resizeImage(file);
      await api(`/students/${s._id}/photo`, { method: "PUT", body: { photo } });
      ok("Photo saved for " + s.username);
      await load();
    } catch (e) { fail(e); }
  }

  // ಹೊಸದಾಗಿ ಸೇರಿಸಿದ ಹಾಲ್ ಟಿಕೆಟ್ ಫಂಕ್ಷನ್
  async function uploadHallTicket(s, file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        await api(`/students/${s._id}/hallticket`, { 
          method: "PUT", 
          body: { hallTicket: reader.result } 
        });
        ok("Hall ticket uploaded for " + s.username);
        await load();
      } catch (e) { fail(e); }
    };
    reader.readAsDataURL(file);
  }

  async function resetPassword(s) {
    const password = window.prompt(`New password for ${s.username} (at least 4 characters)`);
    if (!password) return;
    try {
      await api(`/students/${s._id}/password`, { method: "PUT", body: { password } });
      ok(`Password for ${s.username} changed to ${password}`);
    } catch (e) { fail(e); }
  }

  async function removeStudent(s) {
    if (!window.confirm(`Remove ${s.name} (${s.username})?`)) return;
    try { await api(`/students/${s._id}`, { method: "DELETE" }); ok(s.username + " removed."); await load(); }
    catch (e) { fail(e); }
  }

  async function addExam(ev) {
    ev.preventDefault();
    setEErr("");
    try {
      await api("/exams", { method: "POST", body: eForm });
      ok(eForm.code.toUpperCase() + " added. You can assign it to students now.");
      setEForm(emptyExam);
      await load();
    } catch (e) { setEErr(e.message); }
  }

  async function removeExam(x) {
    if (!window.confirm(`Delete ${x.code}? It will be removed from all students.`)) return;
    try { await api(`/exams/${x._id}`, { method: "DELETE" }); ok(x.code + " deleted."); await load(); }
    catch (e) { fail(e); }
  }

  const toggleNew = (id, on) =>
    setSForm((f) => ({ ...f, exams: on ? [...f.exams, id] : f.exams.filter((x) => x !== id) }));

  return (
    <div className="page">
      <h1>Admin panel</h1>
      {note && <div className={"msg " + note.type} role="alert">{note.text}</div>}

      <div className="card">
        <h2>Add a student</h2>
        <form onSubmit={addStudent}>
          <label htmlFor="sn">Student name</label>
          <input id="sn" value={sForm.name} onChange={(e) => setSForm({ ...sForm, name: e.target.value })} required />
          <label htmlFor="sp">Place</label>
          <input id="sp" value={sForm.place} onChange={(e) => setSForm({ ...sForm, place: e.target.value })} required />
          <label htmlFor="su">Username</label>
          <input id="su" value={sForm.username} onChange={(e) => setSForm({ ...sForm, username: e.target.value })} placeholder="Letters and numbers, e.g. MGM2026001" required />
          <label htmlFor="spw">Password</label>
          <input id="spw" value={sForm.password} onChange={(e) => setSForm({ ...sForm, password: e.target.value })} placeholder="At least 4 characters" required />
          <label>Exams for this student</label>
          <div>
            {exams.length ? exams.map((x) => (
              <label key={x._id} className="chk">
                <input type="checkbox" checked={sForm.exams.includes(x._id)} onChange={(e) => toggleNew(x._id, e.target.checked)} />{x.code}
              </label>
            )) : <span className="muted">Add an exam first.</span>}
          </div>
          {sErr && <div className="msg bad" role="alert">{sErr}</div>}
          <p><button className="btn">Add student</button></p>
        </form>
      </div>

      <div className="card">
        <h2>Students ({students.length})</h2>
        {students.length ? students.map((s) => (
          <div className="row top" key={s._id}>
            <div>
              <b>{s.name}</b> · {s.place || "-"}
              <div className="muted">Username: {s.username}</div>
              <div>
                {exams.map((x) => (
                  <label key={x._id} className="chk">
                    <input type="checkbox" checked={s.exams.includes(x._id)} onChange={(e) => toggleExam(s, x._id, e.target.checked)} />{x.code}
                  </label>
                ))}
              </div>
            </div>
            <div className="actions">
              {s.photo && <img src={s.photo} alt={"Photo of " + s.name} className="thumb" />}
              <label className="btn ghost small">
                {s.photo ? "Change photo" : "Upload photo"}
                <input type="file" accept="image/*" hidden onChange={(e) => upload(s, e.target.files[0])} />
              </label>
              
              {/* ಹೊಸದಾಗಿ ಸೇರಿಸಿದ ಹಾಲ್ ಟಿಕೆಟ್ ಬಟನ್ */}
              <label className="btn ghost small" style={{ backgroundColor: "#e0f2fe", color: "#0369a1" }}>
                {s.hallTicket ? "Change Hall Ticket" : "Upload Hall Ticket"}
                <input 
                  type="file" 
                  accept=".pdf, image/*" 
                  hidden 
                  onChange={(e) => uploadHallTicket(s, e.target.files[0])} 
                />
              </label>

              <button className="btn ghost small" onClick={() => resetPassword(s)}>Reset password</button>
              <button className="btn ghost small" onClick={() => removeStudent(s)}>Remove</button>
            </div>
          </div>
        )) : <p className="muted">No students yet. Add the first one above.</p>}
      </div>

      <div className="card">
        <h2>Exams</h2>
        {exams.map((x) => (
          <div className="row" key={x._id}>
            <div><b>{x.code} · {x.name}</b><div className="muted">{fmtDate(x.date)}, {x.time} · {students.filter((s) => s.exams.includes(x._id)).length} students</div></div>
            <button className="btn ghost small" onClick={() => removeExam(x)}>Delete</button>
          </div>
        ))}
        <h3 style={{ marginTop: "1.2rem" }}>Add an exam</h3>
        <form onSubmit={addExam}>
          <label htmlFor="xc">Subject code</label>
          <input id="xc" value={eForm.code} onChange={(e) => setEForm({ ...eForm, code: e.target.value })} placeholder="CS303" required />
          <label htmlFor="xn">Subject name</label>
          <input id="xn" value={eForm.name} onChange={(e) => setEForm({ ...eForm, name: e.target.value })} required />
          <label htmlFor="xd">Date</label>
          <input id="xd" type="date" value={eForm.date} onChange={(e) => setEForm({ ...eForm, date: e.target.value })} required />
          <label htmlFor="xt">Time</label>
          <input id="xt" value={eForm.time} onChange={(e) => setEForm({ ...eForm, time: e.target.value })} placeholder="10:00 AM - 1:00 PM" required />
          {eErr && <div className="msg bad" role="alert">{eErr}</div>}
          <p><button className="btn">Add exam</button></p>
        </form>
      </div>
    </div>
  );
}