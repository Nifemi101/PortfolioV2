"use server";

import { Resend } from "resend";

// Where contact messages are delivered. Any inbox works now that the domain is verified.
const TO_EMAIL = "adekogbegideon6@gmail.com";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function sendMessage(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot: real visitors never see this field
  if (formData.get("company")) {
    return { status: "success", message: "Thanks, your message has been sent." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in every field." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return { status: "error", message: "One of your fields is too long." };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: "Portfolio <contact@devnifemi.cv>",
    to: [TO_EMAIL],
    replyTo: email,
    subject: `New message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  if (error) {
    console.error("Resend error:", error);
    return {
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }

  return { status: "success", message: "Thanks, your message has been sent." };
}