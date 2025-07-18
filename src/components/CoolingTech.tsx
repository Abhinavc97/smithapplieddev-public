export default function CoolingTech() {
  return (
   <section id="technology" className="py-24 px-6 bg-gradient-to-r from-black to-gray-800 text-center text-white">
      <h2 className="text-4xl font-bold mb-8">
        Passive Cooling Technology
      </h2>

      <p className="max-w-3xl mx-auto text-gray-300 text-lg mb-12">
       The FastCool™ system passively cools using nighttime ambient temperatures to dissipate heat via a one-way heat pipe system.
        Its insulated design and thermal storage ensure reliable cooling even in extreme daytime heat.
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12">
        <img
          src="/images/cooling-diagram.png"
          alt="Cooling Diagram"
          className="w-full max-w-md rounded-2xl shadow-xl border border-gray-700"
        />

        <ul className="text-left max-w-md space-y-6">
          <li className="border-l-4 pl-4 border-blue-500">
            <strong>No power required:</strong> Works off thermal differentials.
          </li>
          <li className="border-l-4 pl-4 border-blue-500">
            <strong>Consistent temperatures:</strong> Maintains below 25°C even in 50°C ambient.
          </li>
          <li className="border-l-4 pl-4 border-blue-500">
            <strong>Zero maintenance:</strong> No fans, pumps, or moving parts.
          </li>
          <li className="border-l-4 pl-4 border-blue-500">
            <strong>Designed for extremes:</strong> Built for Gulf, desert, and tropical zones.
          </li>
        </ul>
      </div>
    </section>
  );
}