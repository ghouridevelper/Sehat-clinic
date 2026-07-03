import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "../components/AnimatedSection.jsx";
import { sendContactMessage } from "../api/api.js";

const branches = [
  { name: "Multan Main Branch", hours: "Mon–Sat, 9:00 AM – 8:00 PM", phone: "+92 300 1234567" },
  { name: "Bahawalpur Branch", hours: "Mon–Sat, 10:00 AM – 7:00 PM", phone: "+92 300 7654321" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState("idle"); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setState("loading");
    try {
      await sendContactMessage(form);
      setState("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setState("error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <AnimatedSection>
        <p className="eyebrow">Get in touch</p>
        <h1 className="mt-2 text-3xl md:text-4xl">Contact</h1>
      </AnimatedSection>

      <div className="mt-10 grid lg:grid-cols-2 gap-10">
        {/* Left: details + map */}
        <div className="space-y-6">
          {branches.map((b) => (
            <div key={b.name} className="rounded-2xl border border-line bg-white p-6">
              <h3 className="font-display text-lg">{b.name}</h3>
              <p className="text-sm text-ink/60 mt-1">{b.hours}</p>
              <p className="text-sm font-mono mt-2 text-primary">{b.phone}</p>
            </div>
          ))}

          <div className="rounded-2xl border border-line overflow-hidden aspect-video">
            <iframe
              title="Clinic location"
              src="https://www.google.com/maps?q=Multan,Pakistan&output=embed"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: inquiry form */}
        <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
          {state === "success" ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-10"
            >
              <div className="w-14 h-14 rounded-full bg-primary-light text-primary mx-auto flex items-center justify-center font-display text-2xl">
                ✓
              </div>
              <h3 className="mt-4 font-display text-2xl">Message sent</h3>
              <p className="mt-2 text-ink/70 text-sm">
                Our front desk will get back to you within one business day.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-primary outline-none"
              />
              <input
                required
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-primary outline-none"
              />
              <textarea
                required
                placeholder="Message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-primary outline-none"
              />
              {state === "error" && (
                <p className="text-sm text-accent-dark">
                  Couldn't send your message. Please try again.
                </p>
              )}
              <button
                type="submit"
                disabled={state === "loading"}
                className="w-full rounded-full bg-primary text-paper font-semibold py-3.5 hover:bg-primary-dark transition-colors disabled:opacity-60"
              >
                {state === "loading" ? "Sending…" : "Submit"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
