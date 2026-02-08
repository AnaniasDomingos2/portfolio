
import React from 'react';
import { Project, Skill } from './types';
import { 
  Code2, 
  Cpu, 
  Layers, 
  Zap, 
  Globe, 
  Atom, 
  Wind, 
  Database,
  Cloud,
  ShieldCheck,
  MessageSquareCode,
  Box
} from 'lucide-react';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Neural Dashboard',
    description: 'An AI-powered analytical platform for predictive market trends.',
    tech: ['React', 'D3.js', 'TensorFlow.js'],
    image: 'https://picsum.photos/seed/neural/800/600',
    link: '#',
    span: 'col-span-2 row-span-2'
  },
  {
    id: '2',
    title: 'Quantum CMS',
    description: 'Headless CMS with blockchain validation layers.',
    tech: ['Next.js', 'Solidity', 'GraphQL'],
    image: 'https://picsum.photos/seed/quantum/800/600',
    link: '#',
    span: 'col-span-1'
  },
  {
    id: '3',
    title: 'Aether Engine',
    description: 'High-performance 3D rendering engine for the web.',
    tech: ['Three.js', 'WebGPU', 'Rust'],
    image: 'https://picsum.photos/seed/aether/800/600',
    link: '#',
    span: 'col-span-1'
  },
  {
    id: '4',
    title: 'Lumina CRM',
    description: 'Intelligent customer relationship management with AI voice.',
    tech: ['React', 'Gemini API', 'Node.js'],
    image: 'https://picsum.photos/seed/lumina/800/600',
    link: '#',
    span: 'col-span-2'
  }
];

export const TECH_STACK = [
  { name: 'React', icon: <Atom className="w-12 h-12 text-cyan-400" />, delay: 0 },
  { name: 'TypeScript', icon: <Code2 className="w-12 h-12 text-blue-500" />, delay: 0.2 },
  { name: 'Tailwind', icon: <Wind className="w-12 h-12 text-teal-400" />, delay: 0.4 },
  { name: 'Vercel AI', icon: <Zap className="w-12 h-12 text-white" />, delay: 0.6 },
  { name: 'Node.js', icon: <Layers className="w-12 h-12 text-green-500" />, delay: 0.8 },
  { name: 'Gemini', icon: <Cpu className="w-12 h-12 text-purple-500" />, delay: 1.0 },
];

export const SOFT_SKILLS = [
  { name: 'Resolução de Problemas', icon: <Box className="w-6 h-6" /> },
  { name: 'Comunicação Técnica', icon: <MessageSquareCode className="w-6 h-6" /> },
  { name: 'Arquitetura de IA', icon: <ShieldCheck className="w-6 h-6" /> },
];
