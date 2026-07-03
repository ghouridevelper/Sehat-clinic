import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection.jsx";
import JourneyDivider from "../components/JourneyDivider.jsx";

const values = [
  {
    title: "No Waiting Times",
    body: "Live slot calendars mean you book the exact minute you'll be seen — no queue guesswork.",
  },
  {
    title: "Top Certified Specialists",
    body: "Dermatology, dental care, and physiotherapy consultants with 7+ years of verified practice.",
  },
  {
    title: "Easy 24/7 Online Booking",
    body: "Reserve a visit from any village or city in South Punjab, any hour, in under 60 seconds.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow">South Punjab · Multan &amp; Bahawalpur</p>
          <h1 className="mt-4 text-4xl md:text-5xl leading-[1.08] text-ink">
            Modern Healthcare,
            <br />
            <span className="text-primary">Simplified.</span>
          </h1>
          <p className="mt-5 text-ink/70 text-lg max-w-md">
            Book your specialist appointment online in under 60 seconds — with instant
            WhatsApp confirmation and a reminder before you travel.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/book"
              className="inline-flex items-center rounded-full bg-accent text-white font-semibold px-7 py-3.5 hover:bg-accent-dark transition-colors"
            >
              Schedule Now
            </Link>
            <Link to="/services" className="text-ink/70 font-semibold text-sm hover:text-primary">
              Browse specialists →
            </Link>
          </div>

          <div className="mt-10">
            <JourneyDivider label="Village to clinic, in one booking" />
          </div>
        </div>

        {/* Illustrative hero graphic (signature: breathing live-slot motif) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative aspect-square max-w-md mx-auto w-full"
        >
          <div className="absolute inset-0 rounded-[2.5rem] bg-primary-light" />
          <div className="absolute inset-6 rounded-[2rem] bg-white border border-line shadow-sm p-6 flex flex-col gap-4">
            <p className="eyebrow">Next available</p>
            {["Dermatology · 10:00 AM", "Dental Care · 12:00 PM", "Physiotherapy · 1:30 PM"].map(
              (slot, i) => (
                <motion.div
                  key={slot}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className="flex items-center justify-between rounded-xl border border-line px-4 py-3 font-mono text-sm bg-paper"
                >
                  <span>{slot}</span>
                  <span className="w-2 h-2 rounded-full bg-accent animate-breathe" />
                </motion.div>
              )
            )}
            <p className="mt-auto text-xs text-ink/50">Synced live with Google Calendar</p>
          </div>
        </motion.div>
      </section>

      {/* Value proposition */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <AnimatedSection>
          <p className="eyebrow">Why patients choose us</p>
          <h2 className="mt-2 text-3xl">Built for how South Punjab actually travels</h2>
        </AnimatedSection>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <AnimatedSection
              key={v.title}
              delay={i * 0.1}
              className="rounded-2xl border border-line bg-white p-7"
            >
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="mt-3 font-display text-xl">{v.title}</h3>
              <p className="mt-2 text-sm text-ink/70 leading-relaxed">{v.body}</p>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
}
