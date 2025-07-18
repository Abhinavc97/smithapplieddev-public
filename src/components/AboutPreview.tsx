export default function AboutPreview() {
  return (
    <section id="about" className="py-24 px-6 bg-gradient-to-r from-black to-gray-800 text-white-900 text-center">
      <h2 className="text-4xl font-bold mb-6">About Smith Applied Solutions</h2>
      <p className="max-w-3xl mx-auto text-lg text-white-600 mb-10">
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