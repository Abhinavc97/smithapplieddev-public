
interface Slide {
  id: number;
  image: string;
  category: string;
  title: string;
  buttonText: string;
  buttonLink: string;
}

type SlideConfigurations = {
  [key: string]: Slide[];
};

export const slideConfigurations: SlideConfigurations = {
  '/showers': [
    {
      id: 1,
      image: "/images/sa/Web Home_Navigation.png",
      category: "Passive Cooled Safety Tank Shower",
      title: "Zero maintenance, full compliance, unmatched reliability",
      buttonText: "Discover PC Safety",
      buttonLink: "/"
    },
    {
      id: 2,
      image: "/images/sa/hybrid_cooled_techology.jpg", 
      category: "Hybrid Cooled Safety Tank Shower",
      title: "Enhancing safety infrastructure with energy-smart hybrid cooling",
      buttonText: "Read more",
      buttonLink: "/"
    },
    {
      id: 3,
      image: "/images/sa/portableshower1.png",
      category: "PSP Safety",
      title: "On-the-Go Safety, No Power Required",
      buttonText: "Learn More",
      buttonLink: "/"
    },
    {
      id: 4,
      image: "/images/sa/tubularshower.png",
      category: "Where Safety Flows First",
      title: "Tubular Safety Shower System",
      buttonText: "Explore now",
      buttonLink: "/"
    }
  ],

  '/cabinets': [
    {
      id: 1,
      image: "/images/sa/cabinet.png",
      category: "Passive Cooled Cabinets & Shelters",
      title: "FastCool™ Technology Inside. Reliability Outside.",
      buttonText: "Engineered for Extremes. Built for Anywhere.",
      buttonLink: "/products/productpage"
    }
  ],
  
  default: [
    {
      id: 1,
      image: "/images/default/hero.jpg",
      category: "Welcome",
      title: "Discover our innovative solutions",
      buttonText: "Get Started",
      buttonLink: "/products"
    }
  ]
};

export type { Slide };