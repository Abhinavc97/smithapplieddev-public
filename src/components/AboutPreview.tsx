export default function AboutPreview() {
  return (
    <section id="about" className="py-24 px-6 bg-white text-black text-left px-24">
      <div className="w-16 h-2 bg-blue-600 mb-6"></div>
      <h2 className="text-4xl font-bold mb-6">About Smith Applied Solutions</h2>
      <p className="max-w-3xl text-lg text-black mb-10">
        Smith Applied Solutions is an innovation-first manufacturer specializing in industrial safety systems including
        passively cooled emergency showers, weatherproof enclosures, and mobile safety units.
        We serve industries operating in extreme environments with reliability and compliance at the core.
      </p>
      <a
        href="/about"
        className="inline-block px-6 py-3 border-2 border-blue text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition"
      >
        Learn More About Us
      </a>
    </section>
  );
}