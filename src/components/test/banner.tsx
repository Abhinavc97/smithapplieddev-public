'use client';
import React, { useState, useEffect, useRef } from 'react';

const ZeroIdeologyVisual = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [currentValues, setCurrentValues] = useState({
    maintenance: 125000,
    operations: 87500,
    power: 45000
  });
  const [visibleMetrics, setVisibleMetrics] = useState({
    maintenance: false,
    operations: false,
    power: false
  });
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef(null);

  const initialValues = {
    maintenance: 125000,
    operations: 87500,
    power: 45000
  };

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer to trigger animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setTimeout(() => {
              startStaggeredAnimation();
              setHasAnimated(true);
            }, 500);
          }
        });
      },
      {
        threshold: 0.4,
        rootMargin: '-50px 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const startStaggeredAnimation = () => {
    // Show metrics one by one with delay
    setTimeout(() => setVisibleMetrics(prev => ({ ...prev, maintenance: true })), 200);
    setTimeout(() => setVisibleMetrics(prev => ({ ...prev, operations: true })), 800);
    setTimeout(() => setVisibleMetrics(prev => ({ ...prev, power: true })), 1400);
    
    // Start counting down after all metrics are visible
    setTimeout(() => setIsAnimating(true), 2000);
  };

  // Animation logic
  useEffect(() => {
    if (isAnimating) {
      const duration = 4000;
      const steps = 80;
      const stepDuration = duration / steps;
      
      let step = 0;
      const interval = setInterval(() => {
        step++;
        const progress = step / steps;
        const easeOutProgress = 1 - Math.pow(1 - progress, 3);
        
        setCurrentValues({
          maintenance: Math.round(initialValues.maintenance * (1 - easeOutProgress)),
          operations: Math.round(initialValues.operations * (1 - easeOutProgress)),
          power: Math.round(initialValues.power * (1 - easeOutProgress))
        });
        
        if (step >= steps) {
          clearInterval(interval);
          setIsAnimating(false);
        }
      }, stepDuration);
      
      return () => clearInterval(interval);
    }
  }, [isAnimating]);

  const reset = () => {
    setCurrentValues(initialValues);
    setIsAnimating(false);
    setHasAnimated(false);
    setVisibleMetrics({
      maintenance: false,
      operations: false,
      power: false
    });
  };

  const formatNumber = (num:number) => {
    return num.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Transparent Window Container */}
        <div 
          ref={sectionRef}
          className="relative rounded-3xl overflow-hidden shadow-2xl"
          style={{ height: '80vh', minHeight: '600px' }}
        >
          {/* Background Image Layer with extended height for parallax */}
          <div 
            className="absolute z-0"
            style={{
              top: '-80%',
              left: '0',
              right: '0',
              height: '150%',
              backgroundImage: 'url("images/bannerbg.jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              transform: `translateY(${scrollY * 0.5}px)`,
              willChange: 'transform'
            }}
          />
          
          {/* Dark Overlay */}
          <div className="absolute inset-0 z-10 bg-gradient-to-br from-black/60 via-black/50 to-black/70" />
          
          {/* Content Layer */}
          <div className="relative z-20 h-full flex items-center justify-center p-8 md:p-16">
            <div className="max-w-6xl w-full">
              {/* Header */}
              <div className="text-left mb-16">
                <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-4 tracking-tight">
                  We Believe in <span className="font-black">ZERO</span>
                </h1>
                <p className="text-xl md:text-2xl text-white/90 font-light">
                  We believe in operational excellence
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
                {/* Maintenance */}
                <div className={`text-left transition-all duration-1000 transform ${
                  visibleMetrics.maintenance 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}>
                  <div className="text-lg md:text-xl text-white/70 font-normal mb-4">
                    Annual Maintenance
                  </div>
                  <div className={`text-6xl md:text-7xl font-bold text-white mb-2 transition-all duration-1000 ${
                    currentValues.maintenance === 0 ? 'text-green-400' : ''
                  }`}>
                    ${formatNumber(currentValues.maintenance)}
                  </div>
                  <div className="text-sm md:text-base text-white/60">
                    {currentValues.maintenance === 0 ? 'Complete elimination' : 'Traditional cost'}
                  </div>
                </div>

                {/* Operations */}
                <div className={`text-left transition-all duration-1000 transform ${
                  visibleMetrics.operations 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}>
                  <div className="text-lg md:text-xl text-white/70 font-normal mb-4">
                    Monthly Operations
                  </div>
                  <div className={`text-6xl md:text-7xl font-bold text-white mb-2 transition-all duration-1000 ${
                    currentValues.operations === 0 ? 'text-green-400' : ''
                  }`}>
                    ${formatNumber(currentValues.operations)}
                  </div>
                  <div className="text-sm md:text-base text-white/60">
                    {currentValues.operations === 0 ? 'Fully automated' : 'Ongoing expenses'}
                  </div>
                </div>

                {/* Power */}
                <div className={`text-left transition-all duration-1000 transform ${
                  visibleMetrics.power 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}>
                  <div className="text-lg md:text-xl text-white/70 font-normal mb-4">
                    Power Consumption
                  </div>
                  <div className={`text-6xl md:text-7xl font-bold text-white mb-2 transition-all duration-1000 ${
                    currentValues.power === 0 ? 'text-green-400' : ''
                  }`}>
                    {formatNumber(currentValues.power)}
                  </div>
                  <div className="text-sm md:text-base text-white/60">
                    {currentValues.power === 0 ? 'Self-sustaining' : 'kWh monthly'}
                  </div>
                </div>
              </div>

              {/* Bottom Text */}
              <div className="text-left mt-16 max-w-4xl">
                <p className="text-lg md:text-xl text-white/90 leading-relaxed font-light">
                  Our innovative solutions {`don't`} just reduce costs, they eliminate them entirely. 
                  This {`isn't`} just optimization; {`it's`} transformation to true operational excellence.
                </p>
                
                {/*{hasAnimated && (
                  <button
                    onClick={reset}
                    className="mt-8 px-6 py-3 rounded-full border border-white/30 text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300 backdrop-blur-sm text-sm"
                  >
                    ↻ Replay Animation
                  </button>
                )}*/}
              </div>

              {/* Disclaimer */}
              {hasAnimated && (
                <div className="mt-12 text-left">
                  <p className="text-xs text-white/50 leading-relaxed max-w-3xl">
                    Results based on comprehensive operational analysis and implementation of our zero-maintenance solutions. 
                    Individual results may vary depending on current infrastructure and implementation scope.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default ZeroIdeologyVisual;