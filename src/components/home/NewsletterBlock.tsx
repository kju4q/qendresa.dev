"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "subscribed" | "exists";

export default function NewsletterBlock() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 409) {
          setStatus("exists");
          return;
        }
        throw new Error(data?.error || "Failed to subscribe.");
      }

      setStatus("subscribed");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to subscribe.");
      setStatus("idle");
    }
  };

  const done = status === "subscribed" || status === "exists";

  return (
    <section className="news">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="stk" src="/lumpy-heart.svg" alt="" aria-hidden="true" />
      <span className="eb">the newsletter</span>
      <h2 className="serif">The things I want to be loud about.</h2>
      <p>What I&apos;m building, what I&apos;d change, and what I learned.</p>
      {done ? (
        <span className="status" role="status">
          {status === "subscribed" ? "you're in" : "you're already on the list"}
        </span>
      ) : (
        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input"
            type="email"
            placeholder="your@email.com"
            aria-label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={status === "loading"}
          />
          <button className="btn" type="submit" disabled={status === "loading"}>
            Send it to me →
          </button>
        </form>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
