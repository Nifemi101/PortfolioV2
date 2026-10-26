export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    slug: "chartlyx",
    title: "Chartlyx",
    description:
      "A TypeScript-first React charting library built on D3 and published to npm.",
    image: "/project-1.png",
    alt: "Chartlyx documentation website",
  },
  {
    slug: "comfy",
    title: "Comfy",
    description:
      "A hotel management platform for bookings, rooms, guests and payments, built with Next.js and Supabase.",
    image: "/project-2.png",
    alt: "Comfy hotel management dashboard",
  },
  {
    slug: "rubiks-trainer",
    title: "Rubiks Trainer",
    description:
      "A 3D cube trainer where you can scramble, run moves and watch algorithms like Sune and T-Perm play out.",
    image: "/project-3.png",
    alt: "Rubiks cube trainer interface",
  },
  {
    slug: "lana-eclat",
    title: "Lana Eclat",
    description:
      "A website for the Lana Eclat spa where clients schedule sessions and appointments through email booking.",
    image: "/project-4.png",
    alt: "Lana Eclat spa booking website",
  },
  {
    slug: "apex",
    title: "Apex",
    description:
      "A school management system with result uploads and role-based access for admins, teachers and students.",
    image: "/project-5.png",
    alt: "Apex school management system",
  },
];