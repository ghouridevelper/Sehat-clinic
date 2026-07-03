import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const initials = doctor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((w) => w[0])
    .join("");

  const slotCount = doctor.availableSlots?.reduce((sum, s) => sum + s.times.length, 0) || 0;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white border border-line rounded-2xl p-6 flex flex-col gap-4 shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-primary-light text-primary-dark font-display text-lg flex items-center justify-center">
          {initials}
        </div>
        <div>
          <h3 className="font-display text-lg leading-tight">{doctor.name}</h3>
          <p className="text-sm text-ink/60">{doctor.title}</p>
        </div>
      </div>

      <p className="text-sm text-ink/70 leading-relaxed">{doctor.bio}</p>

      <div className="flex items-center justify-between text-xs font-mono text-ink/60">
        <span>{doctor.experienceYears}+ yrs experience</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-breathe" />
          {slotCount} live slots
        </span>
      </div>

      <Link
        to={`/book?doctor=${doctor._id}`}
        className="mt-1 inline-flex justify-center items-center rounded-full border border-primary text-primary font-semibold text-sm px-5 py-2.5 hover:bg-primary hover:text-paper transition-colors"
      >
        View Available Slots
      </Link>
    </motion.article>
  );
}
