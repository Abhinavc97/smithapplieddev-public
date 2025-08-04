interface ProductBenefit {
    title: string;
    description: string;
}

interface ProductSpecification {
    property: string;
    value: string;
}

interface DetailedProductContent {
    // Video section
    videoId: string;
    videoThumbnail: string;
    videoTitle?: string;

    // Main content section
    title: string;
    subtitle: string;
    description: string[];
    ctaText: string;
    ctaLink?: string;

    // Benefits section
    benefitsTitle: string;
    benefitsImage: string;
    benefits: ProductBenefit[];

    // Performance/Specifications section
    performanceTitle: string;
    performanceSubtitle: string;
    specifications: ProductSpecification[];

    // Optional customization
    accentColor?: string;
    showGraphics?: boolean;
}

type DetailedProductConfigurations = {
    [key: string]: DetailedProductContent;
};

export const detailedProductConfigurations: DetailedProductConfigurations = {
    // Your current Passive Cooled Emergency Shower content
    '/showers/passiveshower': {
        videoId: "YNrvyRLBS2Y",
        videoThumbnail: "/images/sa/hybrid_cooled_techology.jpg",
        videoTitle: "Passive Cooled Emergency Shower Overview",

        title: "Passive Cooled Emergency Shower",
        subtitle: "Instant setup, adaptive cooling, engineered for extreme conditions",
        description: [
            "{`Smith's`} breakthrough FastCool™ Safety Tank Showers combine patented passive cooling technology with rugged, high-durability construction in a simple plug-and-play system. Ideal for remote sites, hazardous zones, and extreme climates, they eliminate energy consumption, require no maintenance, and deliver compliant performance—anytime, anywhere.",
            "Industrial customers needed emergency safety systems that perform reliably in extreme heat, require no power, and are effortless to install. Smith worked closely with safety officers and plant engineers to develop the FastCool™ Safety Tank Shower—a passively cooled solution that sets a new standard for performance in oil & gas, mining, chemical manufacturing, and other high-risk sectors. Its compact footprint and plug-and-play design make it easy to install with no wiring, no commissioning, and zero maintenance.",
            "Our patented cooling technology maintains ANSI Z358.1 compliant water temperatures, even during peak summer without using electricity. Built from corrosion-resistant GRP and optional stainless steel, FastCool™ ensures uninterrupted safety readiness and maximum operational uptime. For customers with unique site needs, Smith offers custom fabrication to ensure a perfect fit for any environment."
        ],
        ctaText: "Learn how FastCool™ helps you stay compliant, resilient, and ready",
        ctaLink: "/contact",

        benefitsTitle: "Key Customer Benefits",
        benefitsImage: "/images/sa/Web Home_Navigation.png",
        benefits: [
            {
                title: "Straightforward installation",
                description: "Plug-and-play design allows for fast setup with no electrical connection, making it ideal for both new and retrofit installations."
            },
            {
                title: "Zero energy consumption",
                description: "Patented FastCool™ technology cools water without electricity or moving parts, cutting operating costs and environmental impact."
            },
            {
                title: "Maintenance-free operation",
                description: "No pumps, no compressors, no worries — the system is built for long-term reliability with zero maintenance requirements."
            },
            {
                title: "Compact and robust",
                description: "GRP tank and corrosion-resistant cooling units are engineered for extreme environments with high durability and structural strength."
            },
            {
                title: "Suitable for any site",
                description: "Certified for both hazardous and non-hazardous areas due to its non-electrical operation and robust construction."
            },
            {
                title: "Clean, modular design",
                description: "A sleek, integrated system that requires no external chillers or bulky add-ons — it fits effortlessly into any safety infrastructure."
            }
        ],

        performanceTitle: "Performance range",
        performanceSubtitle: "Smith passive-cooled safety shower specification",
        specifications: [
            { property: "Maximum operating temperature", value: "60°C" },
            { property: "Material of construction", value: "GRP / Stainless Steel (optional)" },
            { property: "Shower flow rate", value: "76 liters/min" },
            { property: "Eye/face wash flow rate", value: "12 liters/min" },
            { property: "Tank volume", value: "1200 or 1500 liters" },
            { property: "Dimensions (H × W × D)", value: "4100 mm × 1320 mm × 1320 mm" },
            { property: "Empty weight", value: "360 kg (including passive cooler)" },
            { property: "Water temperature compliance", value: "Within ANSI Z358.1 limits" }
        ],
        showGraphics: true
    },

    '/showers/hybridshower': {
        videoId: "YNrvyRLBS2Y",
        videoThumbnail: "/images/sa/hybrid_cooled_techology.jpg",
        videoTitle: "Passive Cooled Emergency Shower Overview",


        title: "Hybrid Cooled Emergency Shower",
        subtitle: "Smarter cooling, reduced energy, engineered for demanding environments",
        description: [
            "{`Smith’s`} Hybrid Cooled Safety Tank Shower redefines energy-efficient safety systems by combining our patented passive cooling with an ultra-efficient chiller—consuming only 1/5th the power of traditional cooling systems. Designed to thrive in the harshest climates, it meets ANSI Z358.1 requirements while cutting operational overhead dramatically.",
            "Engineered with installation ease in mind, this ATEX-compliant system features a compact, tank-mounted chiller that eliminates the need for ground-mounted equipment or extensive piping. The result is a plug-and-play safety solution that slashes installation time, reduces footprint, and boosts long-term reliability.",
            "By removing over 60% of conventional moving parts, the hybrid system ensures higher uptime, lower maintenance, and stronger performance. Whether in Zone 1 or Zone 2 environments, {`Smith’s`} hybrid-cooled showers deliver unmatched safety, energy efficiency, and compliance in a single streamlined package."
        ],
        ctaText: "Discover how our hybrid cooling system can cut your energy use by 80%",
        ctaLink: "/contact",

        benefitsTitle: "Key Customer Benefits",
        benefitsImage: "/images/sa/hybrid_cooled_techology.jpg",
        benefits: [
            {
                title: "80% lower energy consumption",
                description: "Combines passive and active cooling to consume only one-fifth the power of traditional chiller-based systems."
            },
            {
                title: "Compact, zero-ground footprint",
                description: "The tank-mounted chiller eliminates the need for separate ground space and reduces civil work during installation."
            },
            {
                title: "Fast and simplified installation",
                description: "Integrated chiller and tank system means no additional plumbing or separate units—just plug and protect."
            },
            {
                title: "Enhanced reliability",
                description: "Redesigned to eliminate 60% of moving parts, drastically improving long-term performance and minimizing breakdowns."
            },
            {
                title: "Extreme environment ready",
                description: "Certified for both Zone 1 and Zone 2, with a durable build that handles temperatures from -5°C to +60°C."
            },
            {
                title: "Advanced temperature control",
                description: "Allows water temperature to be set precisely between +25°C and +36°C for compliant, ready-on-demand safety."
            }
        ],

        performanceTitle: "Performance range",
        performanceSubtitle: "Smith hybrid-cooled safety shower specification",
        specifications: [
            { property: "Environment", value: "Zone 1 and Zone 2" },
            { property: "Tank capacity", value: "350 to 2000 liters" },
            { property: "Total power consumption", value: "< 400 Watts" },
            { property: "Tank water temperature setting", value: "+25°C to +36°C" },
            { property: "Power supply", value: "220 (± 30V) / 1 or 3 Ph / 50 or 60 Hz" },
            { property: "Material of construction", value: "< SS316L" },
            { property: "Ambient limits", value: "-5°C to +60°C" },
            { property: "Compliance", value: "Meets ANSI Z358.1 requirement" },
            { property: "Warranty", value: "Superior product warranty coverage" }
        ],
        showGraphics: true

    },

    '/showers/portableshower': {
  videoId: "INSERT_YOUTUBE_VIDEO_ID_HERE",
  videoThumbnail: "/images/sa/portableshower1.png",
  videoTitle: "Portable Passive Safety Shower Overview",

  title: "Portable Passive Cooled Safety Shower",
  subtitle: "Safety on the move, powered by zero-energy cooling",
  description: [
    "Introducing the Passive Cooled Portable Safety Shower by Smith Applied Solutions — a breakthrough in mobile emergency safety. Designed for field and facility use alike, it provides rapid decontamination when and where {`it’s`} needed most. With no need for external power, it ensures safety even in remote or unpredictable environments.",
    "Equipped with our FastCool™ passive cooling system, this unit maintains tank water temperatures within ANSI Z358.1 limits—ready for action even in peak summer heat. Its compact design ensures high mobility, making it ideal for dynamic work zones or temporary operations.",
    "Optional safety enhancements like foot pedal actuators, drench hoses, scald protection valves, and in-line strainers provide configurable protection to match site-specific needs. Whether stationed or in transit, this portable unit brings reliable, maintenance-free safety directly to the point of risk."
  ],
  ctaText: "Ask us how to deploy portable safety that never needs power",
  ctaLink: "/contact",

  benefitsTitle: "Key Customer Benefits",
  benefitsImage: "/images/sa/portableshower1.png",
  benefits: [
    {
      title: "Power-free cooling on the move",
      description: "FastCool™ passive cooling keeps water safe and ANSI-compliant without electricity or active systems."
    },
    {
      title: "Always deployment-ready",
      description: "Delivers safe water temperatures even under high ambient heat, so it's always ready for emergency use."
    },
    {
      title: "Highly mobile design",
      description: "Compact and durable — easily repositionable across job sites or facility zones without setup downtime."
    },
    {
      title: "Customizable safety options",
      description: "Add-ons like foot pedals, drench hoses, and scald protection valves can be integrated to meet operational needs."
    },
    {
      title: "Built for rugged environments",
      description: "Stainless steel or GRP construction withstands corrosion, impacts, and exposure to industrial chemicals."
    },
    {
      title: "No installation required",
      description: "Pre-assembled and plug-and-go — just fill and connect to water supply to begin use."
    }
  ],

  performanceTitle: "Performance range",
  performanceSubtitle: "Smith portable passive-cooled safety shower specification",
  specifications: [
    { property: "Operating pressure", value: "5 bar (g)" },
    { property: "Tank volume", value: "150 liters" },
    { property: "Water temperature", value: "Close to average nighttime temperature" },
    { property: "Material of construction", value: "Stainless Steel / GRP" },
    { property: "Shower flow rate", value: "15 US gallons per minute" },
    { property: "Eye/face wash flow rate", value: "3 US gallons per minute" },
    { property: "Compliance", value: "Meets ANSI Z358.1 requirement" },
    { property: "Warranty", value: "Superior product warranty coverage" },
    { property: "Supply connection", value: "1/2” NPT (or as per customer specification)" }
  ],
  showGraphics: true
},

'/showers/tubularshower': {
  videoId: "INSERT_YOUTUBE_VIDEO_ID_HERE",
  videoThumbnail: "/images/sa/tubularshower1.png",
  videoTitle: "Tubular Safety Shower Overview",

  title: "Tubular Safety Shower",
  subtitle: "Engineered for reliability, built to ANSI safety standards",
  description: [
    "{`Smith’s`} Tubular Safety Shower offers a high-performance emergency decontamination solution {`that’s`} ANSI Z358.1-2014 compliant and built to withstand the rigors of industrial environments. Whether {`it’s`} chemical exposure or eye emergencies, this system ensures uniform water coverage for rapid and thorough response.",
    "The corrosion-resistant stainless steel construction enhances system longevity, while optional features like a scald protection valve, freeze protection, drench hose, and in-line strainers make it adaptable to any safety-critical site. Designed with user comfort and safety in mind, this unit delivers consistent flow and controlled temperature for maximum protection.",
    "With stainless steel pedal actuators, top or side inlets, and high-flow showerheads, {`Smith’s`} Tubular Shower System blends robust hardware with intuitive functionality—ensuring {`you’re`} protected when seconds count."
  ],
  ctaText: "Get safety that flows with precision and reliability",
  ctaLink: "/contact",

  benefitsTitle: "Key Customer Benefits",
  benefitsImage: "/images/sa/tubularshower.png",
  benefits: [
    {
      title: "ANSI Z358.1-2014 compliant",
      description: "Fully meets the latest ANSI standards for emergency eyewash and shower equipment performance."
    },
    {
      title: "Consistent decontamination flow",
      description: "Tubular showerhead delivers a uniform spray pattern to ensure fast and effective rinsing in emergencies."
    },
    {
      title: "Thermal scald protection",
      description: "Optional scald protection valve maintains safe water temperatures to prevent thermal injuries during use."
    },
    {
      title: "Stainless steel construction",
      description: "Built using SS316L components for superior corrosion resistance and long service life in harsh environments."
    },
    {
      title: "Enhanced usability options",
      description: "Can be configured with foot pedal actuators, drench hoses, in-line strainers, and freeze protection valves."
    },
    {
      title: "Flexible installation",
      description: "Compatible with 1-1/4\" NPT top or side inlets for easy integration into any site layout."
    }
  ],

  performanceTitle: "Performance range",
  performanceSubtitle: "Smith tubular safety shower specification",
  specifications: [
    { property: "Pipework & fittings", value: "Stainless Steel SS316L" },
    { property: "Showerhead", value: "Stainless steel with 20 GPM flow regulator" },
    { property: "Water supply", value: "1-1/4\" NPT female threaded, top or side inlet" },
    { property: "Eyewash", value: "SS316 bowl and nozzles, 0.4 GPM flow regulators" },
    { property: "Scald protection valve (SPV)", value: "Thermally actuated, opens at 105°F" }
  ],
  showGraphics: true
},

'/showers/eyewash': {
  videoId: "INSERT_YOUTUBE_VIDEO_ID_HERE",
  videoThumbnail: "/images/sa/eyewash.png",
  videoTitle: "Emergency Eyewash Station Overview",

  title: "Emergency Eyewash Station",
  subtitle: "Safeguarding vision, engineered for rapid response",
  description: [
    "{`Smith’s`} Emergency Eyewash Station provides immediate relief and effective rinsing in the event of chemical or particulate exposure to the eyes. Designed with precision and reliability, it ensures quick decontamination and complies fully with ANSI Z358.1-2014 standards.",
    "Crafted from corrosion-resistant SS316L and equipped with pressure and flow controls, the unit delivers a safe, steady stream of water. {`It’s`} easy to activate via foot pedal or hand operation, enabling fast action when it matters most.",
    "Optional safety enhancements—such as scald protection valves, freeze protection, in-line strainers, and drench hoses—allow the system to adapt to the specific safety demands of your industrial environment. Built for durability, trusted for performance."
  ],
  ctaText: "Protect your {`team’s`} most critical sense with Smith eyewash stations",
  ctaLink: "/contact",

  benefitsTitle: "Key Customer Benefits",
  benefitsImage: "/images/sa/eyewash.png",
  benefits: [
    {
      title: "Fast and intuitive activation",
      description: "Designed for immediate use with easy-to-reach hand or foot controls—critical for emergency situations."
    },
    {
      title: "Corrosion-resistant construction",
      description: "Manufactured from SS316L stainless steel, ensuring long-term durability in harsh industrial settings."
    },
    {
      title: "Scald protection valve",
      description: "Optional SPV prevents water temperatures from exceeding safe limits, protecting users from thermal injury."
    },
    {
      title: "Flow control and debris filtration",
      description: "Built-in PRV, internal flow controls, and filters ensure a gentle, uninterrupted flow of clean water."
    },
    {
      title: "Full ANSI Z358.1-2014 compliance",
      description: "Tested and built to exceed regulatory standards for emergency eyewash and safety equipment."
    },
    {
      title: "Customizable safety add-ons",
      description: "Foot pedal actuator, drench hose, freeze protection, and inline strainer options to meet your site’s safety protocols."
    }
  ],

  performanceTitle: "Performance range",
  performanceSubtitle: "Smith emergency eyewash station specification",
  specifications: [
    { property: "Pipework & fittings", value: "Stainless Steel SS316L" },
    { property: "Bowl", value: "Stainless steel bowl" },
    { property: "Water supply", value: "1/2\" NPT female threaded, stainless steel inlet" },
    { property: "Drain water", value: "1-1/4\" NPT female outlet" },
    { property: "Spray head assembly", value: "SS316 heads with dust covers, internal flow control (0.4 GPM), and debris filters" },
    { property: "PRV", value: "Pressure/flow reducing valve included" },
    { property: "Scald protection valve (SPV)", value: "Thermally actuated, opens fully at 105°F" }
  ],
  showGraphics: true
},

'/cabinets/passivecabinet': {
  videoId: "INSERT_YOUTUBE_VIDEO_ID_HERE",
  videoThumbnail: "/images/sa/cabinet.png",
  videoTitle: "PC Series Passive Cooled Cabinets and Shelters Overview",

  title: "PC Series – Passive Cooled Cabinets & Shelters",
  subtitle: "Power-free thermal protection built for extreme environments",
  description: [
    "Smith Applied Solutions proudly presents the PC Series — a line of passively cooled cabinets and shelters engineered to protect mission-critical electronics and systems in off-grid and harsh environments. Equipped with our patented FastCool™ technology, these enclosures maintain internal air temperatures without any electrical input or moving parts.",
    "By using night-time ambient cooling and a sealed heat pipe system, the PC Series keeps sensitive equipment safe from overheating—even in peak summer heat. Designed for use in both hazardous and non-hazardous zones, these solutions are ideal for remote infrastructure applications where uptime and simplicity matter most.",
    "Constructed with UV- and corrosion-resistant GRP or optional stainless steel, each cabinet is optimized for longevity and low maintenance. Whether you need instrument shelters, telecom enclosures, or battery room protection, the PC Series provides energy-efficient, scalable performance that helps extend the life of your equipment."
  ],
  ctaText: "Explore how PC Series enclosures can protect your operations with zero power",
  ctaLink: "/contact",

  benefitsTitle: "Key Customer Benefits",
  benefitsImage: "/images/sa/cabinet.png",
  benefits: [
    {
      title: "Zero-energy cooling",
      description: "FastCool™ technology uses night-time ambient temperatures and a heat pipe system to maintain ideal conditions without electricity."
    },
    {
      title: "Extreme climate durability",
      description: "Rated from -65°C to +100°C with exceptional weather resistance and thermal insulation using PU foam-filled GRP panels."
    },
    {
      title: "Highly configurable design",
      description: "Available in custom sizes and layouts for shelters, enclosures, or cabinets across telecom, industrial, and utility applications."
    },
    {
      title: "Resilient composite construction",
      description: "Made from UV-resistant, corrosion-proof GRP with optional stainless steel construction for added ruggedness."
    },
    {
      title: "Safe for hazardous environments",
      description: "Anti-static, fire-retardant, and compliant with IEC-60079-0 and BS 476: Part 7 Class 2 safety standards."
    },
    {
      title: "Maintenance-free reliability",
      description: "No moving parts, no energy consumption, and no service interruptions — ideal for remote or unattended sites."
    }
  ],

  performanceTitle: "Performance range",
  performanceSubtitle: "Smith PC Series passive cabinet and shelter specification",
  specifications: [
    { property: "Internal cabinet temperature", value: "Within ±3°C of average night-time temperature" },
    { property: "Material of construction", value: "Double wall GRP with 80 mm PU foam (Stainless Steel optional)" },
    { property: "Weatherproofing", value: "Rugged gel coat resistant to seawater, termites, and fungi" },
    { property: "UV resistance", value: "Tested to ASTM G154 for extreme solar durability" },
    { property: "Fire rating", value: "BS 476: Part 7:1997 Class 2 (self-extinguishing)" },
    { property: "Anti-static compliance", value: "As per IEC-60079-0" },
    { property: "IP rating", value: "IP 54 (double door option)" },
    { property: "Temperature range", value: "-65°C to +100°C" }
  ],
  showGraphics: true
},

    // Default fallback
    'default': {
        videoId: "YNrvyRLBS2Y",
        videoThumbnail: "/images/sa/hybrid_cooled_techology.jpg",
        videoTitle: "Product Overview",

        title: "Our Product Solution",
        subtitle: "Engineering excellence for your applications",
        description: [
            "Discover our comprehensive range of engineered solutions designed to meet the most demanding industrial requirements.",
            "Each solution is backed by decades of engineering expertise and continuous innovation."
        ],
        ctaText: "Learn more about our solutions",
        ctaLink: "/contact",

        benefitsTitle: "Key Benefits",
        benefitsImage: "/images/abb/products/abb_lv-titanium_v2_comp.jpg",
        benefits: [
            {
                title: "Proven reliability",
                description: "Engineered and tested for long-term performance in demanding applications."
            },
            {
                title: "Expert support",
                description: "Comprehensive technical support and service throughout the product lifecycle."
            }
        ],

        performanceTitle: "Specifications",
        performanceSubtitle: "General performance characteristics",
        specifications: [
            { property: "Quality standard", value: "ISO 9001 certified" },
            { property: "Service life", value: "20+ years typical" },
            { property: "Support", value: "24/7 technical assistance" }
        ],
        showGraphics: true
    }
};

export type { DetailedProductContent, ProductBenefit, ProductSpecification };