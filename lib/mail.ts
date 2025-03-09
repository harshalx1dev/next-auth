import { emit } from "process";
import { Resend } from "resend";

export const sendVerificationEmail = async (email: string, token: string) => {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const confirmationLink = `http://localhost:3001/auth/verification?token=${token}`;
  const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: 'Confirm your email',
    html: `<p>Click <a href="${confirmationLink}">here</a> to confirm your email!</p>`
  });
}

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const confirmationLink = `http://localhost:3001/auth/new-password?token=${token}`;
  const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: 'Reset your password',
    html: `<p>Click <a href="${confirmationLink}">here</a> to reset your password!</p>`
  });
}

export const sendTwoFactorTokenEmail = async (email: string, token: string) => {
  const resend = new Resend(process.env.RESEND_API_KEY);

  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: 'Confirm Login',
    html: `<p>Your 2FA Token is: <b>${token}</b>. This token will expire in 5 minutes!</p>`
  })
}