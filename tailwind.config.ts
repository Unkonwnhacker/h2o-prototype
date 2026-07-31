import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'], theme: { extend: { colors: { navy: '#0F172A', gold: '#D4AF37', crimson: '#B22222', mist: '#F8F9FA' }, fontFamily: { heading: ['var(--font-montserrat)'], body: ['var(--font-inter)'], button: ['var(--font-poppins)'] }, boxShadow: { premium: '0 24px 80px rgba(15,23,42,.12)' } } }, plugins: [] };
export default config;
