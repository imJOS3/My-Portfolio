export type Faq = {
  id: string;
  question: string;
  answer: string;
};

export const FAQS: Faq[] = [
  {
    id: "age",
    question: "How old are you?",
    answer:
      "I was born in 2005, so I'm 21. I'm a Software Engineer working with Python, Azure and full stack web development, based in Bogotá.",
  },
  {
    id: "availability",
    question: "What's your availability? When can you start?",
    answer:
      "I'm open to Software Engineer and Full Stack Developer roles now, and we can agree on a start date quickly. Happy to align schedule and start date in the first conversation.",
  },
  {
    id: "languages",
    question: "What languages do you speak, and at what level?",
    answer:
      "Spanish is my native language. English is at a professional working level: I write this site and technical docs in English, and I can interview and collaborate with a team in English. I'm used to reading official documentation in English day to day.",
  },
  {
    id: "location",
    question: "Where are you based? Remote, hybrid, or on-site?",
    answer:
      "I live in Bogotá, Colombia (born and raised in Barranquilla). Remote is my preferred setup, and I'm also open to hybrid or on-site work in Bogotá. For roles outside the city, remote is the best fit.",
  },
  {
    id: "role-type",
    question: "What kind of role are you looking for?",
    answer:
      "A full-time Software Engineer, Full Stack or Backend Developer role, remote or in Bogotá. I'm looking for a team where I can ship real product work — APIs, data models, automation and full stack features — and keep growing as an engineer.",
  },
  {
    id: "education",
    question: "What's your education?",
    answer:
      "Software Engineering at Universidad Manuela Beltrán in Bogotá (expected graduation 2027). I also hold certifications from Cisco (Ethical Hacker), Google Cloud (Computing Foundations), Oracle (Java Foundations) and SENA.",
  },
  {
    id: "focus",
    question: "Are you more backend or frontend?",
    answer:
      "Fullstack with a backend focus. I like APIs, data models, auth, and systems that hold up outside a demo. I also ship the UI when the product needs it — React, TypeScript, and Tailwind are part of my day-to-day.",
  },
  {
    id: "experience",
    question: "Do you have professional work experience?",
    answer:
      "Yes. At Compensar (since November 2026) I build Python automations, automated tests and solutions on Microsoft Azure. Before that, from January to October 2026, I worked in technical support for Vodafone at Konecta, handling incidents under SLAs. I've also shipped full stack products: EcoTurismo (bookings + PostgreSQL), Old West (appointments), Bingo Online (realtime with Socket.io) and NexusFlow. GitHub has the code.",
  },
  {
    id: "stack",
    question: "What's your main stack?",
    answer:
      "React, Next.js and TypeScript on the frontend; Node.js, NestJS, Java/Spring Boot and Python on the backend; PostgreSQL and MySQL; Docker, Git and Microsoft Azure. GCP at a foundations level (Google Cloud Computing Foundations badge on Credly).",
  },
  {
    id: "work-auth",
    question: "Are you authorized to work in Colombia?",
    answer:
      "Yes. I'm Colombian and based in Bogotá, so I can work under any Colombian contract type, and as a contractor for remote international roles. I don't need visa sponsorship for local roles.",
  },
  {
    id: "contact",
    question: "How should I contact you?",
    answer:
      "Email josebenjumea2005@gmail.com or WhatsApp +57 318 289 3475. LinkedIn is linkedin.com/in/jose-benjumea-dev and GitHub is imJOS3. Email is best for recruiting; WhatsApp is fine for a quick first ping.",
  },
  {
    id: "cv-code",
    question: "Where can I see your CV and your code?",
    answer:
      "The CV PDF is on the About section of this site (Open CV). Projects with screenshots and repos are on the homepage coverflow. Code lives at github.com/imJOS3.",
  },
];
