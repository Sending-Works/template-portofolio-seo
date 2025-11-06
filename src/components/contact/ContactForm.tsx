"use client";

import { FormEvent, useState } from "react";

type State = { status: "idle" | "loading" | "success" | "error"; message?: string };

const ContactForm = () => {
  const [state, setState] = useState<State>({ status: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      setState({ status: "loading" });
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed");
      setState({ status: "success", message: "Thanks! Your message has been sent." });
      form.reset();
    } catch {
      // hilangkan err var agar tidak kena no-unused-vars
      setState({ status: "error", message: "Sorry, something went wrong. Please try again." });
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className={`
        rounded-2xl border border-black/5 dark:border-white/10
        bg-white/80 dark:bg-zinc-900/70
        backdrop-blur-xl shadow-sm ring-1 ring-black/5
        p-4 sm:p-6
        w-full
      `}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm text-zinc-700 dark:text-zinc-300">Name</label>
          <input
            id="name"
            name="name"
            required
            className={`
              rounded-lg border border-black/10 dark:border-white/15
              bg-white/90 dark:bg-zinc-950/60
              px-3 py-2 text-sm text-zinc-900 dark:text-white
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500
            `}
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm text-zinc-700 dark:text-zinc-300">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={`
              rounded-lg border border-black/10 dark:border-white/15
              bg-white/90 dark:bg-zinc-950/60
              px-3 py-2 text-sm text-zinc-900 dark:text-white
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500
            `}
            placeholder="you@example.com"
          />
        </div>
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label htmlFor="message" className="text-sm text-zinc-700 dark:text-zinc-300">Message</label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className={`
              rounded-lg border border-black/10 dark:border-white/15
              bg-white/90 dark:bg-zinc-950/60
              px-3 py-2 text-sm text-zinc-900 dark:text-white
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500
              resize-y
            `}
            placeholder="Write your message..."
          />
        </div>
      </div>

      <div className="mt-4 sm:mt-5">
        <button
          type="submit"
          disabled={state.status === "loading"}
          className={`
            inline-flex items-center justify-center
            rounded-full border border-black/5 dark:border-white/10
            bg-white/80 dark:bg-zinc-900/70
            ring-1 ring-black/5
            px-4 py-2 text-sm text-zinc-900 dark:text-white
            focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
            focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500
            disabled:opacity-70
          `}
        >
          {state.status === "loading" ? "Sending..." : "Send Message"}
        </button>

        {state.status === "success" ? (
          <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-400">{state.message}</p>
        ) : null}
        {state.status === "error" ? (
          <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">{state.message}</p>
        ) : null}
      </div>
    </form>
  );
};

export default ContactForm;