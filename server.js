import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// Gmail SMTP Configuration
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "yuvion62@gmail.com",
    pass: "YOUR_GMAIL_APP_PASSWORD", // You MUST generate an App Password from Google Account
  },
});

app.post('/send-email', async (req, res) => {
  const { from_name, from_email, from_phone, business_type, message, subject } = req.body;

  const mailOptions = {
    from: `"Yuvion Lead" <yuvion62@gmail.com>`,
    to: "yuvion62@gmail.com",
    replyTo: from_email,
    subject: subject || "New Lead from Yuvion Website",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #FFC107;">New Inquiry Received</h2>
        <p><strong>Name:</strong> ${from_name}</p>
        <p><strong>Email:</strong> ${from_email}</p>
        ${from_phone ? `<p><strong>Phone:</strong> ${from_phone}</p>` : ''}
        ${business_type ? `<p><strong>Business Type:</strong> ${business_type}</p>` : ''}
        <hr style="border: 0; border-top: 1px solid #eee;" />
        <p><strong>Message:</strong></p>
        <p style="background: #f9f9f9; padding: 15px; border-radius: 5px;">${message}</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Nodemailer Error:", error);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
});

app.listen(PORT, () => {
  console.log(`Email server running at http://localhost:${PORT}`);
});
