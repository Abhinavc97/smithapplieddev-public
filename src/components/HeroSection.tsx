'use client';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative h-screen flex flex-col items-center justify-center text-center px-4 bg-gradient-to-b from-black via-gray-900 to-red-900 overflow-hidden -mt-20"
    >
      {/* Cooling animation overlay */}
      <div className="absolute inset-0 cooling-effect" />
      
      {/* Static curved arcs with flowing glow lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <div key={`arc-${i}`} className={`curved-arc arc-${i + 1}`}>
            <div className="glow-line" style={{ animationDelay: `${i * 0.4}s` }} />
          </div>
        ))}
      </div>
      
      {/* Hero content */}
      <div className="relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Revolutionizing Emergency Safety
        </h1>
        <p className="text-xl md:text-2xl max-w-2xl mb-8 text-gray-300">
          Introducing the {`world's`} first <strong>passively cooled</strong> emergency showers and cabinets.
        </p>
        
        <div className="flex gap-4">
          <a
            href="#technology"
            className="px-6 py-3 bg-blue-800 hover:bg-blue-700 text-white rounded-2xl transition"
          >
            Explore Technology
          </a>
          <a
            href="/products"
            className="px-6 py-3 border border-white text-white rounded-2xl transition"
          >
            View Products
          </a>
        </div>
      </div>

      <style jsx>{`
        .cooling-effect {
          background: linear-gradient(to top, 
            rgba(239, 68, 68, 0.3) 0%,
            rgba(251, 146, 60, 0.2) 40%,
            rgba(239, 68, 68, 0.25) 100%
          );
          animation: smoothCooling 10s ease-in-out infinite;
        }
        
        .curved-arc {
          position: absolute;
          border: 4px solid rgba(59, 130, 246, 0.5);
          border-radius: 50%;
          opacity: 0.7;
        }
        
        .arc-1 { top: -800px; left: -900px; width: 2400px; height: 1500px; border-color: rgba(59, 130, 246, 0.5); --arc-radius: 1000px; }
        .arc-2 { top: -800px; left: -900px; width: 2450px; height: 1550px; border-color: rgba(147, 197, 253, 0.5); --arc-radius: 975px; }
        .arc-3 { top: -800px; left: -900px; width: 2500px; height: 1500px; border-color: rgba(30, 144, 255, 0.5); --arc-radius: 950px; }
        .arc-4 { top: -800px; left: -900px; width: 2400px; height: 1600px; border-color: rgba(135, 206, 250, 0.5); --arc-radius: 1050px; }
        .arc-5 { top: -800px; left: -900px; width: 2550px; height: 1650px; border-color: rgba(65, 105, 225, 0.5); --arc-radius: 925px; }
        .arc-6 { top: -800px; left: -900px; width: 2350px; height: 1500px; border-color: rgba(173, 216, 230, 0.5); --arc-radius: 1100px; }
        .arc-7 { top: -800px; left: -900px; width: 2480px; height: 1580px; border-color: rgba(59, 130, 246, 0.4); --arc-radius: 990px; }
        .arc-8 { top: -800px; left: -900px; width: 2620px; height: 1620px; border-color: rgba(147, 197, 253, 0.4); --arc-radius: 960px; }
        .arc-9 { top: -800px; left: -900px; width: 2480px; height: 1680px; border-color: rgba(30, 144, 255, 0.4); --arc-radius: 940px; }
        .arc-10 { top: -800px; left: -900px; width: 2520px; height: 1520px; border-color: rgba(135, 206, 250, 0.4); --arc-radius: 1010px; }
        .arc-11 { top: -800px; left: -900px; width: 2320px; height: 1520px; border-color: rgba(65, 105, 225, 0.4); --arc-radius: 910px; }
        .arc-12 { top: -800px; left: -900px; width: 2480px; height: 1680px; border-color: rgba(173, 216, 230, 0.4); --arc-radius: 1040px; }
        .arc-13 { top: -800px; left: -900px; width: 2560px; height: 1660px; border-color: rgba(59, 130, 246, 0.3); --arc-radius: 980px; }
        .arc-14 { top: -800px; left: -900px; width: 2440px; height: 1640px; border-color: rgba(147, 197, 253, 0.3); --arc-radius: 970px; }
        .arc-15 { top: -800px; left: -900px; width: 2360px; height: 1560px; border-color: rgba(30, 144, 255, 0.3); --arc-radius: 930px; }
        .arc-16 { top: -800px; left: -900px; width: 2440px; height: 1540px; border-color: rgba(135, 206, 250, 0.3); --arc-radius: 1020px; }
        .arc-17 { top: -800px; left: -900px; width: 2510px; height: 1500px; border-color: rgba(65, 105, 225, 0.3); --arc-radius: 900px; }
        .arc-18 { top: -800px; left: -900px; width: 2420px; height: 1520px; border-color: rgba(173, 216, 230, 0.3); --arc-radius: 1060px; }
        
        .glow-dot {
          position: absolute;
          width: 12px;
          height: 12px;
          background: radial-gradient(circle, rgba(147, 197, 253, 1) 0%, rgba(59, 130, 246, 0.8) 50%, transparent 100%);
          border-radius: 50%;
          box-shadow: 
            0 0 20px rgba(147, 197, 253, 1),
            0 0 30px rgba(59, 130, 246, 0.8),
            0 0 40px rgba(30, 144, 255, 0.6);
          left: 50%;
          top: 50%;
          z-index: 10;
          animation: flowAlongArc 8s ease-in-out infinite;
          transform-origin: 0 0;
        }
        
        .arc-2 .glow-dot {
          background: radial-gradient(circle, rgba(30, 144, 255, 1) 0%, rgba(65, 105, 225, 0.8) 50%, transparent 100%);
          animation-duration: 9s;
        }
        
        .arc-3 .glow-dot {
          background: radial-gradient(circle, rgba(135, 206, 250, 1) 0%, rgba(147, 197, 253, 0.8) 50%, transparent 100%);
          animation-duration: 7s;
        }
        
        .arc-4 .glow-dot {
          background: radial-gradient(circle, rgba(65, 105, 225, 1) 0%, rgba(30, 144, 255, 0.8) 50%, transparent 100%);
          animation-duration: 10s;
        }
        
        .arc-5 .glow-dot {
          background: radial-gradient(circle, rgba(173, 216, 230, 1) 0%, rgba(135, 206, 250, 0.8) 50%, transparent 100%);
          animation-duration: 6s;
        }
        
        .arc-6 .glow-dot {
          background: radial-gradient(circle, rgba(59, 130, 246, 1) 0%, rgba(147, 197, 253, 0.8) 50%, transparent 100%);
          animation-duration: 11s;
        }
        
        .arc-7 .glow-dot {
          background: radial-gradient(circle, rgba(147, 197, 253, 1) 0%, rgba(59, 130, 246, 0.8) 50%, transparent 100%);
          animation-duration: 8.5s;
        }
        
        .arc-8 .glow-dot {
          background: radial-gradient(circle, rgba(30, 144, 255, 1) 0%, rgba(65, 105, 225, 0.8) 50%, transparent 100%);
          animation-duration: 9.5s;
        }
        
        .arc-9 .glow-dot {
          background: radial-gradient(circle, rgba(135, 206, 250, 1) 0%, rgba(147, 197, 253, 0.8) 50%, transparent 100%);
          animation-duration: 7.5s;
        }
        
        .arc-10 .glow-dot {
          background: radial-gradient(circle, rgba(65, 105, 225, 1) 0%, rgba(30, 144, 255, 0.8) 50%, transparent 100%);
          animation-duration: 10.5s;
        }
        
        .arc-11 .glow-dot {
          background: radial-gradient(circle, rgba(173, 216, 230, 1) 0%, rgba(135, 206, 250, 0.8) 50%, transparent 100%);
          animation-duration: 6.5s;
        }
        
        .arc-12 .glow-dot {
          background: radial-gradient(circle, rgba(59, 130, 246, 1) 0%, rgba(147, 197, 253, 0.8) 50%, transparent 100%);
          animation-duration: 11.5s;
        }
        
        .arc-13 .glow-dot {
          background: radial-gradient(circle, rgba(147, 197, 253, 1) 0%, rgba(59, 130, 246, 0.8) 50%, transparent 100%);
          animation-duration: 8.2s;
        }
        
        .arc-14 .glow-dot {
          background: radial-gradient(circle, rgba(30, 144, 255, 1) 0%, rgba(65, 105, 225, 0.8) 50%, transparent 100%);
          animation-duration: 9.2s;
        }
        
        .arc-15 .glow-dot {
          background: radial-gradient(circle, rgba(135, 206, 250, 1) 0%, rgba(147, 197, 253, 0.8) 50%, transparent 100%);
          animation-duration: 7.2s;
        }
        
        .arc-16 .glow-dot {
          background: radial-gradient(circle, rgba(65, 105, 225, 1) 0%, rgba(30, 144, 255, 0.8) 50%, transparent 100%);
          animation-duration: 10.2s;
        }
        
        .arc-17 .glow-dot {
          background: radial-gradient(circle, rgba(173, 216, 230, 1) 0%, rgba(135, 206, 250, 0.8) 50%, transparent 100%);
          animation-duration: 6.2s;
        }
        
        .arc-18 .glow-dot {
          background: radial-gradient(circle, rgba(59, 130, 246, 1) 0%, rgba(147, 197, 253, 0.8) 50%, transparent 100%);
          animation-duration: 12s;
        }
        
        @keyframes flowAlongArc {
          0% {
            transform: rotate(225deg) translateX(calc(var(--arc-radius, 900px))) rotate(-225deg) scale(0.5);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: rotate(200deg) translateX(calc(var(--arc-radius, 900px))) rotate(-200deg) scale(1);
          }
          30% {
            transform: rotate(150deg) translateX(calc(var(--arc-radius, 900px))) rotate(-150deg) scale(1.2);
            opacity: 1;
          }
          50% {
            transform: rotate(100deg) translateX(calc(var(--arc-radius, 900px))) rotate(-100deg) scale(1.3);
            opacity: 1;
          }
          70% {
            transform: rotate(50deg) translateX(calc(var(--arc-radius, 900px))) rotate(-50deg) scale(1.2);
            opacity: 1;
          }
          90% {
            transform: rotate(10deg) translateX(calc(var(--arc-radius, 900px))) rotate(-10deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: rotate(-20deg) translateX(calc(var(--arc-radius, 900px))) rotate(20deg) scale(0.5);
            opacity: 0;
          }
        }
        
        @keyframes smoothCooling {
          0% {
            background: linear-gradient(to top, 
              rgba(239, 68, 68, 0.3) 0%,
              rgba(251, 146, 60, 0.2) 40%,
              rgba(239, 68, 68, 0.25) 100%
            );
            opacity: 1;
          }
          20% {
            background: linear-gradient(to top, 
              rgba(239, 68, 68, 0.3) 0%,
              rgba(251, 146, 60, 0.2) 40%,
              rgba(239, 68, 68, 0.25) 100%
            );
            opacity: 0;
          }
          30% {
            background: linear-gradient(to top, 
              rgba(59, 130, 246, 0.4) 0%,
              rgba(147, 197, 253, 0.3) 40%,
              rgba(239, 68, 68, 0.2) 100%
            );
            opacity: 0;
          }
          50% {
            background: linear-gradient(to top, 
              rgba(59, 130, 246, 0.4) 0%,
              rgba(147, 197, 253, 0.3) 40%,
              rgba(239, 68, 68, 0.2) 100%
            );
            opacity: 1;
          }
          70% {
            background: linear-gradient(to top, 
              rgba(59, 130, 246, 0.4) 0%,
              rgba(147, 197, 253, 0.3) 40%,
              rgba(239, 68, 68, 0.2) 100%
            );
            opacity: 0;
          }
          80% {
            background: linear-gradient(to top, 
              rgba(239, 68, 68, 0.3) 0%,
              rgba(251, 146, 60, 0.2) 40%,
              rgba(239, 68, 68, 0.25) 100%
            );
            opacity: 0;
          }
          100% {
            background: linear-gradient(to top, 
              rgba(239, 68, 68, 0.3) 0%,
              rgba(251, 146, 60, 0.2) 40%,
              rgba(239, 68, 68, 0.25) 100%
            );
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}