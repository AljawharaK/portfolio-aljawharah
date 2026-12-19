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