export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription: string[];
  image: string;
  alt: string;
  gallery: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "chartlyx",
    title: "Chartlyx",
    description:
      "A TypeScript-first React charting library built on D3 and published to npm.",
    longDescription: [
      "Chartlyx is a library of composable charts built for React. Its components render typed SVG, so they drop into any React app and can be styled however you like.",
      "It is TypeScript-first, powered by D3, and published to npm so it can be installed with a single command.",
    ],
    image: "/project-1.png",
    alt: "Chartlyx documentation website",
    gallery: ["/gallery/chartlyx-1.png", "/gallery/chartlyx-2.png"],
    stack: ["TypeScript", "React", "D3"],
    liveUrl: "https://chartlyx-docs.vercel.app",
    githubUrl: "https://github.com/Nifemi101/Chartlyx",
  },
  {
    slug: "comfy",
    title: "Comfy",
    description:
      "A hotel management platform for bookings, rooms, guests and payments, built with Next.js and Supabase.",
    longDescription: [
      "Comfy is a hotel management platform that gives staff one place to run a hotel day to day. The dashboard shows revenue, occupancy, check-ins and check-outs at a glance, with a revenue chart for the last seven days and a breakdown of room occupancy.",
      "Beyond the dashboard it covers bookings, rooms, guests and payments.",
    ],
    image: "/project-2.png",
    alt: "Comfy hotel management dashboard",
    gallery: ["/gallery/comfy-1.png", "/gallery/comfy-2.png"],
    stack: ["Next.js", "TypeScript", "Supabase"],
    liveUrl: "https://comfyhotel.vercel.app",
    githubUrl: "https://github.com/Nifemi101/Comfy",
  },
  {
    slug: "rubiks-trainer",
    title: "Rubiks Trainer",
    description:
      "A 3D cube trainer where you can scramble, run moves and watch algorithms like Sune and T-Perm play out.",
    longDescription: [
      "Rubiks Trainer is a 3D 3x3 cube you can control in the browser. Enter moves in standard notation or use the move buttons, adjust the speed, and scramble or reset the cube at any time.",
      "It also includes a library of algorithms, such as Sune, Anti-Sune and T-Perm, which you can set up on the cube and then watch it solve.",
    ],
    image: "/project-3.png",
    alt: "Rubiks cube trainer interface",
    gallery: ["/gallery/rubiks-trainer-1.png", "/gallery/rubiks-trainer-2.png"],
    stack: ["Three.js", "React", "TypeScript"],
    liveUrl: "https://rubiek.vercel.app",
    githubUrl: "https://github.com/Nifemi101/Rubik",
  },
  {
    slug: "lana-eclat",
    title: "Lana Eclat",
    description:
      "A website for the Lana Eclat spa where clients schedule sessions and appointments through email booking.",
    longDescription: [
      "Lana Eclat is a website for a spa, built so clients can book their visit online. Through email booking, a client can schedule a session or appointment.",
    ],
    image: "/project-4.png",
    alt: "Lana Eclat spa booking website",
    gallery: ["/gallery/lana-eclat-1.png", "/gallery/lana-eclat-2.png"],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://lana-eclat.vercel.app",
    githubUrl: "https://github.com/Nifemi101/LanaEclat",
  },
  {
    slug: "apex",
    title: "Apex",
    description:
      "A school management system with result uploads and role-based access for admins, teachers and students.",
    longDescription: [
      "Apex is a school management system with role-based authentication for admins, teachers and students. Each role gets its own access, and the system supports result uploads.",
    ],
    image: "/project-5.png",
    alt: "Apex school management system",
    gallery: ["/gallery/apex-1.png", "/gallery/apex-2.png"],
    stack: ["TypeScript", "Next.js", "Supabase"],
    githubUrl: "https://github.com/Nifemi101/School-Management-",
  },
];