import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "../components/AnimatedSection.jsx";
import { getDoctors, bookAppointment } from "../api/api.js";

const steps = [
  "Select your branch",
  "Choose your practitioner",
  "Pick a convenient date & time",
];

export default function Book() {
  const [searchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [branch, setBranch] = useState("");
  const [doctorId, setDoctorId] = useState(searchParams.get("doctor") || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ patientName: "", phone: "", email: "", notes: "" });
  const [submitState, setSubmitState] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    getDoctors().then(setDoctors).catch(() => setDoctors([]));
  }, []);

  const branches = useMemo(
    () => [...new Set(doctors.map((d) => d.branch))],
    [doctors]
  );

  const doctorsInBranch = useMemo(
    () => doctors.filter((d) => !branch || d.branch === branch),
    [doctors, branch]
  );

  const selectedDoctor = doctors.find((d) => d._id === doctorId);

  // If a doctor was preselected via URL, infer their branch
  useEffect(() => {
    if (selectedDoctor && !branch) setBranch(selectedDoctor.branch);
  }, [selectedDoctor]); // eslint-disable-line react-hooks/exhaustive-deps

  const dateOptions = selectedDoctor?.availableSlots.map((s) => s.date) || [];
  const timeOptions =
    selectedDoctor?.availableSlots.find((s) => s.date === date)?.times || [];

  const currentStep = branch ? (doctorId ? (date && time ? 4 : 3) : 2) : 1;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState("loading");
    setErrorMsg("");
    try {
      await bookAppointment({
        ...form,
        doctor: doctorId,
        branch,
        date,
        time,
      });
      setSubmitState("success");
    } catch (err) {
      setSubmitState("error");
      setErrorMsg(err?.response?.data?.message || "Could not confirm this booking.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <AnimatedSection>
        <p className="eyebrow">Book appointment</p>
        <h1 className="mt-2 text-3xl md:text-4xl">Reserve your visit</h1>
      </AnimatedSection>

      <div className="mt-10 grid lg:grid-cols-[0.9fr_1.3fr] gap-10">
        {/* Left: steps */}
        <div className="space-y-6">
          {steps.map((label, i) => (
            <div key={label} className="flex gap-4">
              <div
                className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-mono text-sm border ${
                  currentStep > i
                    ? "bg-primary text-paper border-primary"
                    : currentStep === i + 1
                    ? "border-accent text-accent"
                    : "border-line text-ink/40"
                }`}
              >
                {i + 1}
              </div>
              <div>
                <p className={`font-semibold ${currentStep >= i + 1 ? "text-ink" : "text-ink/40"}`}>
                  {label}
                </p>
                {i === 0 && (
                  <p className="text-sm text-ink/50 mt-0.5">
                    Choose the branch closest to you.
                  </p>
                )}
                {i === 1 && (
                  <p className="text-sm text-ink/50 mt-0.5">
                    Pick from certified dental, dermatology, or physiotherapy consultants.
                  </p>
                )}
                {i === 2 && (
                  <p className="text-sm text-ink/50 mt-0.5">
                    Slots update live — no double-booking, ever.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right: interactive widget */}
        <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
          {submitState === "success" ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-10"
            >
              <div className="w-14 h-14 rounded-full bg-primary-light text-primary mx-auto flex items-center justify-center font-display text-2xl">
                ✓
              </div>
              <h3 className="mt-4 font-display text-2xl">Appointment confirmed</h3>
              <p className="mt-2 text-ink/70">
                {selectedDoctor?.name} · {date} at {time}
              </p>
              <p className="mt-1 text-sm text-ink/50">
                A WhatsApp confirmation is on its way, with a reminder 24 hours before your visit.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="eyebrow">1. Branch</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {branches.map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => {
                        setBranch(b);
                        setDoctorId("");
                        setDate("");
                        setTime("");
                      }}
                      className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                        branch === b
                          ? "bg-primary text-paper border-primary"
                          : "border-line hover:border-primary"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence>
                {branch && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                    <label className="eyebrow">2. Practitioner</label>
                    <div className="mt-2 grid sm:grid-cols-2 gap-2">
                      {doctorsInBranch.map((d) => (
                        <button
                          type="button"
                          key={d._id}
                          onClick={() => {
                            setDoctorId(d._id);
                            setDate("");
                            setTime("");
                          }}
                          className={`text-left px-4 py-3 rounded-xl border text-sm transition-colors ${
                            doctorId === d._id
                              ? "border-primary bg-primary-light"
                              : "border-line hover:border-primary"
                          }`}
                        >
                          <span className="font-semibold block">{d.name}</span>
                          <span className="text-ink/50">{d.specialty}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {doctorId && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-4">
                    <div>
                      <label className="eyebrow">3. Date</label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {dateOptions.map((d) => (
                          <button
                            type="button"
                            key={d}
                            onClick={() => {
                              setDate(d);
                              setTime("");
                            }}
                            className={`px-4 py-2 rounded-full text-sm border font-mono ${
                              date === d
                                ? "bg-accent text-white border-accent"
                                : "border-line hover:border-accent"
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    {date && (
                      <div>
                        <label className="eyebrow">Time</label>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {timeOptions.map((t) => (
                            <button
                              type="button"
                              key={t}
                              onClick={() => setTime(t)}
                              className={`px-4 py-2 rounded-full text-sm border font-mono flex items-center gap-2 ${
                                time === t
                                  ? "bg-primary text-paper border-primary"
                                  : "border-line hover:border-primary"
                              }`}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-breathe" />
                              {t}
                            </button>
                          ))}
                          {timeOptions.length === 0 && (
                            <p className="text-sm text-ink/50">No open times this day.</p>
                          )}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {time && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-4 pt-2 border-t border-line">
                    <label className="eyebrow">Your details</label>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        placeholder="Full name"
                        value={form.patientName}
                        onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                        className="rounded-xl border border-line px-4 py-3 text-sm focus:border-primary outline-none"
                      />
                      <input
                        required
                        placeholder="WhatsApp number"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="rounded-xl border border-line px-4 py-3 text-sm focus:border-primary outline-none"
                      />
                      <input
                        type="email"
                        placeholder="Email (optional)"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="rounded-xl border border-line px-4 py-3 text-sm focus:border-primary outline-none sm:col-span-2"
                      />
                      <textarea
                        placeholder="Anything the doctor should know (optional)"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className="rounded-xl border border-line px-4 py-3 text-sm focus:border-primary outline-none sm:col-span-2"
                        rows={3}
                      />
                    </div>

                    {submitState === "error" && (
                      <p className="text-sm text-accent-dark">{errorMsg}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitState === "loading"}
                      className="w-full rounded-full bg-accent text-white font-semibold py-3.5 hover:bg-accent-dark transition-colors disabled:opacity-60"
                    >
                      {submitState === "loading" ? "Confirming…" : "Confirm Appointment"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
