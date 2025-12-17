import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Contact API endpoint
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, message } = req.body;

      // Validation
      if (!name || !email || !message) {
        return res.status(400).json({
          error: "Semua field harus diisi",
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          error: "Format email tidak valid",
        });
      }

      // Here you would typically save to database or send email
      // For now, we'll just log it and return success
      console.log("New contact message:", { name, email, message, timestamp: new Date() });

      res.json({
        success: true,
        message: "Pesan berhasil dikirim",
      });
    } catch (error) {
      console.error("Contact API error:", error);
      res.status(500).json({
        error: "Terjadi kesalahan saat memproses pesan",
      });
    }
  });

  return app;
}
