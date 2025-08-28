import express from "express";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";
import { google } from "googleapis";

const app = express();
app.use(bodyParser.json());

const {
  X_API_KEY,
  GMAIL_CLIENT_ID,
  GMAIL_CLIENT_SECRET,
  GMAIL_REDIRECT_URI,
  GMAIL_REFRESH_TOKEN,
  SENDER_EMAIL,
  PORT = 8787
} = process.env;

const oAuth2Client = new google.auth.OAuth2(
  GMAIL_CLIENT_ID,
  GMAIL_CLIENT_SECRET,
  GMAIL_REDIRECT_URI
);
oAuth2Client.setCredentials({ refresh_token: GMAIL_REFRESH_TOKEN });

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "COSMOS Mail Bridge" });
});

app.post("/send", async (req, res) => {
  try {
    if (req.headers["x-api-key"] !== X_API_KEY) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const { to, cc, bcc, subject, text, html, attachments } = req.body;
    const accessToken = await oAuth2Client.getAccessToken();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: SENDER_EMAIL,
        clientId: GMAIL_CLIENT_ID,
        clientSecret: GMAIL_CLIENT_SECRET,
        refreshToken: GMAIL_REFRESH_TOKEN,
        accessToken: accessToken.token
      }
    });

    const mailOptions = {
      from: SENDER_EMAIL,
      to,
      cc,
      bcc,
      subject,
      text,
      html,
      attachments: attachments?.map(a => ({
        filename: a.filename,
        content: Buffer.from(a.contentBase64, "base64"),
        contentType: a.contentType
      }))
    };

    const info = await transporter.sendMail(mailOptions);
    res.json({ status: "sent", messageId: info.messageId });
  } catch (err) {
    res.status(500).json({ error: "Failed to send email", details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`COSMOS Mail Bridge running on port ${PORT}`);
});