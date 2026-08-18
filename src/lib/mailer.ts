import nodemailer from "nodemailer";
import type { ContactFormData } from "./validations/contact";

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const CONTACT_EMAIL = process.env.CONTACT_EMAIL;

if (!SMTP_HOST) {
  throw new Error("SMTP_HOST is missing from .env.local");
}

if (!SMTP_PORT) {
  throw new Error("SMTP_PORT is missing from .env.local");
}

if (!SMTP_USER) {
  throw new Error("SMTP_USER is missing from .env.local");
}

if (!SMTP_PASS) {
  throw new Error("SMTP_PASS is missing from .env.local");
}

if (!CONTACT_EMAIL) {
  throw new Error("CONTACT_EMAIL is missing from .env.local");
}

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

export async function sendClientConfirmation(
  data: ContactFormData
) {
  await transporter.sendMail({
    from: `"Your Name" <${SMTP_USER}>`,
    to: data.email,

    subject: "Thanks for contacting me",

    text: `
Hi ${data.name},

Thank you for reaching out.

I've received your project inquiry and will review your requirements. I'll get back to you as soon as possible.

Here is a copy of your submitted information:

Name: ${data.name}
Business Type: ${data.businessType}
Email: ${data.email}

Project Requirements:
${data.message}

Thanks again for getting in touch.

Best regards,
Your Name
    `.trim(),
  });
}

export async function sendAdminNotification(
  data: ContactFormData
) {
  await transporter.sendMail({
    from: `"Portfolio Contact Form" <${SMTP_USER}>`,
    to: CONTACT_EMAIL,

    replyTo: data.email,

    subject: `New Website Inquiry — ${data.name}`,

    text: `
You have received a new website inquiry.

----------------------------------------
CLIENT INFORMATION
----------------------------------------

Name:
${data.name}

Email:
${data.email}

Business Type:
${data.businessType}

----------------------------------------
PROJECT REQUIREMENTS
----------------------------------------

${data.message}

----------------------------------------

You can reply directly to this email to contact the client.
    `.trim(),
  });
}