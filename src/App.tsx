import { useEffect, useState, type ReactNode } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Linkedin,
  Mail,
  Sparkles,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Code2,
  ShieldCheck,
  GraduationCap,
  HeartHandshake,
  BadgeCheck,
  Terminal,
  Cpu,
  ExternalLink,
  Lock,
  Award,
  Languages,
  Wrench,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const contacts = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aljawharah-bahashwan',
    icon: Linkedin,
  },
  { label: 'Email', href: 'mailto:aljawharakqs@gmail.com', icon: Mail },
];

const bookCall = {
  label: 'Book a call',
  href: 'https://cal.com/aljawharah-bahashwan/30min',
  icon: CalendarDays,
};

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Project = {
  id: string;
  title: string;
  role: string;
  date: string;
  description: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  private?: boolean;
  icon: typeof ShieldCheck;
  accent: 'aqua' | 'lemon';
  images: { src: string; alt: string }[];   // <-- ADD
};

const projects: Project[] = [
  {
    id: 'siem-lab',
    title: 'Security Monitoring & Threat Detection Lab',
    role: 'Security Analyst',
    date: 'Sep 2026',
    description:
      'Designed a continuous network security monitoring lab environment to detect, analyze, and automatically block unauthorized traffic and network intrusions via a Wazuh SIEM dashboard.',
    tags: ['Wazuh', 'SIEM', 'Network Monitoring', 'Intrusion Detection', 'Automation'],
    href: 'https://github.com/AljawharaK/SIEM-Threat-Detection-and-Monitoring-Lab',
    linkLabel: 'View on GitHub',
    images: [
      { src: '/Intern_Interface_Admin_Homepage.jpg', alt: 'Admin homepage of the staff scheduling interface' },
      { src: '/Intern_Interface_Staff_Homepage.jpg', alt: 'Staff homepage of the staff scheduling interface' },
    ],
    icon: ShieldCheck,
    accent: 'aqua',
  },
  {
    id: 'vigilante',
    title: 'Network Threat Identification System',
    role: 'Lead Developer · Grad Project',
    date: 'Sep 2025 – May 2026',
    description:
      'Led a team to design, build, and test a Python machine-learning system that detected suspicious network traffic patterns with 98% accuracy. Integrated GPT-4o APIs to automate documentation and alert summaries.',
    tags: ['Python', 'Machine Learning', 'GPT-4o API', 'Network Security', 'Team Leadership'],
    href: 'https://github.com/AljawharaK/vigilante',
    linkLabel: 'View on GitHub',
    images: [
      { src: '/GradProject_Homepage.jpg', alt: 'Network Threat Identification System homepage' },
      { src: '/GradProject_TrainedModels.jpg', alt: 'Trained machine learning models dashboard' },
    ],
    icon: Cpu,
    accent: 'lemon',
  },
];

const experience = [
  {
    title: 'Software Engineering Intern',
    org: 'Saudi Ground Services',
    location: 'Jeddah, Saudi Arabia',
    date: 'Jun 2025 – Jul 2025',
    bullets: [
      'Developed a full-stack staff scheduling application using Flutter, Dart, RESTful APIs, and PostgreSQL, automating and reducing manual scheduling effort by 97%.',
      'Implemented Role-Based Access Control (RBAC) and applied protections against security threats such as Cross-Site Scripting (XSS).',
      'Partnered closely with stakeholders to gather and analyze functional requirements, document workflows, and ensure alignment with business needs and enhancing user experience.',
    ],
    private: true,
    icon: Code2,
  },
];

const volunteering = [
  {
    title: 'Teaching Assistant',
    org: 'King Saud University',
    date: 'Nov 2026',
    description:
      'Supported instruction for CompTIA Network+, networking essentials, and troubleshooting fundamentals.',
  },
  {
    title: 'Teaching Assistant & Team Member',
    org: 'King Abdulaziz University Cybersecurity Club',
    date: 'Nov 2025 – May 2026',
    description:
      'Delivered practical security workshops, guiding students in understanding Cybersecurity principles.',
  },
];

const certifications = [
  {
    name: 'eLearnSecurity Junior Penetration Tester (eJPTv2)',
    date: 'Aug 2026 – Aug 2029',
  },
  {
    name: 'CompTIA Network+',
    date: 'Feb 2025 – Feb 2028',
  },
];

const skillGroups = [
  {
    title: 'Security & Networking',
    icon: ShieldCheck,
    items: [
      'Network Troubleshooting',
      'TCP/IP',
      'Firewalls',
      'Active Directory',
      'Endpoint Protection',
      'Cryptography',
      'Threat Monitoring',
      'Vulnerability Assessment',
      'Risk Assessment',
      'Packet Analysis',
      'Linux/Windows OS',
      'Application Security',
    ],
  },
  {
    title: 'Software Engineering',
    icon: Terminal,
    items: [
      'Flutter',
      'Dart',
      'React',
      'Python',
      'UI/UX (Figma)',
      'SDLC',
      'RESTful APIs',
      'PostgreSQL',
      'MySQL',
      'Docker',
      'GitHub',
      'Git',
    ],
  },
  {
    title: 'AI & Automation',
    icon: Sparkles,
    items: ['Agentic AI', 'LLM API Integration', 'Machine Learning', 'Data Analysis'],
  },
];

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

function useReduced() {
  const prefers = useReducedMotion();
  return prefers ?? false;
}

function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReduced();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  icon: typeof ShieldCheck;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
          <Icon className="h-4 w-4" />
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-800 sm:text-3xl">
          {title}
        </h2>
      </div>
      <div className="hidden h-px flex-1 bg-gradient-to-r from-mist/60 to-transparent sm:block" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

function Nav() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-extrabold tracking-tight text-neutral-800"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-aqua text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </span>
          Aljawharah<span className="text-aqua">.</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium text-ink">
          {isHome ? (
            <>
              <a href="#projects" className="rounded-full px-3 py-1.5 hover:bg-white/60">
                Projects
              </a>
              <a href="#experience" className="hidden rounded-full px-3 py-1.5 hover:bg-white/60 sm:inline-block">
                Experience
              </a>
              <a href="#skills" className="hidden rounded-full px-3 py-1.5 hover:bg-white/60 sm:inline-block">
                Skills
              </a>
            </>
          ) : (
            <Link to="/" className="rounded-full px-3 py-1.5 hover:bg-white/60">
              Home
            </Link>
          )}
          <a
            href={bookCall.href}
            target="_blank"
            rel="noreferrer"
            className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-neutral-800 px-3.5 py-1.5 text-white shadow-sm transition hover:bg-neutral-700"
          >
            <CalendarDays className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Book a call</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-aqua/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-lemon/40 blur-3xl" />

      <div className="relative mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-14 sm:py-20">
        {/* Left: text */}
        <div className="min-w-0 flex-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-aqua/40 bg-white/50 px-3 py-1 text-xs font-semibold text-aqua">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
            Available for cybersecurity & software engineering roles
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-neutral-800 sm:text-4xl lg:text-5xl">
            Aljawharah Bahashwan
          </h1>
          <p className="mt-2 text-base font-semibold text-ink sm:text-lg">
            Cybersecurity Engineer · Software Engineer
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink sm:text-base">
            Computer Science graduate (<span className="font-semibold text-neutral-800">First Class Honors</span>) ·{' '}
            <span className="font-semibold text-neutral-800">eJPTv2</span> ·{' '}
            <span className="font-semibold text-neutral-800">CompTIA Network+</span>. I build secure
            full-stack applications, integrate AI/LLM APIs, and monitor networks for threats — eager
            to contribute to cybersecurity or software engineering initiatives at{' '}
            <span className="font-semibold text-neutral-800">Thmanyah</span>.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a
              href={bookCall.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-aqua px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-95"
            >
              <CalendarDays className="h-4 w-4" />
              Book a call
            </a>
            {contacts.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/60 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:border-aqua hover:text-aqua"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Profile photo — always on the right, round, responsive */}
        <div className="shrink-0">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-tr from-aqua/50 via-transparent to-lemon/60 opacity-80 blur-md" />
            <img
              src="/Me.jpg"
              alt="Aljawharah Bahashwan"
              width={220}
              height={220}
              loading="eager"
              className="relative h-20 w-20 rounded-full border-2 border-white/70 object-cover object-top shadow-lg sm:h-28 sm:w-28 lg:h-40 lg:w-40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <SectionHeading eyebrow="Selected work" title="Projects" icon={ShieldCheck} />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const Icon = p.icon;
          const accentRing = p.accent === 'aqua' ? 'border-aqua/40' : 'border-lemon/60';
          const accentBg = p.accent === 'aqua' ? 'bg-aqua' : 'bg-lemon';
          const accentText = p.accent === 'aqua' ? 'text-aqua' : 'text-neutral-800';

          return (
            <FadeIn key={p.id} delay={i * 0.08}>
              <article
                className={`flex h-full flex-col rounded-2xl border ${accentRing} bg-white/70 p-6 shadow-sm backdrop-blur-sm transition hover:shadow-md`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl ${accentBg} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold leading-tight text-neutral-800 sm:text-lg">
                        {p.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-ink">
                        {p.role} · {p.date}
                      </p>
                    </div>
                  </div>
                  {p.private && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-mist/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-700">
                      <Lock className="h-3 w-3" /> Private
                    </span>
                  )}
                </div>

                {/* Image gallery — two side-by-side thumbnails */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {p.images.map((img) => (
                    <a
                      key={img.src}
                      href={img.src}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative block overflow-hidden rounded-xl border border-neutral-200 bg-white/60 shadow-sm transition hover:shadow-md"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover object-top transition duration-300 group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-900/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                    </a>
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink">{p.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-neutral-200 bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${accentText} transition hover:gap-2.5`}
                  >
                    {p.linkLabel ?? 'View project'}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </article>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <SectionHeading eyebrow="Where I've worked" title="Experience" icon={Code2} />

      <div className="space-y-6">
        {experience.map((e, i) => {
          const Icon = e.icon;
          return (
            <FadeIn key={e.title} delay={i * 0.08}>
              <article className="rounded-2xl border border-neutral-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-neutral-800 text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-neutral-800 sm:text-lg">
                        {e.title}
                      </h3>
                      <p className="text-sm font-semibold text-ink">
                        {e.org} · {e.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {e.private && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-mist/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-700">
                        <Lock className="h-3 w-3" /> Private
                      </span>
                    )}
                    <span className="text-xs font-medium text-ink">{e.date}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-sm leading-relaxed text-ink">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <SectionHeading eyebrow="Academic background" title="Education" icon={GraduationCap} />

      <FadeIn>
        <article className="relative overflow-hidden rounded-2xl border border-lemon/60 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-lemon/40 blur-3xl" />
          <div className="relative flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-lemon text-neutral-800 shadow-sm">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-neutral-800 sm:text-lg">
                  King Abdulaziz University
                </h3>
                <p className="text-sm font-semibold text-ink">Jeddah, Saudi Arabia</p>
              </div>
            </div>
            <span className="text-xs font-medium text-ink">Aug 2021 – Jun 2026</span>
          </div>
          <p className="relative mt-4 text-sm leading-relaxed text-ink">
            <span className="font-semibold text-neutral-800">B.Sc. in Computer Science</span> —{' '}
            <span className="font-semibold text-aqua">First Class Honors</span>
          </p>
        </article>
      </FadeIn>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Volunteering                                                        */
/* ------------------------------------------------------------------ */

function Volunteering() {
  return (
    <section id="volunteering" className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <SectionHeading eyebrow="Giving back" title="Volunteering" icon={HeartHandshake} />

      <div className="grid gap-4 sm:grid-cols-2">
        {volunteering.map((v, i) => (
          <FadeIn key={v.title} delay={i * 0.08}>
            <article className="h-full rounded-2xl border border-neutral-200 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-aqua/15 text-aqua">
                  <HeartHandshake className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-extrabold text-neutral-800">{v.title}</h3>
                  <p className="truncate text-xs font-semibold text-ink">{v.org}</p>
                </div>
              </div>
              <p className="mt-1 text-[11px] font-medium text-ink">{v.date}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink">{v.description}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Certifications                                                      */
/* ------------------------------------------------------------------ */

function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <SectionHeading eyebrow="Credentials" title="Certifications" icon={BadgeCheck} />

      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((c, i) => (
          <FadeIn key={c.name} delay={i * 0.08}>
            <article className="flex items-center gap-3 rounded-2xl border border-aqua/40 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-aqua text-white shadow-sm">
                <Award className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-neutral-800">{c.name}</h3>
                <p className="text-xs font-medium text-ink">{c.date}</p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <SectionHeading eyebrow="Toolbox" title="Skills & Languages" icon={Wrench} />

      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = g.icon;
          return (
            <FadeIn key={g.title} delay={i * 0.08}>
              <article className="h-full rounded-2xl border border-neutral-200 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-neutral-800 text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-extrabold text-neutral-800">{g.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-neutral-200 bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn delay={0.1}>
        <article className="mt-6 flex items-center gap-3 rounded-2xl border border-lemon/60 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-lemon text-neutral-800">
            <Languages className="h-5 w-5" />
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
            <p className="font-extrabold text-neutral-800">
              Languages
            </p>
            <p className="text-ink">
              English <span className="font-semibold text-neutral-800">(Fluent)</span> · Arabic{' '}
              <span className="font-semibold text-neutral-800">(Native)</span>
            </p>
          </div>
        </article>
      </FadeIn>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="mt-10 border-t border-white/60 bg-white/40">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-xs text-ink">
          © {new Date().getFullYear()} Aljawharah Bahashwan. Built with React, Vite & Tailwind.
        </p>
        <div className="flex items-center gap-2">
          {contacts.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-full border border-neutral-200 bg-white/70 text-neutral-700 transition hover:border-aqua hover:text-aqua"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href={bookCall.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-neutral-800 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-neutral-700"
          >
            <CalendarDays className="h-3.5 w-3.5" />
            Book a call
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Home page                                                           */
/* ------------------------------------------------------------------ */

function Home() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Nav />
      <Hero />
      <Projects />
      <Experience />
      <Education />
      <Volunteering />
      <Certifications />
      <Skills />
      <Footer />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App (default export — fixes TS1192)                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}