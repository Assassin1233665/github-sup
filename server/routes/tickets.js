import { Router } from "express";
import { sendTicketEmails } from "../services/email.js";

const router = Router();

// Create a new ticket (public) — sends emails, no DB
router.post("/", async (req, res) => {
  try {
    const { name, email, whatsapp, message } = req.body;

    if (!name || !email || !whatsapp || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email address" });
    }

    // Generate a simple ticket ID from timestamp
    const ticketId = `SKR-${Date.now().toString(36).toUpperCase()}`;

    await sendTicketEmails({ ticketId, name, email, whatsapp, message });

    res.status(201).json({
      message: "Ticket created successfully",
      ticket: { ticketId, name, email },
    });
  } catch (error) {
    console.error("Create ticket error:", error?.response?.body || error.message);
    res.status(500).json({ message: "Failed to send ticket. Please try again." });
  }
});

export default router;
