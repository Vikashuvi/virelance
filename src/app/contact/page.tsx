"use client";

import { useState } from "react";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Footer } from "@/components/Footer";
import FoldSend from "@/components/FoldSend";

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/virelancetech?hvrq=MW5vNGcybXQ5aXZwZg==",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/virelance/",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSend = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg("Please fill in your name, email address, and message.");
      throw new Error("Validation failed");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      throw new Error("Invalid email");
    }

    setErrorMsg("");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      }),
    });

    if (!response.ok) {
      let messageText = "Unable to send your message. Please try again.";
      try {
        const data = (await response.json()) as { error?: string };
        if (data.error) messageText = data.error;
      } catch {
        // Use default error message
      }
      setErrorMsg(messageText);
      throw new Error(messageText);
    }

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="relative min-h-screen w-full bg-background">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main className="bg-background pt-28 pb-24 sm:pt-36 sm:pb-32">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            {/* Centered Header */}
            <header className="mx-auto max-w-xl text-center">
              <h1 className="font-sans text-4xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem]">
                Contact{" "}
                <span className="font-serif font-normal italic text-purple-600">
                  Us
                </span>
              </h1>
              <p className="mt-4 font-serif text-base leading-relaxed text-muted-foreground sm:text-lg">
                We&apos;re here to help! Whether you have questions, feedback,
                or need support, our team is ready to assist you.
              </p>
            </header>

            {/* Two-Column Contact Section */}
            <div className="mt-16 grid grid-cols-1 gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Contact Details */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <h2 className="font-sans text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
                    Get in{" "}
                    <span className="font-serif font-normal italic">touch</span>
                  </h2>

                  <dl className="mt-8 space-y-6">
                    <div>
                      <dt className="font-sans text-xs font-medium text-muted-foreground">
                        Email:
                      </dt>
                      <dd className="mt-1">
                        <a
                          href="mailto:virelancetech@gmail.com"
                          className="font-sans text-base font-bold text-foreground transition-colors hover:text-purple-600"
                        >
                          virelancetech@gmail.com
                        </a>
                      </dd>
                    </div>

                    <div>
                      <dt className="font-sans text-xs font-medium text-muted-foreground">
                        Phone:
                      </dt>
                      <dd className="mt-1">
                        <a
                          href="tel:+918667898085"
                          className="font-sans text-base font-bold text-foreground transition-colors hover:text-purple-600"
                        >
                          +91 86678 98085
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-10">
                  <p className="font-sans text-xs font-medium text-muted-foreground">
                    Follow Us
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow Virelance on ${social.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated text-foreground transition-colors hover:border-purple-600 hover:bg-purple-50 hover:text-purple-600"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={(e) => e.preventDefault()}
                  noValidate
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-sans text-sm font-semibold text-foreground"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errorMsg) setErrorMsg("");
                        }}
                        className="mt-2 h-12 w-full rounded-full border border-border-subtle bg-surface-elevated px-5 font-sans text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-purple-600 focus:bg-surface focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-sans text-sm font-semibold text-foreground"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Your email address"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorMsg) setErrorMsg("");
                        }}
                        className="mt-2 h-12 w-full rounded-full border border-border-subtle bg-surface-elevated px-5 font-sans text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-purple-600 focus:bg-surface focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-sans text-sm font-semibold text-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={7}
                      placeholder="Write something..."
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errorMsg) setErrorMsg("");
                      }}
                      className="mt-2 min-h-[190px] w-full resize-y rounded-2xl border border-border-subtle bg-surface-elevated p-5 font-sans text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-purple-600 focus:bg-surface focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="font-sans text-xs font-medium text-red-600"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-1">
                    <FoldSend
                      onSend={handleSend}
                      label="Send Message"
                      pendingLabel="Sending"
                      successLabel="Message Sent"
                      retryLabel="Try Again"
                      background="#7C3AED"
                      color="#FFFFFF"
                      fullWidth={true}
                      height={52}
                      radius={9999}
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </SmoothScrollProvider>
    </div>
  );
}
