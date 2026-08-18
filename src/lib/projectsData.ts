export interface Project {
  id: string;
  title: string;
  category: 'Healthcare' | 'Real Estate' | 'Restaurant' | 'Gym' | 'Consulting';
  clientType: string;
  tagline: string;
  technologies: string[];
  image: string;
  liveDemoUrl: string;
  featured: boolean;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "medcare-health",
    title: "Dermaé Skin & Wellness Clinic",
    category: "Healthcare",
    clientType: "Medical Clinic & Doctors",
    tagline: "A premium, modern dermatology clinic website designed to build patient trust and make appointment booking effortless. The experience showcases Dr. Aanya Mehta’s expertise, specialized treatments, patient results, clinic facilities, reviews, FAQs, and interactive appointment scheduling through a polished, responsive interface. The project combines strong medical credibility with conversion-focused UX, including treatment modals, before-and-after sliders, interactive galleries, and mobile-first booking actions.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Google Gemini API",
      "Lucide React",
      "Motion"
    ],
    image: "/images/project_medcare.png",
    liveDemoUrl: "https://clinic-eight-xi.vercel.app/",
    featured: true
  },

  {
    id: "real-estate",
    title: "Architectural Masterpieces",
    category: "Real Estate",
    clientType: "Contractor & Real Estate",
    tagline: "A premium dark-themed real estate website featuring elegant gold accents, luxury typography, advanced property search, featured listings, property cards, and interactive scheduling. Designed to deliver a sophisticated, modern experience for high-end real estate brands.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
      "Motion"
    ],
    image: "/images/real-state.png",
    liveDemoUrl: "https://real-state-alpha-topaz.vercel.app/",
    featured: true
  },

  {
    id: "restaurant",
    title: "EMBER & OLIVE Contemporary Kitchen",
    category: "Restaurant",
    clientType: "Restaurant & Cafe",
    tagline: "A premium restaurant website designed to showcase the dining experience with an interactive menu, signature dishes, table reservations, online ordering, chef story, gallery, reviews, and event highlights. Built with a conversion-focused, mobile-friendly experience for seamless discovery and ordering.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
      "Motion"
    ],
    image: "/images/restaurant.png",
    liveDemoUrl: "https://restaurant-ashen-beta.vercel.app/",
    featured: true
  },


  {
    id: "gym",
    title: "TRAIN HARDER, LIVE STRONGER.",
    category: "Gym",
    clientType: "Gym & Fitness",
    tagline: "A high-converting fitness website for a premium strength and conditioning facility, featuring class scheduling, facility showcases, certified coaches, membership plans, transformation stories, testimonials, and free-trial registration. Designed with a bold, energetic, and conversion-focused experience.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
      "Motion"
    ],
    image: "/images/gym.png",
    liveDemoUrl: "https://gym-two-roan.vercel.app/",
    featured: true
  },
];
