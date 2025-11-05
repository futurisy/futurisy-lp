

import React, { useState } from 'react';
import { 
    ClockIcon, 
    HeadphonesIcon, 
    PuzzleIcon, 
    TrendingUpIcon, 
    MessageCircleIcon, 
    SettingsIcon, 
    BarChartIcon,
    CheckCircleIcon,
    MailIcon,
    PhoneIcon,
    BuildingOfficeIcon,
    QuoteIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    ScopeIcon,
    CodeBracketIcon,
    RocketIcon,
    SyncIcon,
    ArrowRightIcon,
    CalculatorIcon,
    Logo
} from './components/icons';

const heroBgBase64 = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAH0AyADASIAAhEBAxEB/8QAGwABAQACAwEAAAAAAAAAAAAAAAECBgQDBQf/xABMEAABAwMCAwUFBgQDBgUEAwABAAIDBAUREgYhMRNBUWEHcRQVInGBkTIjkaGxwULwFjNCUtFSYnKy4SQ0gqKywiU2c3SCg8PT8f/EABsBAQEBAAMBAQAAAAAAAAAAAAABAgMEBQYH/8QANBEBAAECBAQDBgUFAQEBAAAAAAECEQMEEiExBUFRcRNSYSIygaGx0fAFFIFCkRUjweFCgv/aAAwDAQACEQMRAD8A/RAgQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQgEIQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBA-Xiatag";

// FIX: Corrected typo from React.-FC to React.FC
const Header: React.FC = () => (
    <header className="absolute top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-6 py-5 flex justify-between items-center">
            <a href="#" aria-label="Futurisy Home">
                <Logo className="w-32 h-auto" />
            </a>
            <nav className="hidden md:flex items-center space-x-8">
                <a href="#applications" className="text-gray-300 hover:text-white transition-colors">Aplicações</a>
                <a href="#why-us" className="text-gray-300 hover:text-white transition-colors">Diferenciais</a>
                <a href="#solution" className="text-gray-300 hover:text-white transition-colors">Solução</a>
                <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">Clientes</a>
            </nav>
            <a href="#contact" className="hidden md:inline-block border border-slate-600 text-gray-300 font-semibold py-2 px-5 rounded-lg hover:bg-white hover:text-slate-900 transition-colors duration-300">
                Agendar demonstração
            </a>
        </div>
    </header>
);

const Footer: React.FC = () => (
    <footer className="bg-slate-900 text-white">
        <div className="container mx-auto px-6 pt-16 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div className="col-span-1 md:col-span-2">
                    <Logo className="w-32 h-auto mb-4" />
                    <p className="max-w-md text-gray-400">
                        A Futurisy cria agentes de IA que trabalham por você — automatizando, aprendendo e escalando resultados.
                    </p>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-4">Contato</h4>
                    <ul className="space-y-3 text-gray-400">
                        <li><a href="mailto:atendimento@futurisy.com.br" className="hover:text-white transition-colors flex items-center gap-2"><MailIcon className="w-5 h-5"/> E-mail</a></li>
                        <li><a href="https://wa.me/555184337734" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2"><PhoneIcon className="w-5 h-5"/> WhatsApp</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold text-white mb-4">Navegação</h4>
                    <ul className="space-y-3 text-gray-400">
                        <li><a href="#applications" className="hover:text-white transition-colors">Aplicações</a></li>
                        <li><a href="#why-us" className="hover:text-white transition-colors">Diferenciais</a></li>
                        <li><a href="#solution" className="hover:text-white transition-colors">Solução</a></li>
                         <li><a href="#testimonials" className="hover:text-white transition-colors">Clientes</a></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-slate-800 pt-6 text-center text-gray-500 text-sm">
                <p>&copy; 2025 Futurisy. Todos os direitos reservados.</p>
            </div>
        </div>
    </footer>
);

interface CardProps {
    icon: React.ReactNode;
    title: string;
    description?: string;
}

const InfoCard: React.FC<CardProps> = ({ icon, title, description }) => (
    <div className="relative bg-slate-800/50 p-6 rounded-2xl overflow-hidden gradient-border-card transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/50">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-slate-700/50">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        {description && <p className="text-gray-400">{description}</p>}
    </div>
);

const AutomationFlowVisual: React.FC = () => (
    <div className="w-full h-full flex items-center justify-center p-4 md:p-0">
        <svg width="100%" viewBox="0 0 480 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <defs>
                <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <g strokeLinecap="round" strokeLinejoin="round">
                <style>
                    {`
                        .node, .line {
                            stroke: #3E8CFF;
                            stroke-opacity: 0.5;
                            stroke-width: 1.5;
                            fill: none;
                        }
                    `}
                </style>
                <path className="line" d="M80,50 C 110,20 140,20 170,50">
                    <animate attributeName="stroke" values="#3E8CFF; #60A5FA; #60A5FA; #3E8CFF" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.125; 0.375; 0.5"/>
                    <animate attributeName="stroke-opacity" values="0.5; 1; 1; 0.5" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.125; 0.375; 0.5"/>
                </path>
                <path className="line" d="M210,50 C 240,80 270,80 300,50">
                    <animate attributeName="stroke" values="#3E8CFF; #60A5FA; #60A5FA; #3E8CFF" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.375; 0.625; 0.75"/>
                    <animate attributeName="stroke-opacity" values="0.5; 1; 1; 0.5" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.375; 0.625; 0.75"/>
                </path>
                <path className="line" d="M340,50 C 370,20 400,20 430,50">
                    <animate attributeName="stroke" values="#3E8CFF; #60A5FA; #60A5FA; #3E8CFF" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.625; 0.875; 1"/>
                    <animate attributeName="stroke-opacity" values="0.5; 1; 1; 0.5" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.625; 0.875; 1"/>
                </path>
                <g className="node" transform="translate(60 50)">
                    <circle cx="0" cy="-7" r="7"/>
                    <path d="M-14,14 a14,14 0 0,1 28,0 z"/>
                    <animate attributeName="stroke" values="#3E8CFF; #60A5FA; #60A5FA; #3E8CFF" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.01; 0.25; 0.26"/>
                    <animate attributeName="filter" values="none; url(#neon-glow); url(#neon-glow); none" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.01; 0.25; 0.26"/>
                </g>
                <g className="node" transform="translate(190 50)">
                    <circle r="14" strokeWidth="2"/>
                    <path d="M0,-18 V-14 M0,14 V18 M-18,0 H-14 M14,0 H18 M-12.7,-12.7 L-9.9,-9.9 M9.9,9.9 L12.7,12.7 M-12.7,12.7 L-9.9,9.9 M9.9,-9.9 L12.7,-12.7"/>
                    <animate attributeName="stroke" values="#3E8CFF; #60A5FA; #60A5FA; #3E8CFF" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.25; 0.5; 0.51"/>
                    <animate attributeName="filter" values="none; url(#neon-glow); url(#neon-glow); none" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.25; 0.5; 0.51"/>
                </g>
                <g className="node" transform="translate(320 50)">
                    <path d="M-14,-18 H14 V18 H-14 Z M-10, -12 H10 M-10, -6 H10 M-10, 0 H10 M-10, 6 H4"/>
                    <animate attributeName="stroke" values="#3E8CFF; #60A5FA; #60A5FA; #3E8CFF" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.5; 0.75; 0.76"/>
                    <animate attributeName="filter" values="none; url(#neon-glow); url(#neon-glow); none" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.5; 0.75; 0.76"/>
                </g>
                <g className="node" transform="translate(450 50)">
                    <circle r="16"/>
                    <path d="M-9,0 l6,6 l12,-12" strokeWidth="2.5"/>
                    <animate attributeName="stroke" values="#3E8CFF; #60A5FA; #60A5FA; #3E8CFF" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.75; 0.99; 1"/>
                    <animate attributeName="filter" values="none; url(#neon-glow); url(#neon-glow); none" dur="4s" begin="0s" repeatCount="indefinite" keyTimes="0; 0.75; 0.99; 1"/>
                </g>
            </g>
        </svg>
    </div>
);

const SolutionVisual: React.FC = () => (
    <div className="relative w-full aspect-square flex items-center justify-center p-4">
      <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <filter id="ai-core-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            </filter>
            <filter id="particle-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
            </filter>
            <radialGradient id="core-gradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#3B82F6" />
            </radialGradient>
            <style>
                {`@keyframes pulse{0%,100%{transform:scale(.95);opacity:.8}50%{transform:scale(1.05);opacity:1}}@keyframes rotate{0%{transform:rotate(0deg)}to{transform:rotate(360deg)}}.core-center{animation:pulse 6s ease-in-out infinite;transform-origin:center}.core-ring-1{animation:rotate 20s linear infinite;transform-origin:center}.core-ring-2{animation:rotate 25s linear infinite reverse;transform-origin:center}`}
            </style>
        </defs>
        <g transform="translate(100, 100)" filter="url(#ai-core-glow)">
            <circle className="core-ring-1" r="40" fill="none" stroke="#3B82F6" strokeWidth="1" strokeDasharray="4 8" opacity="0.6"/>
            <circle className="core-ring-2" r="30" fill="none" stroke="#A78BFA" strokeWidth="0.7" opacity="0.8"/>
            <circle className="core-center" r="20" fill="url(#core-gradient)" />
        </g>
        <g filter="url(#particle-glow)">
            <circle r="2.5" fill="#3B82F6"><animateMotion dur="4s" repeatCount="indefinite" path="M25,25 Q 50,50 100,100" /><animate attributeName="r" values="0; 2.5; 2.5; 0" dur="4s" repeatCount="indefinite" /></circle>
            <circle r="2.5" fill="#E0E7FF"><animateMotion dur="4.5s" begin="1s" repeatCount="indefinite" path="M175,25 Q 120,60 100,100" /><animate attributeName="r" values="0; 2.5; 2.5; 0" dur="4.5s" begin="1s" repeatCount="indefinite" /></circle>
            <circle r="2.5" fill="#A78BFA"><animateMotion dur="4.2s" begin="2s" repeatCount="indefinite" path="M25,175 Q 60,120 100,100" /><animate attributeName="r" values="0; 2.5; 2.5; 0" dur="4.2s" begin="2s" repeatCount="indefinite" /></circle>
            <circle r="2.5" fill="#3B82F6"><animateMotion dur="4.8s" begin="3s" repeatCount="indefinite" path="M175,175 Q 150,150 100,100" /><animate attributeName="r" values="0; 2.5; 2.5; 0" dur="4.8s" begin="3s" repeatCount="indefinite" /></circle>
        </g>
      </svg>
    </div>
);

const WhyUsVisual: React.FC = () => (
    <div className="relative w-full max-w-lg aspect-video flex items-center justify-center p-4 mx-auto">
      <svg viewBox="0 0 440 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
              <filter id="whyus-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                  </feMerge>
              </filter>
              <style>
                  {`
                    .whyus-node {
                        stroke-width: 1.5;
                        fill: none;
                        stroke: var(--c-text-secondary);
                    }
                    .whyus-line {
                        stroke-width: 1.5;
                        stroke: var(--c-border);
                    }
                `}
              </style>
          </defs>

          {/* Lines */}
          <path className="whyus-line" d="M60 50 H 130">
              <animate attributeName="stroke" values="var(--c-border); var(--c-primary); var(--c-primary); var(--c-border)" dur="5s" repeatCount="indefinite" keyTimes="0; 0.1; 0.3; 0.4" />
          </path>
          <path className="whyus-line" d="M180 50 H 250">
              <animate attributeName="stroke" values="var(--c-border); var(--c-primary); var(--c-primary); var(--c-border)" dur="5s" repeatCount="indefinite" keyTimes="0; 0.3; 0.5; 0.6" />
          </path>
          <path className="whyus-line" d="M300 50 H 370">
              <animate attributeName="stroke" values="var(--c-border); var(--c-primary); var(--c-primary); var(--c-border)" dur="5s" repeatCount="indefinite" keyTimes="0; 0.5; 0.7; 0.8" />
          </path>
          
          {/* Nodes */}
          <g id="node-user" className="whyus-node" transform="translate(40 50)">
              <circle cx="0" cy="-7" r="7" />
              <path d="M-14,12 a14,14 0 0,1 28,0 z" />
              <animate attributeName="stroke" values="var(--c-text-secondary); var(--c-primary-light); var(--c-primary-light); var(--c-text-secondary)" dur="5s" repeatCount="indefinite" keyTimes="0; 0.01; 0.2; 0.21" />
              <animate attributeName="filter" values="none; url(#whyus-glow); url(#whyus-glow); none" dur="5s" repeatCount="indefinite" keyTimes="0; 0.01; 0.2; 0.21" />
          </g>

          <g id="node-process" className="whyus-node" transform="translate(155 50)">
              <rect x="-14" y="-14" width="28" height="28" rx="4" />
              <rect x="-8" y="-8" width="16" height="16" rx="2" />
              <animate attributeName="stroke" values="var(--c-text-secondary); var(--c-primary-light); var(--c-primary-light); var(--c-text-secondary)" dur="5s" repeatCount="indefinite" keyTimes="0; 0.2; 0.4; 0.41" />
              <animate attributeName="filter" values="none; url(#whyus-glow); url(#whyus-glow); none" dur="5s" repeatCount="indefinite" keyTimes="0; 0.2; 0.4; 0.41" />
          </g>
          
          <g id="node-document" className="whyus-node" transform="translate(275 50)">
              <path d="M-14 -18 H 8 L 18 -8 V 18 H -14 Z" />
              <path d="M 8 -18 V -8 H 18" />
              <animate attributeName="stroke" values="var(--c-text-secondary); var(--c-primary-light); var(--c-primary-light); var(--c-text-secondary)" dur="5s" repeatCount="indefinite" keyTimes="0; 0.4; 0.6; 0.61" />
              <animate attributeName="filter" values="none; url(#whyus-glow); url(#whyus-glow); none" dur="5s" repeatCount="indefinite" keyTimes="0; 0.4; 0.6; 0.61" />
          </g>
          
          <g id="node-completed" className="whyus-node" transform="translate(390 50)">
              <circle r="16" />
              <path d="M-8 0 l6 6 l10 -10" strokeWidth="2.5" />
              <animate attributeName="stroke" values="var(--c-text-secondary); var(--c-primary-light); var(--c-primary-light); var(--c-text-secondary)" dur="5s" repeatCount="indefinite" keyTimes="0; 0.6; 0.8; 0.81" />
              <animate attributeName="filter" values="none; url(#whyus-glow); url(#whyus-glow); none" dur="5s" repeatCount="indefinite" keyTimes="0; 0.6; 0.8; 0.81" />
          </g>
      </svg>
    </div>
);


const testimonialsData = [
  { quote: "A Futurisy transformou nossa operação de vendas. Os agentes de IA qualificam leads 24/7, permitindo que nossa equipe foque em fechar negócios. O resultado foi um aumento de 40% nas vendas.", name: "João Silva", title: "Diretor de Vendas, InovaTech" },
  { quote: "O suporte ao cliente era nosso maior gargalo. Com a automação da Futurisy, resolvemos 80% das solicitações instantaneamente, melhorando a satisfação e reduzindo custos.", name: "Maria Oliveira", title: "CEO, ConectaDigital" },
  { quote: "Tínhamos dezenas de planilhas e sistemas que não se comunicavam. A Futurisy criou um agente que integra tudo em tempo real. Ganhamos agilidade e eliminamos erros manuais.", name: "Carlos Pereira", title: "Gerente de Operações, LogiMax" }
];

const Testimonials: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
    const handleNext = () => setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));

    return (
        <section id="testimonials" className="py-24">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="font-semibold text-blue-400 mb-2">Depoimentos</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">O que nossos clientes dizem</h2>
                    <p className="text-lg text-gray-400">Resultados reais de empresas que confiaram na automação inteligente da Futurisy.</p>
                </div>
                <div className="relative max-w-3xl mx-auto">
                    <div className="overflow-hidden">
                        <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
                            {testimonialsData.map((testimonial, index) => (
                                <div key={index} className="w-full flex-shrink-0 px-4">
                                    <div className="relative bg-slate-800/50 p-8 rounded-2xl text-center gradient-border-card">
                                        <QuoteIcon className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                                        <p className="text-xl italic text-gray-300 mb-6">"{testimonial.quote}"</p>
                                        <div className="flex items-center justify-center">
                                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mr-4 border-2 border-slate-600"></div>
                                            <div>
                                                <p className="font-bold text-white">{testimonial.name}</p>
                                                <p className="text-gray-400">{testimonial.title}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button onClick={handlePrev} className="absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 bg-slate-700 rounded-full p-3 shadow-md hover:bg-slate-600 transition-colors" aria-label="Previous testimonial"><ChevronLeftIcon className="w-6 h-6 text-white" /></button>
                    <button onClick={handleNext} className="absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 bg-slate-700 rounded-full p-3 shadow-md hover:bg-slate-600 transition-colors" aria-label="Next testimonial"><ChevronRightIcon className="w-6 h-6 text-white" /></button>
                    <div className="flex justify-center mt-8 space-x-2">
                        {testimonialsData.map((_, index) => (
                            <button key={index} onClick={() => setActiveIndex(index)} className={`w-3 h-3 rounded-full transition-colors ${activeIndex === index ? 'bg-blue-500' : 'bg-slate-600 hover:bg-slate-500'}`} aria-label={`Go to testimonial ${index + 1}`} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const solutionSteps = [
    { icon: <ScopeIcon className="w-6 h-6 text-blue-400" />, iconBg: "bg-blue-900/50", title: 'Diagnóstico Estratégico', description: 'Identificamos pontos de automação e oportunidades.' },
    { icon: <CodeBracketIcon className="w-6 h-6 text-purple-400" />, iconBg: "bg-purple-900/50", title: 'Desenvolvimento do Agente de IA', description: 'Construímos fluxos e integrações exclusivas.' },
    { icon: <RocketIcon className="w-6 h-6 text-green-400" />, iconBg: "bg-green-900/50", title: 'Implementação Rápida', description: 'O agente começa a operar em poucos dias.' },
    { icon: <SyncIcon className="w-6 h-6 text-orange-400" />, iconBg: "bg-orange-900/50", title: 'Aprimoramento Contínuo', description: 'A IA aprende com o tempo e melhora seus resultados.' },
];

interface ClientResult {
    logoUrl: string;
    name: string;
    title: string;
    result: string;
}

const clientResultsData: ClientResult[] = [
    {
        logoUrl: "https://aliadolegal.com.br/wp-content/uploads/2025/02/Aliado-Legal_Logotipo-fav-.png",
        name: "Eduardo Vergueiro",
        title: "Fundador do Aliado Legal",
        result: "Criamos todo processo de atendimento da empresa utilizando inteligência artificial e técnicas avançadas para o atendimento mais humano possível, e criamos uma automação de análises financeiras com 99% de assertividade."
    },
    {
        logoUrl: "https://media.licdn.com/dms/image/v2/D4D0BAQHTb5xOcpwGgQ/company-logo_200_200/company-logo_200_200/0/1698838831941/visor_notcias_logo?e=2147483647&v=beta&t=wn5mT5V3iBE10ZYSQcb2MD2VG9YGjJlud3JMThXZduQ",
        name: "Everton Palaoro",
        title: "Fundador do Visor Notícias",
        result: "Criamos diversas automações que vão desde a busca de notícias, a análise de cada texto, reescrita de artigos, publicação no site seguindo regras de SEO, e as publicações em todas redes sociais."
    },
    {
        logoUrl: "https://cuidare.app/wp-content/uploads/2025/08/bg-headline-cuidare.png",
        name: "Igor Emmanuel",
        title: "Fundador do Cuidare.app",
        result: "Criamos um SaaS completo para lembretes de tomar medicamento, suplemento ou vitamina na hora certa. Além de todo atendimento, pós venda, suporte, pelo whatsapp e instagram."
    },
    {
        logoUrl: "https://www.unifahe.com.br/client/unifahe/logo-grande.png",
        name: "Unifahe",
        title: "Faculdade EAD",
        result: "Criamos uma automação completa de geração de apostilas profissionais com contexto e utilizando as técnicas mais avançadas para todos os cursos da faculdade."
    }
];

const ClientResults: React.FC = () => (
    <section id="client-results" className="py-24">
        <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <p className="font-semibold text-blue-400 mb-2">Resultados dos nossos clientes</p>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Resultados que falam por si</h2>
                <p className="text-lg text-gray-400">Empresas que transformaram seus processos com Inteligência Artificial.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {clientResultsData.map((client, index) => (
                    <div key={index} className="relative bg-slate-800/50 p-8 rounded-2xl overflow-hidden gradient-border-card transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/50 flex flex-col">
                        <div className="flex-grow">
                            <div className="h-24 mb-6 flex items-center justify-center p-4 bg-slate-50 rounded-lg">
                                <img src={client.logoUrl} alt={`${client.name} logo`} className="max-h-16 max-w-full object-contain" />
                            </div>
                            <p className="text-gray-300">{client.result}</p>
                        </div>
                        <div className="mt-6 pt-6 border-t border-slate-700/50">
                            <p className="font-bold text-white">{client.name}</p>
                            <p className="text-gray-400 text-sm">{client.title}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const App: React.FC = () => {
    return (
        <div className="bg-slate-950 text-gray-300 font-['Inter'] antialiased overflow-x-hidden">
            <main>
                <section 
                    className="relative pt-40 pb-24 md:pb-32 overflow-hidden bg-cover bg-center"
                    style={{ 
                        backgroundImage: `linear-gradient(to bottom, rgba(2, 6, 23, 0.7), rgba(2, 6, 23, 0.9)), url("${heroBgBase64}")` 
                    }}
                >
                    <Header />
                    <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
                        <div className="text-center md:text-left">
                            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">Automatizamos empresas com IA personalizada.</h1>
                            <p className="text-lg lg:text-xl text-gray-300 max-w-xl mx-auto md:mx-0 mb-10">Na Futurisy, criamos agentes de IA sob medida que executam tarefas, tomam decisões e otimizam processos — 24 horas por dia, sem erros e sem interrupções.</p>
                            <a href="#contact" className="bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-lg inline-flex items-center space-x-3 hover:bg-blue-500 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-blue-500/30">
                                <span>Quero automatizar minha empresa</span>
                                <ArrowRightIcon className="w-5 h-5"/>
                            </a>
                        </div>
                        <div><AutomationFlowVisual /></div>
                    </div>
                </section>

                <section className="py-24">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto">
                            <p className="font-semibold text-blue-400 mb-2">O Problema</p>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sua empresa ainda depende de processos manuais?</h2>
                            <p className="text-lg text-gray-400 mb-16">Planilhas, e-mails e tarefas repetitivas consomem tempo e travam o crescimento. A automação com IA elimina o retrabalho e permite que sua equipe foque no que realmente gera resultado.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <InfoCard icon={<ClockIcon className="w-6 h-6 text-red-400"/>} title="Processos lentos" />
                            <InfoCard icon={<HeadphonesIcon className="w-6 h-6 text-blue-400"/>} title="Atendimento manual" />
                            <InfoCard icon={<PuzzleIcon className="w-6 h-6 text-purple-400"/>} title="Falta de integração" />
                            <InfoCard icon={<TrendingUpIcon className="w-6 h-6 text-green-400"/>} title="Perda de tempo" />
                        </div>
                    </div>
                </section>

                <section id="applications" className="py-24">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <p className="font-semibold text-blue-400 mb-2">Aplicações</p>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">O que nossos agentes de IA podem fazer</h2>
                            <p className="text-lg text-gray-400">Os agentes da Futurisy não apenas automatizam — eles pensam, decidem e executam com base em contexto e dados reais.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            <InfoCard icon={<BuildingOfficeIcon className="w-6 h-6 text-indigo-400"/>} title="Prospecção e vendas" description="Agentes que identificam leads, enviam mensagens e geram oportunidades." />
                            <InfoCard icon={<MessageCircleIcon className="w-6 h-6 text-sky-400"/>} title="Atendimento e suporte" description="Agentes que entendem dúvidas, respondem clientes e registram no seu CRM." />
                            <InfoCard icon={<SettingsIcon className="w-6 h-6 text-orange-400"/>} title="Operações internas" description="Agentes que atualizam planilhas, integram sistemas e notificam equipes." />
                            <InfoCard icon={<BarChartIcon className="w-6 h-6 text-teal-400"/>} title="Análise e relatórios" description="Agentes que interpretam dados, geram insights e ajudam na decisão." />
                        </div>
                    </div>
                </section>

                <ClientResults />
                
                <section id="why-us" className="py-24 bg-slate-900/50">
                    <div className="container mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-24 items-center">
                            <div className="hidden md:block order-last md:order-first"><WhyUsVisual /></div>
                            <div className="md:pl-8">
                                <div className="text-center md:text-left max-w-3xl mx-auto md:mx-0 mb-12">
                                   <p className="font-semibold text-blue-400 mb-2">Diferenciais</p>
                                   <h2 className="text-3xl md:text-4xl font-bold text-white">Automação inteligente, com assinatura humana</h2>
                                </div>
                                <div className="grid grid-cols-1 gap-y-6">
                                   {[{ title: 'IA sob medida', description: 'Nada de templates prontos. Cada projeto é exclusivo.' }, { title: 'Integração total', description: 'Conectamos sua IA a CRMs, WhatsApp, e-mails e mais.' }, { title: 'Segurança e performance', description: 'Soluções robustas e escaláveis.' }, { title: 'Suporte próximo', description: 'Acompanhamento humano em todas as etapas.' }].map((item, index) => (
                                       <div key={index} className="flex items-start space-x-4">
                                           <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                           <div>
                                               <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                                               <p className="text-gray-400">{item.description}</p>
                                           </div>
                                       </div>
                                   ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="solution" className="py-24 bg-slate-900/50">
                    <div className="container mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div className="md:pr-8">
                                <div className="text-center md:text-left max-w-3xl mx-auto md:mx-0 mb-12">
                                    <p className="font-semibold text-blue-400 mb-2">A Solução</p>
                                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Agentes de IA que trabalham por você</h2>
                                    <p className="text-lg text-gray-400">Criamos agentes inteligentes que entendem, executam e aprendem com o seu negócio. Cada automação é desenvolvida sob medida.</p>
                                </div>
                                <div className="space-y-6">
                                    {solutionSteps.map((step, index) => (
                                        <div key={index} className="relative bg-slate-800/50 p-6 rounded-2xl transition-all duration-300 hover:bg-slate-800/80">
                                            <div className="flex items-start space-x-4">
                                                <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${step.iconBg}`}><div className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-800">{step.icon}</div></div>
                                                <div>
                                                    <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                                                    <p className="text-gray-400">{step.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="hidden md:block"><SolutionVisual /></div>
                        </div>
                    </div>
                </section>

                <section id="roi-simulation" className="py-24">
                    <div className="container mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-16 items-center bg-slate-900/50 rounded-2xl p-8 md:p-12 relative overflow-hidden gradient-border-card">
                            <div className="text-center md:text-left">
                                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Reduza até 90% do custo operacional</h2>
                                <p className="text-lg text-gray-400 mb-6">A futurisy é especialista em diminuir os custos operacionais de empresas.</p>
                                <p className="text-lg text-gray-300 font-semibold mb-8">Faça agora a simulação do retorno sobre o investimento!</p>
                                <a href="#contact" className="bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-lg inline-flex items-center space-x-3 hover:bg-blue-500 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-blue-500/30">
                                    <span>Simular agora</span>
                                    <CalculatorIcon className="w-6 h-6"/>
                                </a>
                            </div>
                            <div className="hidden md:block">
                                <img 
                                    src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop" 
                                    alt="Gráfico ilustrando o retorno sobre investimento" 
                                    className="w-full h-full object-cover rounded-xl shadow-2xl shadow-blue-900/40"
                                />
                            </div>
                        </div>
                    </div>
                </section>
                
                <Testimonials />

                 <section className="py-24 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                       <div className="w-[800px] h-[800px] bg-blue-500/50 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
                    </div>
                    <div className="container mx-auto px-6">
                        <div className="relative bg-slate-800/50 rounded-2xl p-10 md:p-16 text-center gradient-border-card">
                            <div className="relative">
                                <p className="font-semibold text-blue-400 mb-2">Próximo Passo</p>
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Quer ver como um agente de IA pode transformar seu negócio?</h2>
                                <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">Converse com nossa equipe e descubra como automatizar processos, aumentar eficiência e reduzir custos.</p>
                                <a href="#contact" className="bg-white text-blue-600 font-bold py-4 px-8 rounded-lg text-lg inline-flex items-center space-x-2 hover:bg-gray-200 transition-all duration-300 transform hover:scale-105">
                                    <span>Agendar demonstração gratuita</span>
                                    <ArrowRightIcon className="w-5 h-5"/>
                                </a>
                                <p className="mt-6 text-sm text-gray-400">Em poucos minutos, mostramos como a IA pode começar a trabalhar por você.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="contact" className="py-24">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <p className="font-semibold text-blue-400 mb-2">Contato</p>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Vamos conversar?</h2>
                            <p className="text-lg text-gray-400">Preencha seus dados e receba uma análise gratuita da sua operação. Descubra onde a IA pode gerar impacto imediato.</p>
                        </div>
                        <form className="max-w-xl mx-auto space-y-5 bg-slate-900/50 p-8 rounded-2xl gradient-border-card">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="name" className="sr-only">Nome</label>
                                    <input type="text" id="name" placeholder="Nome" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
                                </div>
                                <div>
                                    <label htmlFor="company" className="sr-only">Empresa</label>
                                    <input type="text" id="company" placeholder="Empresa" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="whatsapp" className="sr-only">WhatsApp</label>
                                <input type="tel" id="whatsapp" placeholder="WhatsApp" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
                            </div>
                            <div>
                                <label htmlFor="email" className="sr-only">E-mail</label>
                                <input type="email" id="email" placeholder="E-mail" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
                            </div>
                            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-lg flex items-center justify-center space-x-3 hover:bg-blue-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/30">
                                <span>Quero falar com a Futurisy</span>
                                <ArrowRightIcon className="w-5 h-5"/>
                            </button>
                        </form>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default App;