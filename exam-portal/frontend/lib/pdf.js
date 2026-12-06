import { fmtShort } from "./format";

export async function downloadHallTicket(me) {
  const { jsPDF } = await import("jspdf"); // loaded only in the browser
  const p = new jsPDF({ unit: "mm", format: "a4" });
  const F = "helvetica";

  p.setFont(F, "bold"); p.setFontSize(16);
  p.text("Mahatma Gandhi Memorial College, Udupi", 105, 22, { align: "center" });
  p.setFont(F, "normal"); p.setFontSize(10);
  p.text("Affiliated to Mangalore University", 105, 28, { align: "center" });
  p.setFont(F, "bold"); p.setFontSize(13);
  p.text("HALL TICKET - Semester End Examination, January 2027", 105, 38, { align: "center" });
  p.line(10, 42, 200, 42);

  p.setFontSize(11);
  [["Name", me.name], ["Place", me.place || "-"], ["Username", me.username]].forEach((r, i) => {
    p.setFont(F, "normal"); p.text(r[0], 16, 54 + i * 8);
    p.setFont(F, "bold"); p.text(String(r[1]), 42, 54 + i * 8);
  });
  if (me.photo) p.addImage(me.photo, "JPEG", 166, 46, 28, 35);
  else { p.rect(166, 46, 28, 35); p.setFontSize(8); p.text("Photo", 180, 64, { align: "center" }); }

  let y = 94;
  p.setFontSize(9); p.setFont(F, "bold");
  [["Code", 14], ["Subject", 30], ["Date", 82], ["Time", 106], ["Seat", 140], ["Venue", 152]].forEach((c) => p.text(c[0], c[1], y));
  p.line(10, y + 2, 200, y + 2);
  p.setFont(F, "normal");
  me.exams.forEach((e) => {
    y += 9;
    [[e.code, 14], [e.name.slice(0, 28), 30], [fmtShort(e.date), 82], [e.time.replace(/[\u2013\u2014]/g, "-"), 106], [String(e.seat), 140], [e.venue, 152]]
      .forEach((c) => p.text(c[0], c[1], y));
  });

  y += 22;
  p.line(14, y, 70, y); p.setFontSize(8); p.text("Student signature", 14, y + 4);
  p.line(140, y, 196, y); p.text("Controller of Examinations", 140, y + 4);
  p.setFontSize(9); p.text("Carry this hall ticket and your college ID card to the examination hall.", 14, y + 14);
  p.setDrawColor(13, 71, 161); p.setLineWidth(0.6); p.rect(10, 10, 190, y + 10);
  p.save("hall-ticket-" + me.username + ".pdf");
}
