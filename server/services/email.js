import sgMail from "@sendgrid/mail";
import { appConfig } from "../config/env.js";

sgMail.setApiKey(appConfig.sendgridApiKey);

export async function sendTicketEmails({ ticketId, name, email, whatsapp, message }) {
  const userMsg = {
    to: email,
    from: {
      email: appConfig.sendgridFromEmail,
      name: "Skrapper Support",
    },
    subject: `Support Ticket Received - ${ticketId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e5e5e5; padding: 32px; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #ffffff; margin: 0;">Skrapper Support</h1>
        </div>
        <h2 style="color: #ffffff;">Hello ${name},</h2>
        <p>We've received your support request. Here are your ticket details:</p>
        <div style="background: #141414; padding: 20px; border-radius: 8px; margin: 16px 0; border-left: 4px solid #ffffff;">
          <p style="margin: 6px 0;"><strong style="color: #ccc;">Ticket ID:</strong> ${ticketId}</p>
          <p style="margin: 6px 0;"><strong style="color: #ccc;">Name:</strong> ${name}</p>
          <p style="margin: 6px 0;"><strong style="color: #ccc;">Email:</strong> ${email}</p>
          <p style="margin: 6px 0;"><strong style="color: #ccc;">WhatsApp:</strong> ${whatsapp}</p>
          <p style="margin: 6px 0;"><strong style="color: #ccc;">Issue:</strong></p>
          <p style="margin: 6px 0; padding: 12px; background: #1a1a1a; border-radius: 6px;">${message}</p>
        </div>
        <p>Our team will review your request and contact you via email or WhatsApp shortly.</p>
        <p style="margin-top: 16px; color: #888;">For instant support, contact Brandon at <strong style="color: #fff;">+1 (647) 888-2391</strong></p>
        <hr style="border: 1px solid #222; margin: 24px 0;" />
        <p style="font-size: 12px; color: #666; text-align: center;">
          &copy; ${new Date().getFullYear()} Koldify. All rights reserved.
        </p>
      </div>
    `,
  };

  const adminEmails = [
    "brandon@koldify.io",
    "syed@koldify.io",
    "muhammadali140802@gmail.com",
  ];

  const adminMsg = {
    to: adminEmails,
    from: {
      email: appConfig.sendgridFromEmail,
      name: "Skrapper Support",
    },
    subject: `New Support Ticket ${ticketId} - ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e5e5e5; padding: 32px; border-radius: 12px;">
        <h1 style="color: #ffffff; margin-bottom: 4px;">New Support Ticket</h1>
        <p style="color: #888; font-size: 13px; margin-top: 0;">Ticket ${ticketId}</p>
        <div style="background: #141414; padding: 20px; border-radius: 8px; margin: 16px 0; border-left: 4px solid #ffffff;">
          <p style="margin: 6px 0;"><strong style="color: #ccc;">Name:</strong> ${name}</p>
          <p style="margin: 6px 0;"><strong style="color: #ccc;">Email:</strong> <a href="mailto:${email}" style="color: #60a5fa;">${email}</a></p>
          <p style="margin: 6px 0;"><strong style="color: #ccc;">WhatsApp:</strong> <a href="https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}" style="color: #34d399;">${whatsapp}</a></p>
          <p style="margin: 6px 0;"><strong style="color: #ccc;">Issue:</strong></p>
          <p style="margin: 6px 0; padding: 12px; background: #1a1a1a; border-radius: 6px; color: #e5e5e5;">${message}</p>
        </div>
        <p style="color: #666; font-size: 13px;">Reply via email or click the WhatsApp link above to contact the user.</p>
      </div>
    `,
  };

  await Promise.all([sgMail.send(userMsg), sgMail.send(adminMsg)]);
  console.log(`Emails sent for ticket ${ticketId}`);
}
