import { useState } from "react";
import { site, emailHref } from "../config/site.js";

const MESSAGES = {
  sent: "Thank you — your message has been sent. I'll get back to you soon.",
  mailto: "Your email app should now open with your message ready to send.",
  error: "Something went wrong sending your message. Please try again, or contact me directly.",
  unconfigured: "This form isn't connected yet. Please use the contact buttons above for now.",
};

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Honeypot: real visitors never see or fill this field.
    if (data.company) return;
    delete data.company;

    const { formEndpoint, email } = site.contact;

    if (formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`Form endpoint responded ${res.status}`);
        form.reset();
        setStatus("sent");
      } catch (err) {
        console.error(err);
        setStatus("error");
      }
      return;
    }

    if (email) {
      const body = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Project type: ${data.type}`,
        "",
        data.message,
      ].join("\n");
      const href = `${emailHref(`Project enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setStatus("mailto");
      return;
    }

    console.warn(
      "Enquiry form is not connected. Set `contact.email` or `contact.formEndpoint` in src/config/site.js."
    );
    setStatus("unconfigured");
  }

  const sending = status === "sending";

  return (
    <form id="enquiry" className="form" onSubmit={handleSubmit} aria-labelledby="enquiry-title">
      <h3 id="enquiry-title" className="form__title">
        Project enquiry
      </h3>

      <div className="field">
        <label htmlFor="enquiry-name">Name</label>
        <input id="enquiry-name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className="field">
        <label htmlFor="enquiry-email">Email</label>
        <input id="enquiry-email" name="email" type="email" autoComplete="email" required />
      </div>

      <div className="field">
        <label htmlFor="enquiry-type">What do you need?</label>
        <select id="enquiry-type" name="type" defaultValue={site.services[0]}>
          {site.services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="enquiry-message">Tell me about your project</label>
        <textarea id="enquiry-message" name="message" rows="5" required />
      </div>

      {/* Honeypot field */}
      <div className="field--hp" aria-hidden="true">
        <label htmlFor="enquiry-company">Company</label>
        <input id="enquiry-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="btn btn--yellow" disabled={sending}>
        <span>{sending ? "Sending…" : "Send enquiry"}</span>
      </button>

      <p className="form__status" role="status" aria-live="polite">
        {MESSAGES[status] ?? ""}
      </p>
    </form>
  );
}
