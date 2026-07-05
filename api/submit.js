import nodemailer from "nodemailer";

function buildEmailHtml(data) {
  const membersRows = data.members
    .map(
      (m, i) => `
      <tr style="background:${i % 2 === 0 ? "#f9f9f9" : "#ffffff"}">
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-weight:500">${m.name}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#555">${m.skills}</td>
      </tr>`
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;font-family:Arial,sans-serif;background:#f4f4f5;direction:rtl">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:32px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08)">
    <tr>
      <td style="background:#1a1a2e;padding:28px 32px;text-align:center">
        <h1 style="margin:0;color:#fff;font-size:24px;letter-spacing:2px">IDEATHON</h1>
        <p style="margin:6px 0 0;color:#a0a0c0;font-size:13px">تسجيل فريق جديد</p>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px">
        <h2 style="margin:0 0 4px;color:#1a1a2e;font-size:20px">الفريق: ${data.teamName}</h2>
        <p style="margin:0 0 24px;color:#666;font-size:14px">
          القائد: <strong>${data.leaderFirstName} ${data.leaderLastName}</strong>
        </p>
        <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
          <thead>
            <tr style="background:#1a1a2e">
              <th style="padding:10px 14px;text-align:right;color:#fff;font-size:13px">اسم العضو</th>
              <th style="padding:10px 14px;text-align:right;color:#fff;font-size:13px">المهارات</th>
            </tr>
          </thead>
          <tbody>${membersRows}</tbody>
        </table>
        <p style="margin:24px 0 0;font-size:12px;color:#999;text-align:center">
          تم الإرسال عبر نموذج تسجيل الآيديثون
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { leaderFirstName, leaderLastName, teamName, members } = req.body;

  if (!leaderFirstName || !leaderLastName || !teamName || !members || members.length !== 5) {
    return res.status(400).json({ error: "بيانات التسجيل غير مكتملة" });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    console.log("Registration received (email not configured):", { teamName, leaderFirstName, leaderLastName });
    return res.status(200).json({ success: true, message: "تم استلام التسجيل! (البريد الإلكتروني غير مفعّل بعد)" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPass },
    });

    const membersList = members
      .map((m, i) => `  ${i + 1}. ${m.name} — ${m.skills}`)
      .join("\n");

    await transporter.sendMail({
      from: `"Ideathon Registration" <${smtpUser}>`,
      to: "tomouhpodcast@gmail.com",
      subject: `تسجيل فريق جديد في الآيديثون: ${teamName}`,
      text: [
        `تسجيل فريق جديد في الآيديثون!`,
        ``,
        `اسم الفريق: ${teamName}`,
        `القائد: ${leaderFirstName} ${leaderLastName}`,
        ``,
        `الأعضاء والمهارات:`,
        membersList,
      ].join("\n"),
      html: buildEmailHtml({ leaderFirstName, leaderLastName, teamName, members }),
    });

    return res.status(200).json({ success: true, message: "تم التسجيل بنجاح! سنتواصل معكم قريباً." });
  } catch (err) {
    console.error("Failed to send email:", err);
    return res.status(500).json({ error: "فشل إرسال البريد الإلكتروني. حاول مجدداً." });
  }
}
