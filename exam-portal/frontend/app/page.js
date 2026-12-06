"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { fmtDate } from "@/lib/format";

const stats = [["3,500+", "Students"], ["14", "Departments"], ["120", "Faculty"], ["25,000+", "Books"]];
const notices = [
  ["Exam fee payment", "Pay at the accounts office by 15 December 2026."],
  ["Hall tickets", "Available in your student login from 5 January 2027."],
  ["Login details", "Username and password are issued by the examination section."],
  ["Exam hall rules", "Carry your hall ticket and college ID card. Reach the hall 30 minutes early."],
];

const faqs = [
  ["How do I get my hall ticket?", "Log in to the student portal using the username and password provided by the college. Your hall ticket will be available on your dashboard."],
  ["I forgot my password. What should I do?", "Please visit the examination section with your college ID card to reset your password."],
  ["When are the exams starting?", "The examination timetable is available on this page. Please check the dates and timings regularly."],
  ["Who do I contact for technical issues?", "For any portal-related issues, email exams@example.edu or call the examination section."]
];

export default function Home() {
  const [exams, setExams] = useState([]);
  useEffect(() => { api("/exams").then(setExams).catch(() => {}); }, []);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#1f2937", backgroundColor: "#f9fafb" }}>
      
      {/* Top Bar */}
      <div style={{ backgroundColor: "#1e3a8a", color: "#e0e7ff", fontSize: "0.85rem", padding: "0.5rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem", display: "flex", justifyContent: "space-between" }}>
          <span>Affiliated to Mangalore University</span>
          <span>📞 0820 000 0000 | ✉️ exams@example.edu</span>
        </div>
      </div>

      {/* Hero Section */}
      <section style={{ backgroundColor: "#ffffff", padding: "5rem 1rem", borderBottom: "1px solid #e5e7eb" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "3rem" }}>
          <div style={{ flex: "1 1 500px" }}>
            <div style={{ display: "inline-block", backgroundColor: "#dbeafe", color: "#1e40af", padding: "0.4rem 1rem", borderRadius: "999px", fontSize: "0.85rem", fontWeight: "600", marginBottom: "1.5rem" }}>
              Examination Portal 2026
            </div>
            <h1 style={{ fontSize: "3.5rem", fontWeight: "800", color: "#111827", lineHeight: "1.1", marginBottom: "1.5rem" }}>
              Mahatma Gandhi Memorial College, Udupi
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#4b5563", marginBottom: "2rem", maxWidth: "500px", lineHeight: "1.6" }}>
              Log in to view your examination schedule, download hall tickets, and stay updated with the latest notices.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/login" style={{ backgroundColor: "#2563eb", color: "white", padding: "0.8rem 2rem", borderRadius: "8px", fontWeight: "600", textDecoration: "none", transition: "0.2s" }}>
                Student Login
              </Link>
              <Link href="/login" style={{ backgroundColor: "transparent", color: "#2563eb", border: "2px solid #2563eb", padding: "0.8rem 2rem", borderRadius: "8px", fontWeight: "600", textDecoration: "none" }}>
                Admin Login
              </Link>
            </div>
          </div>
          <div style={{ flex: "1 1 400px", borderRadius: "16px", overflow: "hidden", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}>
            <img src="/college.jpg" alt="College" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <div style={{ maxWidth: "1200px", margin: "-2rem auto 0", padding: "0 1rem", position: "relative", zIndex: 10 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
          {[
            { title: "Student Login", desc: "View hall ticket & exams", link: "/login", icon: "🎓" },
            { title: "Exam Timetable", desc: "Check dates and timings", link: "#timetable", icon: "📅" },
            { title: "Latest Notices", desc: "Important updates", link: "#notices", icon: "📢" },
            { title: "Contact Us", desc: "Examination section", link: "#contact", icon: "📞" }
          ].map((action, i) => (
            <Link key={i} href={action.link} style={{ textDecoration: "none", backgroundColor: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)", display: "flex", gap: "1rem", alignItems: "center", transition: "transform 0.2s" }}>
              <div style={{ fontSize: "2rem" }}>{action.icon}</div>
              <div>
                <div style={{ fontWeight: "700", color: "#111827" }}>{action.title}</div>
                <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>{action.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <section style={{ padding: "5rem 1rem", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "2rem", textAlign: "center" }}>
          {stats.map((s) => (
            <div key={s[1]}>
              <div style={{ fontSize: "2.5rem", fontWeight: "800", color: "#2563eb" }}>{s[0]}</div>
              <div style={{ fontSize: "1rem", color: "#4b5563", fontWeight: "600" }}>{s[1]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About & Notices */}
      <section id="notices" style={{ padding: "5rem 1rem", maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "3rem" }}>
        <div>
          <h2 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "1.5rem", color: "#111827" }}>About the college</h2>
          <p style={{ color: "#4b5563", lineHeight: "1.8", marginBottom: "1rem" }}>
            Mahatma Gandhi Memorial College, Udupi is a premier institution affiliated to Mangalore University. Established with a vision to provide quality education, the college offers undergraduate programmes in science, commerce, management, and arts.
          </p>
          <p style={{ color: "#4b5563", lineHeight: "1.8", marginBottom: "2rem" }}>
            This digital examination portal is designed to streamline the examination process. Students can view schedules, download hall tickets, and access important notices without visiting the college office.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <div style={{ padding: "1rem", backgroundColor: "#eff6ff", borderRadius: "8px", flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem" }}>🏆</div>
              <div style={{ fontWeight: "600", fontSize: "0.9rem", marginTop: "0.5rem" }}>NAAC Accredited</div>
            </div>
            <div style={{ padding: "1rem", backgroundColor: "#eff6ff", borderRadius: "8px", flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem" }}>🎓</div>
              <div style={{ fontWeight: "600", fontSize: "0.9rem", marginTop: "0.5rem" }}>50+ Years Legacy</div>
            </div>
          </div>
        </div>
        <div style={{ backgroundColor: "white", padding: "2rem", borderRadius: "16px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)", borderTop: "4px solid #2563eb" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1.5rem", color: "#111827" }}>Latest Notices</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {notices.map((n) => (
              <div key={n[0]} style={{ borderBottom: "1px solid #e5e7eb", paddingBottom: "1rem" }}>
                <b style={{ display: "block", color: "#1f2937", fontSize: "0.95rem" }}>{n[0]}</b>
                <span style={{ fontSize: "0.85rem", color: "#6b7280", display: "block", marginTop: "0.2rem" }}>{n[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ backgroundColor: "#f3f4f6", padding: "5rem 1rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "3rem", color: "#111827" }}>How to get your Hall Ticket</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>
            {[
              { step: "1", title: "Login", desc: "Use the username and password provided by the college." },
              { step: "2", title: "View Schedule", desc: "Check your assigned exams and timings on the dashboard." },
              { step: "3", title: "Download", desc: "Download your hall ticket as a PDF and print it." },
              { step: "4", title: "Attend Exam", desc: "Carry the printed hall ticket and your ID to the exam hall." }
            ].map((item, i) => (
              <div key={i} style={{ backgroundColor: "white", padding: "2rem", borderRadius: "16px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)", position: "relative" }}>
                <div style={{ width: "40px", height: "40px", backgroundColor: "#2563eb", color: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "1.2rem", margin: "0 auto 1rem" }}>{item.step}</div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: "1.5" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timetable */}
      <section id="timetable" style={{ padding: "5rem 1rem", maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "2rem", color: "#111827", textAlign: "center" }}>Examination Timetable</h2>
        {exams.length ? (
          <div style={{ backgroundColor: "white", borderRadius: "16px", overflow: "hidden", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ backgroundColor: "#1e40af", color: "white" }}>
                <tr>
                  <th style={{ padding: "1rem", textAlign: "left" }}>Code</th>
                  <th style={{ padding: "1rem", textAlign: "left" }}>Subject</th>
                  <th style={{ padding: "1rem", textAlign: "left" }}>Date</th>
                  <th style={{ padding: "1rem", textAlign: "left" }}>Time</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((e, i) => (
                  <tr key={e._id} style={{ backgroundColor: i % 2 === 0 ? "white" : "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                    <td style={{ padding: "1rem", fontWeight: "600" }}>{e.code}</td>
                    <td style={{ padding: "1rem" }}>{e.name}</td>
                    <td style={{ padding: "1rem", color: "#4b5563" }}>{fmtDate(e.date)}</td>
                    <td style={{ padding: "1rem", color: "#4b5563" }}>{e.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p style={{ textAlign: "center", color: "#6b7280" }}>Timetable will be announced soon.</p>}
      </section>

      {/* FAQ */}
      <section style={{ backgroundColor: "#ffffff", padding: "5rem 1rem", borderTop: "1px solid #e5e7eb" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "2rem", color: "#111827", textAlign: "center" }}>Frequently Asked Questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ backgroundColor: "#f9fafb", padding: "1.5rem", borderRadius: "12px", borderLeft: "4px solid #2563eb" }}>
                <h4 style={{ fontWeight: "700", marginBottom: "0.5rem", color: "#111827" }}>{faq[0]}</h4>
                <p style={{ color: "#4b5563", fontSize: "0.95rem", lineHeight: "1.6" }}>{faq[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" style={{ backgroundColor: "#111827", color: "#9ca3af", padding: "4rem 1rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <h3 style={{ color: "white", fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>MGM College, Udupi</h3>
            <p style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>Affiliated to Mangalore University. Providing quality education and shaping the future since 1960.</p>
          </div>
          <div>
            <h3 style={{ color: "white", fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Quick Links</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.9rem" }}>
              <li><Link href="/login" style={{ color: "#9ca3af", textDecoration: "none" }}>Student Login</Link></li>
              <li><Link href="#timetable" style={{ color: "#9ca3af", textDecoration: "none" }}>Exam Timetable</Link></li>
              <li><Link href="#notices" style={{ color: "#9ca3af", textDecoration: "none" }}>Notices</Link></li>
            </ul>
          </div>
          <div>
            <h3 style={{ color: "white", fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Contact Us</h3>
            <p style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>
              Examination Section<br />
              MGM College, Udupi, Karnataka 576102<br />
              📞 0820 000 0000<br />
              ✉️ exams@example.edu
            </p>
          </div>
        </div>
        <div style={{ textAlign: "center", paddingTop: "2rem", borderTop: "1px solid #374151", fontSize: "0.85rem" }}>
          © 2026 Mahatma Gandhi Memorial College. All rights reserved.
        </div>
      </footer>
    </div>
  );
}