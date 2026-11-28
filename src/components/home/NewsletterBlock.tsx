"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "done";

export default function NewsletterBlock() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data?.error || "That didn't go through. Try again in a minute.");
      setStatus("done");
    } catch (error) {
      // fetch itself throws a TypeError when the network drops, so give that our own line
      setError(
        error instanceof Error && !(error instanceof TypeError)
          ? error.message
          : "That didn't go through. Try again in a minute."
      );
      setStatus("idle");
    }
  };

  const done = status === "done";

  return (
    <section className="news">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="stk" src="/lumpy-heart.svg" alt="" aria-hidden="true" />
      <span className="eb">the newsletter</span>
      <h2 className="serif">The things I want to be loud about.</h2>
      <p>What I&apos;m building, what I&apos;d change, and what I learned.</p>
      {done ? (
        <span className="status" role="status">
          You&apos;re in. First one lands soon.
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
