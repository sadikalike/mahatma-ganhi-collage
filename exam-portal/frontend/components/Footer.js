import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="cols">
          <div>
            <h3>Mahatma Gandhi Memorial College, Udupi</h3>
            <p>Affiliated to Mangalore University.<br />Quality education for every student.</p>
          </div>
          <div>
            <h3>Quick links</h3>
            <p><Link href="/">Home</Link><br /><Link href="/login">Student login</Link><br /><a href="/#timetable">Exam timetable</a><br /><a href="/#notices">Notices</a></p>
          </div>
          <div>
            <h3>Contact</h3>
            <p>Udupi, Karnataka 576102<br />0820 000 0000<br />exams@example.edu</p>
          </div>
        </div>
        <div className="fbar">
          <span>© 2026 Mahatma Gandhi Memorial College, Udupi. All rights reserved. Sample content for demonstration.</span>
          <Link href="/login">Admin login</Link>
        </div>
      </div>
    </footer>
  );
}
