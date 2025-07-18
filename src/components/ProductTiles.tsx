export default function ProductTiles() {
  const products = [
    {
      title: "Emergency Showers",
      description: "Durable, weather-proof safety showers engineered for rapid response.",
      image: "/images/passive-cooled.png",
      link:"#"
    },
    {
      title: "Eyewash Stations",
      description: "ANSI-compliant eyewash units with self-draining nozzles and easy maintenance.",
      image: "/images/eyewash2.jpg",
      link:"#"
    },
    {
      title: "Cooled Cabinets",
      description: "Insulated enclosures with passive cooling technology—no electricity needed.",
      image: "/images/cooling_cabinet1.jpg",
      link:"#"
    },
  ];

  return (
   <section className="bg-black text-white py-20 px-6 md:px-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white">
          Discover Our Range
        </h1>
        <div className="mt-4 h-1 w-24 bg-blue-600 mx-auto rounded-full" />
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
                alt={product.title}
                className="object-contain h-full w-full"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
              <p className="text-sm text-gray-700 mb-4">
                {product.description}
              </p>
              <a
                href={product.link}
                className="inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded transition"
              >
                View products
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}