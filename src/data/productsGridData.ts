interface Product {
  id: number;
  image: string;
  title: string;
  link: string;
  category?: string; // Optional category for filtering
}

interface PortfolioSection {
  title: string;
  subtitle?: string;
  products: Product[];
  gridCols?: string; // Custom grid layout
  accentColor?: string;
}

type PortfolioConfigurations = {
  [key: string]: PortfolioSection;
};

export const portfolioConfigurations: PortfolioConfigurations = {
  // Your current ABB/general product portfolio
  '/showers': {
    title: "Product portfolio",
    products: [
      {
        id: 1,
        image: "/images/sa/passivecooled.png",
        title: "Passive Cooled Safety Tank Shower",
        link: "/showers/passiveshower",
        category: "tank shower"
      },
      {
        id: 2,
        image: "/images/sa/hybridshower.png",
        title: "Hybrid Cooled Safety Tank Shower",
        link: "/showers/hybridshower",
        category: "tank shower"
      },
      {
        id: 3,
        image: "/images/sa/portableshower.png",
        title: "Portable Emergency Safety Shower",
        link: "/showers/portableshower",
        category: "portable shower"
      },
      {
        id: 4,
        image: "/images/sa/tubularshower1.png",
        title: "Tubular Safety Shower",
        link: "/showers/tubularshower",
        category: "tubular shower"
      },
      {
        id: 5,
        image: "/images/sa/Passive_Shower_Takreer_2020_04.jpg",
        title: "Emergency Eyewash Station",
        link: "/showers/eyewash",
        category: "eyewash"
      },
      
    ]
  },


  '/cabinets': {
    title: "Product Portfolio",
    products: [
      {
        id: 1,
        image: "/images/sa/cabinet.png",
        title: "Passive Cooled Cabinet and Shelter",
        link: "/cabinets/passivecabinet",
        category: "cabinet"
      },
      
    ],
    
  },


  // Default fallback
  'default': {
    title: "Our Solutions",
    subtitle: "Discover our comprehensive product and service offerings",
    products: [
      {
        id: 1,
        image: "/images/default/safety.jpg",
        title: "Safety Equipment",
        link: "/products/safety",
        category: "safety"
      },
      {
        id: 2,
        image: "/images/default/industrial.jpg",
        title: "Industrial Solutions",
        link: "/products/industrial",
        category: "industrial"
      },
      {
        id: 3,
        image: "/images/default/motors.jpg",
        title: "Motor Solutions",
        link: "/products/abb-motors",
        category: "motors"
      },
      {
        id: 4,
        image: "/images/default/services.jpg",
        title: "Professional Services",
        link: "/services",
        category: "services"
      }
    ],
    gridCols: "lg:grid-cols-2"
  }
};

export type { Product, PortfolioSection };