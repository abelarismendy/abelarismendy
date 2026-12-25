import type { LucideIcon } from "lucide-react";
import { Boxes, BrainCircuit, Code2, Database, Palette, Sparkles, TerminalSquare } from "lucide-react";
import type { CaseSlug } from "./case-studies";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español"
};

export type Dictionary = {
  nav: {
    about: string;
    experience: string;
    education: string;
    projects: string;
    research: string;
    skills: string;
    contact: string;
  };
  actions: {
    downloadCv: string;
    emailMe: string;
    emailAbel: string;
    getInTouch: string;
    viewWork: string;
    openLinkedin: string;
    openProject: string;
    visit: string;
    readCase: string;
    nextCase: string;
    discussCase: string;
    toTop: string;
    skip: string;
    language: string;
  };
  hero: {
    role: string;
    copy: string;
    profile: { role: string; focus: string; base: string; status: string };
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    photoAlt: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { period: string; title: string; company: string; summary: string }[];
  };
  education: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { period?: string; title: string; place: string; detail: string }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    moreTitle: string;
    cases: { slug: CaseSlug; name: string; description: string; tags: string[]; cover: { src: string; alt: string } }[];
    items: { name: string; href: string; description: string; tags: string[] }[];
  };
  research: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { name: string; href: string; focus: string; summary: string; icon: LucideIcon }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    groups: { title: string; icon: LucideIcon; items: string[] }[];
  };
  contact: { label: string; title: string; titleAction: string; copy: string };
  notFound: { title: string; copy: string; action: string };
};

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      education: "Education",
      projects: "Projects",
      research: "Research",
      skills: "Skills",
      contact: "Contact"
    },
    actions: {
      downloadCv: "View CV",
      emailMe: "Email me",
      emailAbel: "Email Abel",
      getInTouch: "Get in touch",
      viewWork: "View work",
      openLinkedin: "Open LinkedIn",
      openProject: "Open project",
      visit: "Visit",
      readCase: "Read case study",
      nextCase: "Next case",
      discussCase: "Talk about this work",
      toTop: "Go to top",
      skip: "Skip to main content",
      language: "Language"
    },
    hero: {
      role: "Product Engineer — Design & Frontend",
      copy: "I design interfaces and write the code that ships them. I work at Creditop, and on my own I'm building Chamo, a personal finance app.",
      profile: {
        role: "Fullstack & Product",
        focus: "Product · UX · Design systems",
        base: "Bogotá, Colombia",
        status: "Building at Creditop"
      }
    },
    about: {
      eyebrow: "Profile",
      title: "About Abel",
      paragraphs: [
        "I'm a product engineer in Bogotá. I work from the database to the interface, and I treat design as part of engineering from the first day.",
        "I came to engineering from graphic and motion design. That still shapes how I work, whether it's a startup product, an internal tool or a research demo: people should understand it without anyone explaining it to them."
      ],
      photoAlt: "Portrait of Abel Arismendy"
    },
    experience: {
      eyebrow: "Experience",
      title: "Where I've worked",
      intro: "Startups and a university research lab, across product engineering, fullstack work and XR.",
      items: [
        {
          period: "May 2025 - Present",
          title: "Senior Software Engineer",
          company: "Creditop",
          summary:
            "Rebuilt Creditop's web frontend from scratch on a more scalable stack, and added observability and product analytics so the team ships with confidence. I also work across the backend, taking features from idea to production."
        },
        {
          period: "Aug 2024 - Mar 2025",
          title: "Product Engineer",
          company: "Samsam",
          summary:
            "Shipped features across several apps, rebuilt an internal product-creation tool with NestJS and Retool, and set up data ingestion with AI-powered categorization for outlet merchants."
        },
        {
          period: "Jan 2023 - Jul 2024",
          title: "Research Assistant, Grupo IMAGINE",
          company: "Universidad de los Andes",
          summary:
            "Redesigned and built the IMAGINE research group site and the Vivero Virtual platform, and coached 112+ people across four XR bootcamps."
        },
        {
          period: "Feb 2023 - Jul 2024",
          title: "Co-founder & Lead",
          company: "Oasis",
          summary:
            "Co-founded a mixed-reality learning initiative, shaped its brand, and taught up to 50 students in our XR workshops."
        }
      ]
    },
    education: {
      eyebrow: "Education",
      title: "How I trained",
      intro: "An engineering degree, with design and frontend craft picked up along the way.",
      items: [
        {
          period: "2020 - 2025",
          title: "Computer & Systems Engineering",
          place: "Universidad de los Andes",
          detail: "Foundations in algorithms, data structures, and software design (Java, Python, SQL)."
        },
        {
          title: "Design & Web Development",
          place: "Platzi",
          detail: "Frontend, CSS Grid, motion design, and Illustrator."
        },
        {
          title: "Web Design",
          place: "SENA",
          detail: "Certified in web page design."
        }
      ]
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects",
      intro: "A personal finance app with the decisions behind it, and earlier work from the university research lab.",
      moreTitle: "Earlier work",
      cases: [
        {
          slug: "chamo",
          name: "Chamo",
          description: "My personal finance app. It reads bank alerts, sorts the spending and asks when something isn't clear.",
          tags: ["Product design", "AI", "React Native"],
          cover: { src: "/work/chamo-cover-en.webp", alt: "Chamo's review card with a sample expense and the Approve button" }
        },
      ],
      items: [
        {
          name: "Digital Twin Networking Lab",
          href: "https://imagine.uniandes.edu.co/research/mixed-reality/88",
          description:
            "A multi-interface digital twin of the ML340 Networks Lab, bringing IoT, AR, VR, WebXR, and web dashboards together for real-time monitoring.",
          tags: ["Mixed reality", "IoT", "WebXR"],
        },
        {
          name: "Colivri Digital Twin",
          href: "https://imagine.uniandes.edu.co/research/mixed-reality/48",
          description:
            "An open, extensible platform for experimenting with digital twins at COLIVRI, with real-time monitoring, audiovisual simulations, AR equipment context, and historical lab data.",
          tags: ["Mixed reality", "Digital twin", "Research"],
        },
        {
          name: "IMAGINE website redesign",
          href: "https://imagine.uniandes.edu.co/",
          description:
            "A full redesign and rebuild of the IMAGINE research group's website, during my time as a research assistant at Universidad de los Andes.",
          tags: ["React", "Research", "Design system"],
        },
        {
          name: "Vivero Virtual",
          href: "https://viverovirtual.uniandes.edu.co/",
          description:
            "The site for Universidad de los Andes' XR learning and bootcamp initiative, built and shipped end to end.",
          tags: ["Web", "XR", "Education"],
        }
      ]
    },
    research: {
      eyebrow: "Communities",
      title: "Research groups",
      intro: "The communities that shaped how I work in mixed reality, computer vision, AI, and social robotics.",
      items: [
        {
          name: "Oasis",
          href: "https://instagram.com/oasis.uniandes",
          focus: "Mixed reality learning",
          summary: "Co-founder and former lead of a student initiative built around immersive learning.",
          icon: Boxes
        },
        {
          name: "SinfonIA",
          href: "https://sinfoniauniandes.github.io/SinfonIA-web/",
          focus: "AI and social robotics",
          summary:
            "Led the perception area for a Pepper-type social robot, and competed at RoboCup 2023 in Bordeaux, where we took second place in our category.",
          icon: BrainCircuit
        },
        {
          name: "IMAGINE",
          href: "https://imagine.uniandes.edu.co/",
          focus: "Computer vision and mixed reality",
          summary:
            "A research community working on image processing, visualization, and mixed reality at Universidad de los Andes.",
          icon: Sparkles
        }
      ]
    },
    skills: {
      eyebrow: "Capabilities",
      title: "Skills and tools",
      intro: "What I use to design, build and check a product.",
      groups: [
        {
          title: "Frontend and mobile",
          icon: Code2,
          items: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS", "React Router", "Vue.js"]
        },
        {
          title: "Backend and AI",
          icon: Database,
          items: ["NestJS", "Python", "SQL", "Retool", "Convex", "Claude Code", "Codex"]
        },
        {
          title: "Product and design systems",
          icon: Palette,
          items: ["Figma", "Design tokens", "PostHog", "Internal tools"]
        },
        {
          title: "3D, XR and visual design",
          icon: TerminalSquare,
          items: ["Unity", "C#", "Mixed reality", "Computer visualization", "Adobe Suite"]
        }
      ]
    },
    contact: {
      label: "Open to new projects",
      title: "Have something in mind?",
      titleAction: "Let's build it.",
      copy: "A product, a design system, an internal tool or an XR prototype. Tell me what you're building."
    },
    notFound: {
      title: "This page isn't here",
      copy: "The link may be old, or the page may have moved.",
      action: "Back to the portfolio"
    }
  },
  es: {
    nav: {
      about: "Perfil",
      experience: "Experiencia",
      education: "Formación",
      projects: "Proyectos",
      research: "Investigación",
      skills: "Habilidades",
      contact: "Contacto"
    },
    actions: {
      downloadCv: "Ver CV",
      emailMe: "Escríbeme",
      emailAbel: "Escribir a Abel",
      getInTouch: "Hablemos",
      viewWork: "Ver proyectos",
      openLinkedin: "Ver LinkedIn",
      openProject: "Ver proyecto",
      visit: "Visitar",
      readCase: "Leer caso",
      nextCase: "Siguiente caso",
      discussCase: "Hablemos de este trabajo",
      toTop: "Ir al inicio",
      skip: "Saltar al contenido principal",
      language: "Idioma"
    },
    hero: {
      role: "Ingeniero de Producto — Diseño y Frontend",
      copy: "Diseño interfaces y escribo el código que las pone a funcionar. Trabajo en Creditop y, por mi cuenta, construyo Chamo, una app de finanzas personales.",
      profile: {
        role: "Fullstack y Producto",
        focus: "Producto · UX · Sistemas de diseño",
        base: "Bogotá, Colombia",
        status: "Trabajando en Creditop"
      }
    },
    about: {
      eyebrow: "Perfil",
      title: "Sobre Abel",
      paragraphs: [
        "Soy ingeniero de producto en Bogotá. Trabajo desde la base de datos hasta la interfaz, y trato el diseño como parte de la ingeniería desde el primer día.",
        "Llegué a la ingeniería desde el diseño gráfico y de movimiento. Eso todavía marca cómo trabajo, ya sea en un producto de startup, una herramienta interna o un demo de investigación: la gente debería entenderlo sin que nadie se lo explique."
      ],
      photoAlt: "Retrato de Abel Arismendy"
    },
    experience: {
      eyebrow: "Experiencia",
      title: "Dónde he trabajado",
      intro: "Startups y un laboratorio de investigación universitario, entre ingeniería de producto, fullstack y XR.",
      items: [
        {
          period: "May 2025 - Actualidad",
          title: "Ingeniero de software sénior",
          company: "Creditop",
          summary:
            "Reconstruí el frontend web de Creditop desde cero con un stack más escalable, y sumé observabilidad y analítica de producto para que el equipo entregue con confianza. También trabajo en el backend, llevando funcionalidades de la idea a producción."
        },
        {
          period: "Ago 2024 - Mar 2025",
          title: "Ingeniero de producto",
          company: "Samsam",
          summary:
            "Entregué funcionalidades en varias apps, reconstruí una herramienta interna de creación de productos con NestJS y Retool, y monté ingesta de datos con categorización por IA para comercios outlet."
        },
        {
          period: "Ene 2023 - Jul 2024",
          title: "Asistente de investigación, Grupo IMAGINE",
          company: "Universidad de los Andes",
          summary:
            "Rediseñé y construí el sitio del grupo IMAGINE y la plataforma Vivero Virtual, y formé a más de 112 personas en cuatro bootcamps de XR."
        },
        {
          period: "Feb 2023 - Jul 2024",
          title: "Cofundador y líder",
          company: "Oasis",
          summary:
            "Cofundé una iniciativa de aprendizaje en realidad mixta, definí su marca y di clases a grupos de hasta 50 estudiantes en nuestros talleres de XR."
        }
      ]
    },
    education: {
      eyebrow: "Formación",
      title: "Cómo me formé",
      intro: "Un título de ingeniería, más diseño y desarrollo frontend que fui sumando en el camino.",
      items: [
        {
          period: "2020 - 2025",
          title: "Ingeniería de sistemas y computación",
          place: "Universidad de los Andes",
          detail: "Bases en algoritmos, estructuras de datos y diseño de software (Java, Python, SQL)."
        },
        {
          title: "Diseño y desarrollo web",
          place: "Platzi",
          detail: "Frontend, CSS Grid, motion design e Illustrator."
        },
        {
          title: "Diseño web",
          place: "SENA",
          detail: "Certificación en diseño de páginas web."
        }
      ]
    },
    projects: {
      eyebrow: "Trabajo seleccionado",
      title: "Proyectos",
      intro: "Una app de finanzas personales con las decisiones que hay detrás, y trabajo anterior del laboratorio de investigación de la universidad.",
      moreTitle: "Trabajo anterior",
      cases: [
        {
          slug: "chamo",
          name: "Chamo",
          description: "Mi app de finanzas personales. Lee los avisos del banco, ordena los gastos y pregunta cuando algo no está claro.",
          tags: ["Diseño de producto", "IA", "React Native"],
          cover: { src: "/work/chamo-cover-es.webp", alt: "Tarjeta de revisión de Chamo con un gasto de ejemplo y el botón Aprobar" }
        },
      ],
      items: [
        {
          name: "Digital Twin Networking Lab",
          href: "https://imagine.uniandes.edu.co/research/mixed-reality/88",
          description:
            "Gemelo digital multi-interfaz del Laboratorio de Redes ML340, que une IoT, AR, VR, WebXR y tableros web para el monitoreo en tiempo real.",
          tags: ["Realidad mixta", "IoT", "WebXR"],
        },
        {
          name: "Colivri Digital Twin",
          href: "https://imagine.uniandes.edu.co/research/mixed-reality/48",
          description:
            "Plataforma abierta y extensible para experimentar con gemelos digitales en COLIVRI, con monitoreo en tiempo real, simulaciones audiovisuales, contexto AR de equipos y datos históricos.",
          tags: ["Realidad mixta", "Gemelo digital", "Investigación"],
        },
        {
          name: "Rediseño del sitio de IMAGINE",
          href: "https://imagine.uniandes.edu.co/",
          description:
            "Rediseño y reconstrucción completa del sitio del grupo de investigación IMAGINE, mientras fui asistente de investigación en la Universidad de los Andes.",
          tags: ["React", "Investigación", "Sistema de diseño"],
        },
        {
          name: "Vivero Virtual",
          href: "https://viverovirtual.uniandes.edu.co/",
          description:
            "El sitio de la iniciativa de aprendizaje y bootcamps de XR de la Universidad de los Andes, construido y entregado de punta a punta.",
          tags: ["Web", "XR", "Educación"],
        }
      ]
    },
    research: {
      eyebrow: "Comunidades",
      title: "Grupos de investigación",
      intro: "Las comunidades que moldearon mi forma de trabajar en realidad mixta, visión por computador, IA y robótica social.",
      items: [
        {
          name: "Oasis",
          href: "https://instagram.com/oasis.uniandes",
          focus: "Aprendizaje en realidad mixta",
          summary: "Cofundador y ex líder de una iniciativa estudiantil enfocada en el aprendizaje inmersivo.",
          icon: Boxes
        },
        {
          name: "SinfonIA",
          href: "https://sinfoniauniandes.github.io/SinfonIA-web/",
          focus: "IA y robótica social",
          summary:
            "Lideré el área de percepción de un robot social tipo Pepper, y competimos en la RoboCup 2023 en Burdeos, donde quedamos segundos en nuestra categoría.",
          icon: BrainCircuit
        },
        {
          name: "IMAGINE",
          href: "https://imagine.uniandes.edu.co/",
          focus: "Visión por computador y realidad mixta",
          summary:
            "Comunidad de investigación en procesamiento de imágenes, visualización y realidad mixta de la Universidad de los Andes.",
          icon: Sparkles
        }
      ]
    },
    skills: {
      eyebrow: "Capacidades",
      title: "Habilidades y herramientas",
      intro: "Lo que uso para diseñar, construir y revisar un producto.",
      groups: [
        {
          title: "Frontend y móvil",
          icon: Code2,
          items: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS", "React Router", "Vue.js"]
        },
        {
          title: "Backend e IA",
          icon: Database,
          items: ["NestJS", "Python", "SQL", "Retool", "Convex", "Claude Code", "Codex"]
        },
        {
          title: "Producto y sistemas de diseño",
          icon: Palette,
          items: ["Figma", "Tokens de diseño", "PostHog", "Herramientas internas"]
        },
        {
          title: "3D, XR y diseño visual",
          icon: TerminalSquare,
          items: ["Unity", "C#", "Realidad mixta", "Visualización por computador", "Adobe Suite"]
        }
      ]
    },
    contact: {
      label: "Abierto a nuevos proyectos",
      title: "¿Tienes algo en mente?",
      titleAction: "Construyámoslo.",
      copy: "Un producto, un sistema de diseño, una herramienta interna o un prototipo XR. Cuéntame qué estás construyendo."
    },
    notFound: {
      title: "Esta página no está",
      copy: "Puede que el enlace sea viejo o que la página haya cambiado de lugar.",
      action: "Volver al portafolio"
    }
  }
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
