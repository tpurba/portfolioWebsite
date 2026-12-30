import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Phone, Send } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import "./Contact.css";

function Contact() {
  const [emailStatus, setEmailStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = `Portfolio inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:takun.purba@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEmailStatus("Your default email app should open with your inquiry.");
  }

  return (
    <div className="contact-page min-h-screen bg-primary text-primary-foreground">
      <SiteHeader activePage="contact" />

      <main className="contact-main">
        <section className="contact-intro" aria-labelledby="contact-title">
          <p className="contact-eyebrow"><span /> Contact</p>
          <h1 id="contact-title">Let’s Connect</h1>
          <p className="contact-description">
            Open to full-time Software Engineer roles in Beaverton, OR or remote.
            Reach out directly or send a note.
          </p>

          <div className="contact-methods">
            <a className="contact-method" href="mailto:takun.purba@gmail.com">
              <Mail aria-hidden="true" />
              <span>
                <small>Email</small>
                <strong>takun.purba@gmail.com</strong>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="contact-method" href="tel:+19713794193">
              <Phone aria-hidden="true" />
              <span>
                <small>Phone</small>
                <strong>971-379-4193</strong>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="contact-form-card" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title">Send a Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label>
                <span>Your Name</span>
                <input
                  autoComplete="name"
                  name="name"
                  placeholder="Alex Rivera"
                  required
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  autoComplete="email"
                  name="email"
                  placeholder="alex@company.com"
                  required
                  type="email"
                />
              </label>
            </div>

            <label className="contact-message-field">
              <span>Message</span>
              <textarea
                name="message"
                placeholder="Share details about the role or team..."
                required
                rows={4}
              />
            </label>

            <div className="contact-form-actions">
              <p aria-live="polite" role="status">{emailStatus}</p>
              <button type="submit">
                <Send aria-hidden="true" />
                Send Inquiry
              </button>
            </div>
          </form>
        </section>
      </main>

      <footer className="contact-footer">
        <span>Beaverton, OR <span aria-hidden="true">·</span> Open to Remote</span>
        <a href="mailto:takun.purba@gmail.com">takun.purba@gmail.com</a>
      </footer>
    </div>
  );
}

export default Contact;