"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import SiteHeader from "@/components/site-header";
import { assetPath } from "@/lib/site-paths";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/JBJahoushBuilders/",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/jahoushbuilders/",
    icon: "instagram",
  },
];

const consultationSteps = [
  {
    label: "01",
    title: "Define the request",
    text: "Tell us whether this is construction, development, rental, re-sale, specification, or availability work.",
  },
  {
    label: "02",
    title: "Send useful context",
    text: "Location, drawings, approximate timing, budget sensitivity, and decision deadline help the team respond clearly.",
  },
  {
    label: "03",
    title: "Get routed correctly",
    text: "The office can direct the enquiry to engineering, site coordination, sales, or management follow-up.",
  },
];

function SocialIcon({ type }: { type: string }) {
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M14.2 8.1h2.4V4.4c-.4-.1-1.8-.2-3.4-.2-3.4 0-5.7 2.1-5.7 6v3.4H3.8v4.1h3.7V24h4.5v-6.3h3.6l.7-4.1H12v-3c0-1.2.3-2 2.2-2Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17" cy="7" r="1.1" />
    </svg>
  );
}

export default function ContactPageClient() {
  const [toastVisible, setToastVisible] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    form.reset();
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 3800);
  }

  return (
    <main className="contact-route">
      <SiteHeader forceScrolled />

      <section className="contact-hero">
        <div className="contact-rig" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="contact-hero-copy">
          <p className="eyebrow">Start a conversation</p>
          <h1>Tell us what you want to build, buy, or clarify.</h1>
          <p>
            Use this page for construction enquiries, development discussions, current
            availability, rentals, re-sales, and project specification requests. The more
            precise the first message is, the faster the office can route it to the right person.
          </p>
          <div className="contact-hero-actions">
            <a href="#consultation-form">Start consultation</a>
            <a href="tel:+35799254691">Call mobile</a>
          </div>
        </div>

        <figure className="contact-hero-media">
          <Image
            src={assetPath("/source-assets/contact-consultation-desk.png")}
            alt="Architectural consultation desk overlooking a construction project"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 52vw"
          />
          <figcaption>
            <span>Consultation desk</span>
            <b>Project details, specifications, timing, and availability in one place.</b>
          </figcaption>
        </figure>

        <aside className="contact-hero-panel" aria-label="Office and social details">
          <div>
            <span>Office base</span>
            <b>D1. Arch. Makarios III Ave., Pallouriotissa, Nicosia</b>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=D1%20Arch.%20Makarios%20III%20Ave.%20Pallouriotissa%20Nicosia"
            target="_blank"
            rel="noreferrer"
          >
            Open map route
          </a>
          <div className="contact-socials" aria-label="Social links">
            {socialLinks.map((item) => (
              <a href={item.href} target="_blank" rel="noreferrer" key={item.label} aria-label={item.label} title={item.label}>
                <SocialIcon type={item.icon} />
              </a>
            ))}
          </div>
        </aside>
      </section>

      <section className="contact-process" aria-label="How to prepare a consultation request">
        <div>
          <p className="eyebrow">Before you send</p>
          <h2>A cleaner first brief gets a faster answer.</h2>
        </div>
        <div className="contact-process-grid">
          {consultationSteps.map((step) => (
            <article key={step.label}>
              <span>{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="consultation-form" className="contact-console" aria-label="Contact details">
        <div className="contact-console-heading">
          <p className="eyebrow">Consultation request</p>
          <h2>Send the office a structured enquiry.</h2>
          <p>
            This form keeps the first contact focused. It does not replace direct calls:
            urgent questions should still go through the office or mobile number.
          </p>
        </div>

        <form className="consultation-form" onSubmit={handleSubmit}>
          <label>
            <span>Name</span>
            <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
          </label>
          <label>
            <span>Phone</span>
            <input name="phone" type="tel" autoComplete="tel" required placeholder="+357 ..." />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required placeholder="name@example.com" />
          </label>
          <label>
            <span>Project type</span>
            <select name="projectType" defaultValue="" required>
              <option value="" disabled>Select one</option>
              <option>Construction</option>
              <option>Property development</option>
              <option>Rentals and re-sales</option>
              <option>Specifications / availability</option>
            </select>
          </label>
          <label className="consultation-form-wide">
            <span>Message</span>
            <textarea
              name="message"
              required
              placeholder="Location, scope, timeline, and what you want the team to confirm."
              rows={5}
            />
          </label>
          <button type="submit">Send consultation request</button>
        </form>
      </section>

      <div className={`contact-toast ${toastVisible ? "is-visible" : ""}`} role="status" aria-live="polite">
        <b>Consultation request prepared.</b>
        <span>Your message was accepted on this page. For live delivery, use the email or phone details shown here.</span>
      </div>
    </main>
  );
}
