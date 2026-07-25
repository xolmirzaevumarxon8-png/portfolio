'use client';

import { useState } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { useSoundFX } from '@/hooks/useSoundFX';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';

import Preloader from '@/components/ui/Preloader';
import CustomCursor from '@/components/ui/CustomCursor';
import Navbar from '@/components/ui/Navbar';
import CommandPalette from '@/components/ui/CommandPalette';
import TerminalModal from '@/components/ui/TerminalModal';
import GameModal from '@/components/ui/GameModal';

import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import CodeEditor from '@/components/sections/CodeEditor';
import GithubDashboard from '@/components/sections/GithubDashboard';
import Services from '@/components/sections/Services';
import Testimonials from '@/components/sections/Testimonials';
import Statistics from '@/components/sections/Statistics';
import BlogPreview from '@/components/sections/BlogPreview';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

function PortfolioApp() {
  // Initialize Lenis smooth scroll
  useLenis();

  // Initialize Web Audio API sound synthesizer
  const { soundEnabled, toggleSound, playHover, playClick, playPop } = useSoundFX();

  // Modals state
  const [preloaderFinished, setPreloaderFinished] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#050816] text-white selection:bg-purple-600 selection:text-white font-inter">
      {/* Preloader */}
      <Preloader onComplete={() => setPreloaderFinished(true)} />

      {/* Custom Trailing Magnetic Cursor */}
      <CustomCursor />

      {/* Floating Navbar Header */}
      <Navbar
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenTerminal={() => {
          playPop();
          setTerminalOpen(true);
        }}
        onOpenCommandPalette={() => {
          playPop();
          setCommandPaletteOpen(true);
        }}
        onOpenGame={() => {
          playPop();
          setGameOpen(true);
        }}
        onPlayHover={playHover}
        onPlayClick={playClick}
      />

      {/* 13 Sections Portfolio Content */}
      <div className={preloaderFinished ? 'opacity-100 transition-opacity duration-700' : 'opacity-0'}>
        <Hero onPlayHover={playHover} onPlayClick={playClick} />
        <About onPlayHover={playHover} />
        <Skills onPlayHover={playHover} />
        <Experience onPlayHover={playHover} />
        <Projects onPlayHover={playHover} onPlayClick={playClick} />
        <CodeEditor onPlayHover={playHover} onPlayClick={playClick} />
        <GithubDashboard onPlayHover={playHover} />
        <Services onPlayHover={playHover} onPlayClick={playClick} />
        <Testimonials onPlayHover={playHover} onPlayClick={playClick} />
        <Statistics onPlayHover={playHover} />
        <BlogPreview onPlayHover={playHover} onPlayClick={playClick} />
        <Contact onPlayHover={playHover} onPlayClick={playClick} />
        <Footer onPlayHover={playHover} onPlayClick={playClick} />
      </div>

      {/* Command Palette Modal (Ctrl+K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenTerminal={() => {
          setCommandPaletteOpen(false);
          setTerminalOpen(true);
        }}
        onToggleSound={toggleSound}
      />

      {/* Hidden Terminal CLI Modal (~) */}
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Arcade Mini-Game Modal */}
      <GameModal
        isOpen={gameOpen}
        onClose={() => setGameOpen(false)}
      />
    </main>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioApp />
      </LanguageProvider>
    </ThemeProvider>
  );
}
