'use client';

const products = [
  {
    name: "Passive Cooled Safety Tank Shower",
    category: "Emergency Showers",
    image: "/images/passive-cooled.png",
    description:
      "A revolutionary passively cooled emergency shower system, requiring zero power and minimal maintenance.",
    link: "/products/passive_cooled_shower",
  },
  {
    name: "Emergency Tank Shower with Chiller",
    category: "Emergency Showers",
    image: "/images/chiller-shower.png",
    description:
      "An active cooling solution designed for the hottest climates, ensuring water stays within safe temperatures.",
    link: "#",
  },
  {
    name: "Portable Emergency Safety Shower",
    category: "Emergency Showers",
    image: "/images/portable-shower.png",
    description:
      "Ideal for remote or temporary work sites. Compact, mobile, and ready for immediate use.",
    link: "#",
  },
   {
    name: "Tubular Safety Shower",
    category: "Emergency Showers",
    image: "/images/Tubular_shower1.jpg",
    description:
    "The tubular safety shower system is engineered to deliver a consistent and effective water spray for rapid and thorough decontamination in the event of chemical exposure or eye-related emergencies",
    link:"#"
  },
  {
    name: "Passively Cooled Cabinets and Shelters",
    category: "Cooled Cabinets and Shelters",
    image: "/images/cooling_cabinet1.jpg",
    description:"Passively cooled cabinets and shelters, requiring zero power and minimal maintenance",
    link:"#"
  },
  {
    name: "Emergency Eyewash Station",
    category: "Emergency Showers",
    image: "/images/eyewash2.jpg",
    description:"The Emergency Eyewash Station is engineered to deliver a rapid and thorough decontamination in the event of eye-related emergencies",
    link:"#"
  }
];

export default function ProductCatalog() {
  return (
    <section className="bg-transparent text-white -mt-90 py-20 px-6 md:px-16">
      <div className="mb-25">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
          Discover Our Range
        </h1>
        <div className="mt-4 h-1 w-24 bg-blue-600 rounded-full" />
        <p className="text-md mt-4 text-gray-300">
            Beat the competition with our safety equipment, distinguished by its breakthrough tech and assembly-friendliness.
          </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 max-w-7xl mx-auto">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white text-black rounded-lg overflow-hidden shadow-xl hover:shadow-blue-200 transition duration-300 flex flex-col justify-between"
          >
            <div className="bg-black p-4 h-64 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="object-contain h-full w-full"
              />
            </div>
            <div className="p-6">
              <p className="uppercase text-sm text-gray-500 mb-1">{product.category}</p>
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-sm text-gray-700 mb-4">
                {product.description}
              </p>
              <a
                href={product.link}
                className="inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded transition"
              >
                To product
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}