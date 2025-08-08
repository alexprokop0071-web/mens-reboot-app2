'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Brain, ShieldCheck, CalendarCheck } from 'lucide-react';

const links = [
  { href: "/discipline", icon: Flame, label: "Физическая дисциплина" },
  { href: "/mindset", icon: Brain, label: "Психическая твёрдость" },
  { href: "/identity", icon: ShieldCheck, label: "Мужская идентичность" },
  { href: "/daily", icon: CalendarCheck, label: "Ежедневный план" },
];

export default function Home() {
  return (
    <main className="min-h-screen p-6 flex flex-col items-center justify-center space-y-6">
      <motion.h1
        className="text-4xl font-bold text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Мужская Перезагрузка: 60 дней
      </motion.h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
        {links.map(({ href, icon: Icon, label }) => (
          <motion.li
            key={href}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 p-4 rounded-xl flex items-center space-x-4 shadow hover:shadow-lg transition"
          >
            <Icon className="w-6 h-6 text-blue-400" />
            <Link href={href} className="text-lg font-medium underline">
              {label}
            </Link>
          </motion.li>
        ))}
      </ul>
    </main>
  );
}