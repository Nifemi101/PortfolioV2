"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { sendMessage, type ContactState } from "@/app/actions/sendMessage";

const initialState: ContactState = { status: "idle", message: "" };

const fieldClass =
  "w-full rounded-xl bg-neutral-100 px-4 py-3.5 text-left text-sm text-foreground placeholder:text-neutral-500 outline-none transition-shadow focus:ring-2 focus:ring-foreground/20";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [hidden, setHidden] = useState(false);
  const [state, formAction, isPending] = useActionState(
    sendMessage,
    initialState
  );

  useEffect(() => {
    if (state.status !== "success") return;

    formRef.current?.reset();
    const timer = setTimeout(() => setHidden(true), 5000);

    return () => clearTimeout(timer);
  }, [state]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHidden(false);
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <section
      id="contact"
     className="w-full bg-white px-6 pt-10 pb-4 md:px-12 md:pt-16 md:pb-4"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Get in touch
        </h2>

        <p className="mt-6 hidden text-base leading-relaxed text-foreground/60 md:block md:text-lg">
          I&apos;m always interested in new opportunities, collaborations and
          conversations with like-minded people. Send me a message about your
          project or idea and I&apos;ll get back to you.
        </p>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-10 space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="sr-only">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={100}
                placeholder="Full Name"
                autoComplete="name"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
                placeholder="Email Address"
                autoComplete="email"
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="sr-only">
              Your message
            </label>
            <textarea
              id="message"
              name="message"
              required
              maxLength={5000}
              rows={6}
              placeholder="Write your Message"
              className={`${fieldClass} resize-none`}
            />
          </div>

          {/* Honeypot: hidden from people, filled in by bots */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-xl bg-foreground py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Sending..." : "Send Message"}
          </button>

          <p
            role="status"
            aria-live="polite"
            aria-hidden={hidden}
            className={`min-h-5 text-sm transition-opacity duration-500 ${
              state.status === "error" ? "text-red-600" : "text-green-700"
            } ${hidden ? "opacity-0" : "opacity-100"}`}
          >
            {state.message}
          </p>
        </form>
      </div>
    </section>
  );
}