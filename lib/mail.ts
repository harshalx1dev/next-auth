import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER_MAIL,
    pass: process.env.SMTP_APP_PASSWORD,
  },
});

export const sendVerificationEmail = async (email: string, token: string) => {

  const confirmationLink = `${process.env.APP_URL}/auth/verification?token=${token}`;
  await transporter.sendMail({
    from: process.env.SMTP_USER_MAIL,
    to: email,
    subject: 'Confirm your email',
    html: `<p>Click <a href="${confirmationLink}">here</a> to confirm your email!</p>`
  });
}

export const sendPasswordResetEmail = async (email: string, token: string) => {
  
  const confirmationLink = `${process.env.APP_URL}/auth/new-password?token=${token}`;
  await transporter.sendMail({
    from: process.env.SMTP_USER_MAIL,
    to: email,
    subject: 'Reset your password',
    html: `<p>Click <a href="${confirmationLink}">here</a> to reset your password!</p>`
  });
}

export const sendTwoFactorTokenEmail = async (email: string, token: string) => {

  await transporter.sendMail({
    from: process.env.SMTP_USER_MAIL,
    to: email,
    subject: 'Confirm Login',
    html: `<p>Your 2FA Token is: <b>${token}</b>. This token will expire in 5 minutes!</p>`
  });
}