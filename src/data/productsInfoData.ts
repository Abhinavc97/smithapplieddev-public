// data/productPageData.ts - Simple version with inline types

interface ProductFeature {
  title: string;
  description: string;
}

interface ProductPageContent {
  title: string;
  subtitle: string;
  description: string;
  features: ProductFeature[];
  ctaText: string;
  ctaLink: string;
  accentColor?: string;
}

type ProductConfigurations = {
  [key: string]: ProductPageContent;
};

export const productPageConfigurations: ProductConfigurations = {
  // Your current safety showers content
  '/showers': {
    title: "Safety Showers",
    subtitle: "Transforming safety with precision-engineered tanks and passive cooling innovation",
    description: "Welcome to Smith Applied Solutions, your trusted source for next-generation safety showers engineered for performance and resilience. Our passive and hybrid-cooled systems are built to operate flawlessly in extreme conditions—without relying on external power—making safety more reliable, sustainable, and future-ready.",
    features: [
      {
        title: "Full Climate Resilience",
        description: "Designed for high-heat and off-grid environments, our systems ensure thermal readiness no matter the weather."
      },
      {
        title: "Passive & Hybrid Cooling",
        description: "Choose from zero-power passive systems or hybrid solutions that combine chiller and passive cooling for maximum control."
      },
      {
        title: "Maintenance-Free Operation",
        description: "Engineered with simplicity and durability in mind, our systems require little to no ongoing upkeep."
      },
      {
        title: "Compliance Without Compromise",
        description: "Fully ANSI and OSHA compliant, delivering safe water temperatures even in the harshest environments."
      },
      {
        title: "Scalable Safety Solutions",
        description: "Whether it's a remote facility or a large industrial site, our modular systems adapt to your safety needs with ease."
      }
    ],
    ctaText: "Contact our sales team to find the perfect solution for your needs",
    ctaLink: "/contact"
  },

  // Add more product pages easily
  '/cabinets': {
  title: "Cooled Cabinets & Shelters",
  subtitle: "Preserving critical equipment with zero-power passive cooling technology",
  description:
    "Smith Applied Solutions delivers next-gen enclosures built for extreme environments. Our passively cooled cabinets and shelters use patented FastCool™ technology to maintain optimal internal temperatures without electricity. Perfect for remote or hazardous locations, these solutions extend equipment life, cut maintenance costs, and eliminate reliance on grid power — all while offering rugged, long-lasting protection.",
  features: [
    {
      title: "Electricity-Free Cooling",
      description:
        "FastCool™ uses ambient night temperatures and a heat pipe system to passively cool sensitive equipment — no power required."
    },
    {
      title: "Durable, Harsh-Environment Ready",
      description:
        "GRP or stainless-steel construction resists UV, corrosion, seawater, termites, and fungi — built to perform in the toughest conditions."
    },
    {
      title: "Reliable Temperature Control",
      description:
        "Internal air is maintained within ±3 °C of the previous night’s temperature — even during the hottest daytime conditions."
    },
    {
      title: "Fire Safe and Anti-Static",
      description:
        "Fire retardant (BS 476: Part 7: Class 2) and anti-static (IEC-60079-0) compliance ensures safe deployment in sensitive areas."
    },
    {
      title: "Tailored to Your Needs",
      description:
        "Available in custom sizes and configurations for telecom shelters, analyzer rooms, battery storage, and more."
    }
  ],
  ctaText: "Explore how FastCool™ cabinets can protect your critical systems",
  ctaLink: "/contact"
},


  // Default fallback
  default: {
    title: "Our Solutions",
    subtitle: "Innovative solutions for your industry challenges",
    description: "Discover our comprehensive range of products and services designed to meet your specific needs.",
    features: [
      {
        title: "Expert Engineering",
        description: "Decades of experience in designing and implementing industrial solutions."
      },
      {
        title: "Quality Assurance",
        description: "Rigorous testing and quality control ensure reliable performance."
      }
    ],
    ctaText: "Contact us to learn more",
    ctaLink: "/contact"
  }
};

export type { ProductPageContent, ProductFeature };