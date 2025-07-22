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
       <div className="mt-4 h-2 w-24 bg-blue-600 mx-auto" />
      <h2 className="text-5xl md:text-5xl text-black font-bold mt-6 mb-25">
        Clients who place their trust in us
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