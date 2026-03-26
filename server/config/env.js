import dotenv from "dotenv";
dotenv.config();

export const appConfig = {
  port: Number(process.env.PORT ?? 5001),
  clientOrigin: process.env.CLIENT_ORIGIN ?? "*",
  sendgridApiKey: process.env.SENDGRID_API_KEY ?? "",
  sendgridFromEmail: process.env.SENDGRID_FROM_EMAIL ?? "no-reply@koldify.io",
  adminEmail: process.env.ADMIN_EMAIL ?? "no-reply@koldify.io",
};
