import { AtSign, GitBranch, Link, Palette, Play } from "lucide-react";

export const siteConfig = {
  name: "Abel Arismendy",
  role: "Product Engineer — Design & Frontend",
  url: "https://abel.arismendy.co",
  email: "abel@arismendy.co",
  location: "Bogotá, Colombia",
  /** Link to the CV. While it is null, the CV links are not shown. */
  cvPath: null as string | null,
  /** Square portrait in public/img, for example "/img/abel.jpg". While it is null, the block is not shown. */
  photo: null as string | null,
  description:
    "Product engineer in Bogotá who designs interfaces and ships them. Case study: Chamo, a personal finance app that knows when to ask.",
  analyticsId: "G-4MHXGWPL5S",
  linkedin: "https://www.linkedin.com/in/abelarismendy/",
  social: [
    {
      label: "GitHub",
      href: "https://github.com/abelarismendy/",
      icon: GitBranch
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abelarismendy/",
      icon: Link
    },
    {
      label: "Vimeo",
      href: "https://vimeo.com/abelarismendy",
      icon: Play
    },
    {
      label: "Behance",
      href: "https://www.behance.net/abelarismendy",
      icon: Palette
    },
    {
      label: "Email",
      href: "mailto:abel@arismendy.co",
      icon: AtSign
    }
  ]
} as const;

export const navItems = [
  { key: "projects", href: "#projects" },
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "education", href: "#education" },
  { key: "research", href: "#research" },
  { key: "skills", href: "#skills" },
  { key: "contact", href: "#contact" }
] as const;
