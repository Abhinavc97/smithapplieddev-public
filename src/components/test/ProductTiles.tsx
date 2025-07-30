import React from "react";

export default function PartialOverlapHero() {
  const products = [
    {
      title: "Emergency Showers",
      description:
        "Durable, weather-proof safety showers engineered for rapid response.",
      link: "/catalog#showers",
    },
    {
      title: "Eyewash Stations",
      description:
        "ANSI-compliant eyewash units with self-draining nozzles and easy maintenance.",
      link: "/catalog#eyewash",
    },
    {
      title: "Cooled Cabinets",
      description:
        "Insulated enclosures with passive cooling technology—no electricity needed.",
      link: "/catalog#cabinets",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="text-left mb-16 px-24">
        <div className="mt-4 mb-4 h-2 w-24 bg-blue-600 mx-2" />
        <h1 className="text-5xl md:text-5xl font-bold tracking-tight text-black">
          Discover Our Range
        </h1>
      </div>

      <div className="container mx-auto">
        {/* ───────── Wrap image + overlay ───────── */}
        <div className="relative overflow-visible rounded-2xl flex justify-end">
          {/* Hero image: 75% width on md+, full width on mobile */}
          <img
            src="/images/productbanner.jpg"
            alt="Passive cooling technology"
            className="w-full md:w-3/4 h-auto object-cover rounded-2xl"
          />

          {/* Overlay cards (desktop only) */}
          <div
            className="
              hidden md:block
              absolute
              top-1/2                /* center vertically */
              left-8                 /* push in from left */
              transform -translate-y-1/2 md:-translate-x-16
                                   /* true vertical center & pull into image 4rem */
              w-full md:w-2/3        /* cards occupy left 2/3 of wrapper */
              space-y-8              /* gap between each card */
              z-10                   /* above the image */
            "
          >
            {products.map((p) => (
              <div key={p.title} className="bg-white p-8 rounded-xl">
                {/* Red accent bar */}
                <div className="w-12 h-2 bg-blue-500 mb-4" />

                {/* Title & description */}
                <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {p.title}
                </h3>
                

                {/* CTA */}
                <a
                  href={p.link}
                  className="inline-block px-10 py-2 bg-blue-500 text-white font-semibold rounded-full hover:bg-blue-600 transition"
                >
                  View more
                </a>
              </div>
              {/* Optional description below */}
               <p className="text-gray-600">
              {p.description}
              </p>
              </div>
            ))}
          </div>
        </div>

        {/* ───────── Mobile fallback: stack image then cards ───────── */}
        <div className="mt-8 md:hidden space-y-8">
          <img
            src="/images/productbanner.jpg"
            alt="Passive cooling technology"
            className="w-full h-auto object-cover rounded-2xl"
          />
          {products.map((p) => (
            <div key={p.title} className="bg-white p-8 rounded-xl">
              <div className="w-12 h-1 bg-red-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {p.title}
              </h3>
              
              <a
                href={p.link}
                className="inline-block px-6 py-2 bg-red-500 text-white font-semibold rounded-full hover:bg-red-600 transition"
              >
                View more
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}