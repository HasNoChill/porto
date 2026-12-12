import Link from "next/link";
import { projects } from "./data";

// ==========================================
// SKILLS DATA
// ==========================================

const skillCategories = [
  {
    title: "Software",
    description: "Software, programming languages, and tools I use.",
    skills: [
      {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Git",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      { name: "GitHub", logo: "https://cdn.simpleicons.org/github/FFFFFF" },
      {
        name: "MySQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "MariaDB",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mariadb/mariadb-original.svg",
      },
      {
        name: "PostgreSQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      { name: "Microsoft Excel", iconText: "X", iconColor: "#217346" },
      { name: "Microsoft Word", iconText: "W", iconColor: "#2B579A" },
      { name: "Power BI", iconText: "BI", iconColor: "#F2C811" },
      {
        name: "Pandas",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
      },
      {
        name: "NumPy",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
      },
      {
        name: "Matplotlib",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
      },
      {
        name: "Jupyter Notebook",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
      },
      {
        name: "TensorFlow",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
      },
      {
        name: "Keras",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/keras/keras-original.svg",
      },
    ],
  },
  {
    title: "Hard Skills",
    description: "Technical competencies and practical skills.",
    skills: [
      { name: "SQL", icon: "🗄️" },
      { name: "Data Analysis", icon: "📊" },
      { name: "Data Cleaning", icon: "🧹" },
      { name: "Data Visualization", icon: "📈" },
      { name: "Database Management", icon: "💾" },
      { name: "Machine Learning", icon: "🤖" },
      { name: "Data Processing", icon: "⚙️" },
      { name: "ETL Process", icon: "🔄" },
    ],
  },
];

// ==========================================
// SKILL CARD
// ==========================================

function SkillCard({ skill, index }) {
  return (
    <div
      className="skill-floating-card group flex aspect-square flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111827]/80 p-4 text-center backdrop-blur-sm transition duration-300 hover:scale-105 hover:border-blue-500/60 hover:bg-blue-500/10 hover:shadow-xl hover:shadow-blue-500/10"
      style={{
        animationDelay: `${index * 0.2}s`,
        animationDuration: `${4 + (index % 3)}s`,
      }}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 p-3 transition duration-300 group-hover:bg-white/10">
        {skill.iconText ? (
          <span
            className="text-3xl font-extrabold"
            style={{ color: skill.iconColor }}
          >
            {skill.iconText}
          </span>
        ) : skill.logo ? (
          <img
            src={skill.logo}
            alt={skill.name}
            className="h-full w-full object-contain"
            loading="lazy"
          />
        ) : (
          <span className="text-3xl" role="img" aria-label={skill.name}>
            {skill.icon}
          </span>
        )}
      </div>

      <span className="mt-4 text-sm font-semibold leading-5 text-gray-300 transition duration-300 group-hover:text-white">
        {skill.name}
      </span>
    </div>
  );
}

// ==========================================
// CONTACT DATA
// ==========================================

const contacts = [
  {
    name: "LinkedIn",
    username: "dyasbagas",
    description: "Let's connect professionally.",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/dyasbagas/",
    color: "text-[#0A66C2]",
  },
  {
    name: "Email",
    username: "dyasbagas212@gmail.com",
    description: "Send me an email.",
    icon: "mail",
    url: "mailto:dyasbagas212@gmail.com",
    color: "text-blue-400",
  },
  {
    name: "WhatsApp",
    username: "0818 0242 2003",
    description: "Feel free to message me.",
    icon: "whatsapp",
    url: "https://wa.me/6281802422003",
    color: "text-[#25D366]",
  },
  {
    name: "GitHub",
    username: "HasNoChill",
    description: "Explore my repositories.",
    icon: "github",
    url: "https://github.com/HasNoChill/",
    color: "text-white",
  },
];

// ==========================================
// CONTACT ICON
// ==========================================

function ContactIcon({ type }) {
  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (type === "mail") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.48 0 .13 5.35.13 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.84 11.84 0 0 0-3.45-8.42ZM12.05 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.23-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.91 9.88Zm5.43-7.41c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.5 1.7.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.45 11.45 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.13 3.18.77.84 1.22 1.91 1.22 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

// ==========================================
// HOME PAGE
// ==========================================

export default function Home() {
  return (
    <main
      className="relative min-h-screen text-white"
      style={{
        backgroundColor: "#080b14",
        backgroundImage: `
          radial-gradient(ellipse at 15% 10%, rgba(37, 99, 235, 0.20), transparent 40%),
          radial-gradient(ellipse at 85% 35%, rgba(29, 78, 216, 0.13), transparent 40%),
          radial-gradient(ellipse at 50% 90%, rgba(30, 64, 175, 0.12), transparent 45%)
        `,
      }}
    >
      <style>{`
        @keyframes card-float {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -7px; }
        }

        @keyframes hero-float {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -12px; }
        }

        .skill-floating-card,
        .project-floating-card,
        .contact-floating-card {
          animation-name: card-float;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        .hero-photo-wrapper {
          animation: hero-float 5s ease-in-out infinite;
        }

        .hero-photo {
          transition: transform 0.5s ease, filter 0.5s ease;
        }

        .hero-photo-wrapper:hover .hero-photo {
          transform: scale(1.025);
          filter: drop-shadow(0 12px 25px rgba(37, 99, 235, 0.25));
        }

        .hero-underline {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(59, 130, 246, 0.35),
            rgba(96, 165, 250, 1),
            rgba(59, 130, 246, 0.35),
            transparent
          );
          box-shadow: 0 0 18px rgba(59, 130, 246, 0.55);
        }

        @media (prefers-reduced-motion: reduce) {
          .skill-floating-card,
          .project-floating-card,
          .contact-floating-card,
          .hero-photo-wrapper {
            animation: none;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="#home" className="text-xl font-bold">
            DyasBagas<span className="text-blue-500">.</span>
          </Link>

          <div className="flex gap-6 text-sm text-gray-300">
            <Link href="#home" className="hover:text-blue-400">
              Home
            </Link>
            <Link href="#about" className="hover:text-blue-400">
              About
            </Link>
            <Link href="#skills" className="hover:text-blue-400">
              Skills
            </Link>
            <Link href="#projects" className="hover:text-blue-400">
              Projects
            </Link>
            <Link href="#contact" className="hover:text-blue-400">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="flex min-h-screen scroll-mt-20 items-center px-6 pb-16 pt-28"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* INTRODUCTION */}
          <div className="order-2 min-w-0 md:order-1">
            <p className="mb-4 text-blue-400">Hello, I'm</p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-5xl lg:text-6xl">
              <span className="block whitespace-nowrap">Bagas Pramudyas</span>
              <span className="block">Permana</span>
            </h1>

            <h2 className="mt-4 text-2xl font-semibold text-gray-300 md:text-3xl">
              Data Analyst
            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-gray-400">
              I am an Informatics Engineering graduate with an interest in data
              analytics, database management, and machine learning. I enjoy
              transforming raw data into meaningful insights to support better
              decision-making.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#projects"
                className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                View My Projects
              </Link>

              <Link
                href="#contact"
                className="rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:border-blue-500 hover:bg-blue-500/10"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* PROFILE PHOTO */}
          <div className="order-1 flex min-h-[500px] items-center justify-center md:order-2 md:min-h-[560px]">
            <div className="hero-photo-wrapper relative flex w-full max-w-[420px] flex-col items-center justify-center">
              {/* SOFT BLUE GLOW */}
              <div className="absolute top-[20%] h-64 w-64 rounded-full bg-blue-600/20 blur-[100px]" />

              {/* PROFILE IMAGE */}
              <div className="relative z-10 flex h-[390px] w-full items-end justify-center">
                <img
                  src="/profile.png"
                  alt="Bagas Pramudyas Permana"
                  className="hero-photo h-full max-w-full object-contain object-bottom"
                />
              </div>

              {/* MINIMALIST HORIZONTAL LINE */}
              <div className="relative z-10 mt-3 flex w-full flex-col items-center">
                <div className="hero-underline h-[2px] w-52 rounded-full md:w-64" />
                <div className="mt-2 h-3 w-36 rounded-full bg-blue-500/20 blur-md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold">
            About <span className="text-blue-500">Me</span>
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-gray-400">
            I have an academic background in Informatics Engineering and an
            interest in data analytics and technology. I am familiar with data
            processing, SQL, database management, and Python for data analysis
            and machine learning. I am continuously developing my skills through
            projects and practical learning experiences.
          </p>
        </div>
      </section>

      {/* SKILLS & TOOLS */}
      <section
        id="skills"
        className="scroll-mt-24 border-t border-white/10 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              My Technical Expertise
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Skills & <span className="text-blue-500">Tools</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-400">
              Software and technical competencies that I use in programming,
              data analytics, database management, and machine learning.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-sm"
              >
                <div className="mb-7 text-center">
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {category.skills.map((skill, index) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      index={index + categoryIndex * 3}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-24 border-t border-white/10 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold">
            My <span className="text-blue-500">Projects</span>
          </h2>

          <p className="mt-4 text-gray-400">
            Here are some projects I have worked on.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="project-floating-card group rounded-xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:scale-[1.03] hover:border-blue-500/50 hover:bg-white/10 hover:shadow-xl hover:shadow-blue-500/10"
                style={{
                  animationDelay: `${index * 0.3}s`,
                  animationDuration: `${4 + (index % 3)}s`,
                }}
              >
                <p className="text-sm text-blue-400">{project.category}</p>

                <h3 className="mt-3 text-xl font-bold transition group-hover:text-blue-400">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {project.shortDescription}
                </p>

                <p className="mt-6 text-sm font-medium text-blue-400">
                  View Project Details →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-white/10 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Get In Touch
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              Let's Work <span className="text-blue-500">Together.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
              Have a project, collaboration, or opportunity in mind? Feel free
              to reach out through any of the platforms below.
            </p>

            <h3 className="mt-7 text-2xl font-bold">
              DyasBagas<span className="text-blue-500">.</span>
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contacts.map((contact, index) => (
              <a
                key={contact.name}
                href={contact.url}
                target={contact.icon === "mail" ? undefined : "_blank"}
                rel={
                  contact.icon === "mail" ? undefined : "noopener noreferrer"
                }
                className="contact-floating-card group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:scale-[1.03] hover:border-blue-500/50 hover:bg-blue-500/[0.07] hover:shadow-xl hover:shadow-blue-500/10"
                style={{
                  animationDelay: `${index * 0.3}s`,
                  animationDuration: `${4 + (index % 3)}s`,
                }}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 ${contact.color}`}
                  >
                    <ContactIcon type={contact.icon} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-white">{contact.name}</h3>
                    <p className="mt-1 truncate text-sm text-blue-300">
                      {contact.username}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {contact.description}
                    </p>
                  </div>
                </div>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5 shrink-0 text-gray-500 transition group-hover:translate-x-1 group-hover:text-blue-400"
                >
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Bagas Pramudyas. All rights reserved.
      </footer>
    </main>
  );
}
