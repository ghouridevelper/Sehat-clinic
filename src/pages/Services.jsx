import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DoctorCard from "../components/DoctorCard.jsx";
import AnimatedSection from "../components/AnimatedSection.jsx";
import { getDoctors } from "../api/api.js";

const tabs = ["All", "Dental Care", "Dermatology", "Physiotherapy"];

export default function Services() {
  const [active, setActive] = useState("All");
  const [doctors, setDoctors] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    setStatus("loading");
    getDoctors(active === "All" ? undefined : active)
      .then((data) => {
        setDoctors(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [active]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <AnimatedSection>
        <p className="eyebrow">Our specialists</p>
        <h1 className="mt-2 text-3xl md:text-4xl">Services &amp; Doctors</h1>
        <p className="mt-3 text-ink/70 max-w-xl">
          Every consultant below syncs live availability from Google Calendar — the slots you
          see are the slots you get.
        </p>
      </AnimatedSection>

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition-colors ${
              active === tab
                ? "bg-primary text-paper border-primary"
                : "border-line text-ink/70 hover:border-primary hover:text-primary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-10 min-h-[240px]">
        {status === "loading" && (
          <p className="text-ink/50 font-mono text-sm">Loading live availability…</p>
        )}

        {status === "error" && (
          <p className="text-ink/60 text-sm">
            Couldn't reach the clinic API. Start the backend server (see README) and refresh.
          </p>
        )}

        {status === "ready" && doctors.length === 0 && (
          <p className="text-ink/60 text-sm">No specialists found for this category yet.</p>
        )}

        <AnimatePresence mode="wait">
          {status === "ready" && (
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {doctors.map((doc) => (
                <DoctorCard key={doc._id} doctor={doc} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
