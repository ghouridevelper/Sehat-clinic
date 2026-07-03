export default function Footer() {
  return (
    <footer className="bg-ink text-paper/80 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg text-paper">Sehat Clinics</p>
          <p className="mt-2 text-sm leading-relaxed">
            Multan Main Branch, Bosan Road
            <br />
            Bahawalpur Branch, Model Town
          </p>
        </div>
        <div>
          <p className="eyebrow text-accent">Contact</p>
          <p className="mt-2 text-sm">+92 300 1234567</p>
          <p className="text-sm">care@sehatclinics.pk</p>
        </div>
        <div>
          <p className="eyebrow text-accent">Follow</p>
          <div className="mt-2 flex gap-4 text-sm">
            <a href="#" className="hover:text-paper">Facebook</a>
            <a href="#" className="hover:text-paper">Instagram</a>
            <a href="#" className="hover:text-paper">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="text-center text-xs py-4 border-t border-paper/10">
        © {new Date().getFullYear()} Sehat Clinics. All rights reserved.
      </div>
    </footer>
  );
}
