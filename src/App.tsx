import { useEffect, useState, type ReactNode } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Linkedin, Mail, Sparkles, ArrowUpRight, ArrowLeft, ArrowRight,
  CalendarDays, Code2, ShieldCheck, GraduationCap, HeartHandshake,
  BadgeCheck, Terminal, Cpu,
} from 'lucide-react';

const contacts = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aljawharah-bahashwan', icon: Linkedin },
  { label: 'Email', href: 'mailto:aljawharakqs@gmail.com', icon: Mail },
];

const bookCall = {
  label: 'Book a call',
  href: 'https://cal.com/aljawharah-bahashwan/30min',
  icon: CalendarDays,
};

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-extrabold text-neutral-800">
        Aljawharah Bahashwan
      </h1>
      <p className="mt-2 text-lg text-ink">
        Cybersecurity & Software Engineer
      </p>
      {/* Sections go here — see content below */}
    </main>
  );
}