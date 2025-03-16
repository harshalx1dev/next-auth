import nodemailer from "nodemailer";

export const POST = async (req) => {

  const { to, subject, html } = await req.json();

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER_MAIL,
        pass: process.env.SMTP_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER_MAIL,
      to,
      subject,
      html,
    });

    return NextResponse.json({ success: "Email sent successfully" });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Internal Server Error!" });
  }
}