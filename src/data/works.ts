export type Work = {
  title: string;
  description: string;
  year: string;
  role: string;
  tags: string[];
  image: string;
  logo: string;
  url?: string;
};

export const works: Work[] = [
  {
    title: "ZEOTON – Gaming Accessories Store",
    description:
      "Gaming accessories e-commerce store for the Pakistani market with category and product browsing, cart, wishlist, product comparison, user login, order tracking and Cash on Delivery checkout.",
    year: "2025",
    role: "Full Stack Developer",
    tags: ["Next.js", "React JS", "Node JS"],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=85",
    logo: "/assets/images/logo/logo-2.svg",
    url: "https://www.zeoton.online/",
  },
  {
    title: "Nadeem Marbles – Tile & Marble Fixing",
    description:
      "Bilingual (English and Urdu) website for a tile and marble installation company in Karachi, with service pages, a design ideas gallery, a blog, an interactive 3D floor preview and a room visualizer.",
    year: "2025",
    role: "Frontend Developer",
    tags: ["Next.js", "React JS", "3D Preview"],
    image: "https://nadeem-marble.vercel.app/images/stock/hero-marble-lobby.webp",
    logo: "/assets/images/logo/logo-2.svg",
    url: "https://nadeem-marble.vercel.app/en",
  },
  {
    title: "Oriel Storefront",
    description:
      "Responsive storefront for a design goods brand with shop and category pages, product pages with an interactive 3D viewer, wishlist, account area and policy pages.",
    year: "2025",
    role: "Frontend Developer",
    tags: ["Next.js", "React JS", "3D Viewer"],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85",
    logo: "/assets/images/logo/logo-2.svg",
    url: "https://oriel-storefront.vercel.app/",
  },
  {
    title: "Mom App",
    description:
      "Cross-platform mobile application supporting mothers with daily tools, reminders and community features, built with a clean and user-friendly interface.",
    year: "2025",
    role: "Mobile Developer",
    tags: ["React Native", "Node JS", "Mobile"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=85",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "Full-Stack Web Applications",
    description:
      "Responsive web applications built with React JS, Next.js, Node.js, and modern API integrations.",
    year: "2025 - Present",
    role: "Full Stack Developer",
    tags: ["React JS", "Next.js", "Node.js"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "REST APIs & Business Dashboards",
    description:
      "Secure backend services, admin dashboards, and third-party integrations for business workflows.",
    year: "2025",
    role: "Backend Developer",
    tags: ["Express.js", "MongoDB", "MySQL"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "Cross-Platform Mobile Apps",
    description:
      "Mobile experiences developed with React Native and connected to reliable Node.js backend services.",
    year: "2024 - 2025",
    role: "Full Stack Developer",
    tags: ["React Native", "REST APIs", "Database"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    logo: "/assets/images/logo/logo-2.svg",
  },
];
