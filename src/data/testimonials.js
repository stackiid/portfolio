// =========================================================
//                        TESTIMONIALS
// ---------------------------------------------------------
// Set linkedinEnabled to false to keep an author static.
// The profile also stays static if linkedinUrl is missing or invalid.
// The hero section computes its "average rating" stat directly
// from this array - add a testimonial here and the number
// on the homepage updates on its own, no other file to touch.
// =========================================================

const testimonials = [
  {
    name: "Muhammad Dawood",
    linkedinEnabled: true,
    linkedinUrl: "https://www.linkedin.com/in/idavidkhan/",
    role: "Junior DevOps Engineer",
    avatar: `${import.meta.env.BASE_URL}assets/images/avatars/muhammad-dawood.webp`,
    text: "Ubaid is one of the most creative and inspiring designers I have come across in Swabi. Many developers focus only on code, but he understands the importance of clean UI, thoughtful design, and user experience. His creativity and attention to detail make his work stand out.",
    stars: 5,
  },
  {
    name: "Eshal Khan",
    linkedinEnabled: true,
    linkedinUrl: "https://www.linkedin.com/in/eshalkhan7/",
    role: "CEO of HerDev",
    avatar: `${import.meta.env.BASE_URL}assets/images/avatars/eshal-khan.webp`,
    text: "Ubaid is a skilled Full-Stack Developer and an excellent multitasker. He manages multiple projects with focus and determination, balancing responsibilities while maintaining quality. Even when things seem challenging, he keeps working behind the scenes to deliver results. His dedication and ability to handle pressure truly stand out.",
    stars: 4,
  },
  {
    name: "Suhair (Peter) Ahsan",
    linkedinEnabled: true,
    linkedinUrl: "https://www.linkedin.com/in/suhair-ahsan/",
    role: "Chief Business Officer (CBO), Selvinx",
    avatar: `${import.meta.env.BASE_URL}assets/images/avatars/suhair-ahsan.webp`,
    text: "Ubaid is a dedicated developer with a strong technical foundation and a genuine passion for growth. Beyond his skills, he stands out as a helpful and patient person who supports others and handles challenging situations with tolerance and composure. His character and commitment make him someone with great potential.",
    stars: 5,
  },
  {
    name: "Zaheer Abbas",
    linkedinEnabled: true,
    linkedinUrl: "https://www.linkedin.com/in/zaheer-abbas-890a94240/",
    role: "Full Stack Engineer at EagleSoft Pvt Ltd",
    avatar: `${import.meta.env.BASE_URL}assets/images/avatars/zaheer-abbas.webp`,
    text: "Ubaid has a rare talent for understanding color psychology and translating user expectations into thoughtful designs. He knows how to turn ideas into interfaces that feel exactly right for the audience. His creativity, attention to detail, and ability to understand what users need make him feel more like a magician than a developer.",
    stars: 4,
  },
  {
    name: "Umair Amjad",
    linkedinEnabled: true,
    linkedinUrl: "https://www.linkedin.com/in/umair-amjad-3a4b64205/",
    role: "Software Engineer, formerly at Tech Creator",
    avatar: `${import.meta.env.BASE_URL}assets/images/avatars/umair-amjad.webp`,
    text: "Working with Ubaid has been a genuinely positive experience. He brings clarity, focus, and a strong sense of responsibility to every task. His calm mindset under pressure, thoughtful approach, and ability to handle challenges with patience make him a reliable professional and a valuable person to work with.",
    stars: 5,
  },
];

export default testimonials;
