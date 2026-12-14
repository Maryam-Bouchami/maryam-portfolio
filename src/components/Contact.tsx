// src/components/Contact.tsx
import { useForm, ValidationError } from "@formspree/react";

// 1. Crée un formulaire sur formspree.io
// 2. Colle ici son identifiant : c'est la fin de l'adresse
//    https://formspree.io/f/xyejjjeb


const FORMSPREE_ID = "xyejjjeb";

const EMAIL = "maryambouchami@gmail.com";
const GITHUB_URL = "https://github.com/Maryam-Bouchami";
const LINKEDIN_URL = ""; // colle ton lien LinkedIn ici (laisse vide pour le masquer)

export default function Contact() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-header">
          <h2 className="contact-title">Contact me</h2>
          <p className="contact-subtitle">
            A website or a visual project? Send me a message.
          </p>
        </div>

        {state.succeeded ? (
          <div className="form-success" role="status">
            <h3>Message sent</h3>
            <p>Thank you! I'll reply as soon as I can.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                />
                <ValidationError
                  className="form-error"
                  prefix="Name"
                  field="name"
                  errors={state.errors}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  required
                />
                <ValidationError
                  className="form-error"
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} required />
              <ValidationError
                className="form-error"
                prefix="Message"
                field="message"
                errors={state.errors}
              />
            </div>

            {/* Piège à robots : un humain ne voit pas ce champ */}
            <input
              type="text"
              name="_gotcha"
              className="hp-field"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <ValidationError className="form-error" errors={state.errors} />

            <button
              type="submit"
              className="send-button"
              disabled={state.submitting}
            >
              {state.submitting ? "Sending…" : "Send message"}
            </button>
          </form>
        )}

        <p className="contact-footer">
          Prefer email?{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>

        <p className="contact-links">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {LINKEDIN_URL && (
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
        </p>
      </div>
    </section>
  );
}