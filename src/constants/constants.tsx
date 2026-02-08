import { Industry, Capability } from "@/types/types";

export const INDUSTRIES: Industry[] = [
  {
    id: "oil-gas",
    title: "Oil & Gas",
    description:
      "Critical components for high-pressure and harsh environments.",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    technicalDetails: [
      "Downhole tools",
      "Valve components",
      "Sensors",
      "High-nickel alloys machining",
    ],
  },
  {
    id: "automotive",
    title: "Automotive",
    description: "Precision fuel injection and electronic systems parts.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop",
    technicalDetails: [
      "Fuel injectors",
      "Transmission pins",
      "Turbocharger components",
      "Brake system parts",
    ],
  },
  {
    id: "medical",
    title: "Medical Devices",
    description: "Surgical instruments and implantable high-precision parts.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
    technicalDetails: [
      "Surgical tool handles",
      "Valves for ventilators",
      "Medical connectors",
      "Titanium components",
    ],
  },
  {
    id: "dental",
    title: "Dental Components",
    description: "Micro-scale components for dental restoration and implants.",
    image:
      "https://images.unsplash.com/photo-1593060550524-cc0973db5902?q=80&w=800&auto=format&fit=crop",
    technicalDetails: [
      "Dental implant screws",
      "Abutments",
      "Prosthetic components",
      "Micro-threading",
    ],
  },
  {
    id: "aerospace",
    title: "Aerospace",
    description: "Lightweight, high-strength components for aviation systems.",
    image:
      "https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800&auto=format&fit=crop",
    technicalDetails: [
      "Actuator parts",
      "Fasteners",
      "Hydraulic connectors",
      "Avionics housing components",
    ],
  },
  {
    id: "micro-mechanical",
    title: "Micro Mechanical Parts",
    description: "Sub-millimeter components with extreme dimensional accuracy.",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=800&auto=format&fit=crop",
    technicalDetails: [
      "Watch components",
      "Miniature gears",
      "Precision pivots",
      "Optical assembly parts",
    ],
  },
  {
    id: "electronics",
    title: "Electronics & Precision Components",
    description:
      "High-conductivity and specialized connectors for high-tech devices.",
    image:
      "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=800&auto=format&fit=crop",
    technicalDetails: [
      "Fiber optic connectors",
      "RF shielding",
      "Heat sinks",
      "Complex housing systems",
    ],
  },
];

export const CAPABILITIES: Capability[] = [
  {
    title: "Swiss-Type CNC Machining",
    description:
      "State-of-the-art sliding headstock machines for parts up to 32mm diameter with extreme precision.",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    title: "High-Volume Production",
    description:
      "Reliable 24/7 manufacturing cycles capable of delivering millions of parts annually with zero compromise on quality.",
    icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  },
  {
    title: "Advanced Metrology",
    description:
      "Coordinate measuring machines (CMM) and optical inspection systems ensuring micron-level compliance.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
];
