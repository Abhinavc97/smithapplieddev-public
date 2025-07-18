'use client';
import Image from "next/image";

const clients = [
  "/logos/adnoc.jpg",
  "/logos/axis.png",
  "/logos/fotleia.png",
  "/logos/enoc.png",
  "/logos/gasco.png",
  "/logos/petrochem.jpg",
  "/logos/takreer.jpg",
];

export default function ClientMarquee() {
  return (
    <section className="py-16 px-6 bg-white text-center">
      <h2 className="text-3xl md:text-4xl text-black font-bold mb-10">
        Clients who Place their Trust in Us
      </h2>

      <div className="overflow-hidden relative w-full">
        <div className="marquee flex gap-12">
          {[...clients, ...clients].map((src, i) => (
            <div key={i} className="flex-shrink-0">
              <Image
                src={src}
                alt={`Client Logo ${i + 1}`}
                width={160}
                height={80}
                className="object-contain grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}