import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT_EMAIL = "sharmithraenterprises@gmail.com";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, company, email, phone, fuelType, quantity, message } = body;

        if (!name || !email) {
            return NextResponse.json(
                { error: "Name and email are required" },
                { status: 400 }
            );
        }

        // Build the email content
        const emailSubject = `New Quote Request from ${name}${company ? ` — ${company}` : ""}`;
        const emailBody = `
NEW QUOTE REQUEST — PyroGlobal Website
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Contact Information:
  Name:     ${name}
  Company:  ${company || "Not specified"}
  Email:    ${email}
  Phone:    ${phone || "Not provided"}

Order Details:
  Fuel Type:  ${fuelType || "Not selected"}
  Quantity:   ${quantity || "Not specified"}

Message:
${message || "No additional message"}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sent from the PyroGlobal website contact form
        `.trim();

        // Try to send email via SMTP
        const smtpUser = process.env.SMTP_USER;
        const smtpPass = process.env.SMTP_PASS;
        const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
        const smtpPort = parseInt(process.env.SMTP_PORT || "587");

        if (smtpUser && smtpPass) {
            // Nodemailer transport configured
            const transporter = nodemailer.createTransport({
                host: smtpHost,
                port: smtpPort,
                secure: smtpPort === 465,
                auth: {
                    user: smtpUser,
                    pass: smtpPass,
                },
            });

            await transporter.sendMail({
                from: `"PyroGlobal Website" <${smtpUser}>`,
                to: RECIPIENT_EMAIL,
                replyTo: email,
                subject: emailSubject,
                text: emailBody,
            });

            return NextResponse.json({ success: true, method: "smtp" });
        }

        // Fallback: Log to console (for development) and return success
        // In production, set SMTP_USER and SMTP_PASS env variables
        console.log("=== NEW CONTACT FORM SUBMISSION ===");
        console.log(`To: ${RECIPIENT_EMAIL}`);
        console.log(`Subject: ${emailSubject}`);
        console.log(emailBody);
        console.log("===================================");
        console.log("");
        console.log("⚠️  Email not actually sent — set SMTP_USER and SMTP_PASS env variables to enable.");
        console.log("    For Gmail: use an App Password from https://myaccount.google.com/apppasswords");

        return NextResponse.json({ success: true, method: "logged" });

    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json(
            { error: "Failed to process request" },
            { status: 500 }
        );
    }
}
