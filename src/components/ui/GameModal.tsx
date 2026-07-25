'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, X, Trophy, RefreshCw, Zap, Play } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '@/context/LanguageContext';

interface GameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GameModal({ isOpen, onClose }: GameModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [achievementUnlocked, setAchievementUnlocked] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { lang } = useLanguage();

  const gameStateRef = useRef({
    playerX: 300,
    bullets: [] as { x: number; y: number }[],
    bugs: [] as { x: number; y: number; text: string; speed: number; id: number }[],
    keys: { left: false, right: false, space: false },
    lastShot: 0,
    bugIdCounter: 0,
  });

  const startGame = useCallback(() => {
    setScore(0);
    setTimeLeft(30);
    setGameOver(false);
    setAchievementUnlocked(false);
    setIsPlaying(true);

    gameStateRef.current = {
      playerX: 300,
      bullets: [],
      bugs: [],
      keys: { left: false, right: false, space: false },
      lastShot: 0,
      bugIdCounter: 0,
    };
  }, []);

  // Keyboard controls listener
  useEffect(() => {
    if (!isOpen || !isPlaying || gameOver) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        gameStateRef.current.keys.left = true;
      }
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        gameStateRef.current.keys.right = true;
      }
      if (e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault();
        gameStateRef.current.keys.space = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        gameStateRef.current.keys.left = false;
      }
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        gameStateRef.current.keys.right = false;
      }
      if (e.key === ' ' || e.key === 'ArrowUp') {
        gameStateRef.current.keys.space = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isOpen, isPlaying, gameOver]);

  // Main Game Loop & Canvas Rendering
  useEffect(() => {
    if (!isOpen || !isPlaying || gameOver) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const bugTypes = ['404 Bug', 'CORS Error', 'Memory Leak', 'NullPointer', 'SyntaxError'];

    // Timer countdown
    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerInterval);
          setGameOver(true);
          setIsPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Bug spawner
    const bugSpawner = setInterval(() => {
      const state = gameStateRef.current;
      if (state.bugs.length < 7) {
        state.bugs.push({
          id: ++state.bugIdCounter,
          x: Math.random() * (canvas.width - 100) + 50,
          y: -15,
          text: bugTypes[Math.floor(Math.random() * bugTypes.length)],
          speed: Math.random() * 1.5 + 1.2,
        });
      }
    }, 700);

    const loop = (timestamp: number) => {
      const state = gameStateRef.current;

      // Handle Movement
      if (state.keys.left) state.playerX = Math.max(25, state.playerX - 6);
      if (state.keys.right) state.playerX = Math.min(canvas.width - 25, state.playerX + 6);

      // Handle Shooting (keyboard or click)
      if (state.keys.space && timestamp - state.lastShot > 180) {
        state.bullets.push({ x: state.playerX, y: canvas.height - 35 });
        state.lastShot = timestamp;
      }

      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Grid Background
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Draw Ship
      ctx.fillStyle = '#22D3EE';
      ctx.shadowColor = '#22D3EE';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(state.playerX, canvas.height - 35);
      ctx.lineTo(state.playerX - 16, canvas.height - 10);
      ctx.lineTo(state.playerX + 16, canvas.height - 10);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw Bullets
      ctx.fillStyle = '#7C3AED';
      ctx.shadowColor = '#7C3AED';
      ctx.shadowBlur = 8;
      for (let i = state.bullets.length - 1; i >= 0; i--) {
        const b = state.bullets[i];
        b.y -= 8;
        ctx.fillRect(b.x - 2, b.y, 4, 12);
        if (b.y < -10) state.bullets.splice(i, 1);
      }
      ctx.shadowBlur = 0;

      // Draw Bugs & Check Collisions
      for (let i = state.bugs.length - 1; i >= 0; i--) {
        const bug = state.bugs[i];
        bug.y += bug.speed;

        ctx.fillStyle = '#F43F5E';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.fillText(`🐛 ${bug.text}`, bug.x - 30, bug.y);

        // Reset if bug reaches bottom
        if (bug.y > canvas.height + 20) {
          state.bugs.splice(i, 1);
          continue;
        }

        // Bullet hit check
        for (let j = state.bullets.length - 1; j >= 0; j--) {
          const bullet = state.bullets[j];
          if (
            bullet.x >= bug.x - 35 &&
            bullet.x <= bug.x + 35 &&
            bullet.y >= bug.y - 15 &&
            bullet.y <= bug.y + 15
          ) {
            state.bugs.splice(i, 1);
            state.bullets.splice(j, 1);
            setScore((s) => s + 15);
            break;
          }
        }
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(timerInterval);
      clearInterval(bugSpawner);
    };
  }, [isOpen, isPlaying, gameOver]);

  // Mouse move handler on canvas
  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    gameStateRef.current.playerX = Math.max(25, Math.min(canvas.width - 25, x));
  };

  // Mouse click handler on canvas to shoot
  const handleCanvasClick = () => {
    if (!isPlaying) return;
    const state = gameStateRef.current;
    state.bullets.push({ x: state.playerX, y: 320 });
  };

  // Achievement check on game over
  useEffect(() => {
    if (gameOver && score >= 90 && !achievementUnlocked) {
      setAchievementUnlocked(true);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#10B981', '#7C3AED', '#22D3EE'],
      });
    }
  }, [gameOver, score, achievementUnlocked]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050816]/90 backdrop-blur-2xl"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-[#0F172A] border border-purple-500/40 rounded-3xl p-6 shadow-2xl z-10 flex flex-col items-center"
          >
            {/* Window Header */}
            <div className="w-full flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-cyan-400" />
                <h3 className="font-space font-bold text-lg text-white">
                  CODE DEFENDER // BUGS SHOOTER ARCADE
                </h3>
              </div>
              <button onClick={onClose} className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* HUD Status Bar */}
            <div className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-900 rounded-xl mb-4 text-xs font-mono-code">
              <span className="text-purple-400 font-bold">{lang === 'uz' ? 'BAL' : 'SCORE'}: {score}</span>
              <span className="text-slate-400 hidden sm:inline">
                {lang === 'uz' ? 'TUGMALAR: ◄ ► SHOT: SPACE / CLICK' : 'CONTROLS: ◄ ► SHOOT: SPACEBAR / CLICK'}
              </span>
              <span className="text-cyan-400 font-bold">{lang === 'uz' ? 'VAQT' : 'TIME'}: {timeLeft}s</span>
            </div>

            {/* Canvas Shooter Screen */}
            <div className="relative w-full border border-purple-500/30 rounded-2xl overflow-hidden bg-[#050816] flex items-center justify-center min-h-[360px]">
              <canvas
                ref={canvasRef}
                width={600}
                height={360}
                onMouseMove={handleCanvasMouseMove}
                onClick={handleCanvasClick}
                className="block cursor-crosshair max-w-full"
              />

              {/* Start Overlay Screen */}
              {!isPlaying && !gameOver && (
                <div className="absolute inset-0 bg-[#050816]/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <Gamepad2 className="w-14 h-14 text-cyan-400 animate-pulse" />
                  <h4 className="text-2xl font-bold font-space text-white">
                    {lang === 'uz' ? 'Code Defender O’yiniga Xush Kelibsiz!' : 'Welcome to Code Defender!'}
                  </h4>
                  <p className="text-xs text-slate-300 max-w-md font-mono-code leading-relaxed">
                    {lang === 'uz'
                      ? '30 soniya ichida tushayotgan xatoliklarni (404, CORS Error, Memory Leak) yo’q qiling. Klaviatura ◄ ► tugmalari yoki sichqoncha bilan boshqaring, Bo’shliq (Spacebar) yoki Click bilan otasiz.'
                      : 'Destroy falling bugs (404, CORS Error, Memory Leak) in 30 seconds. Use Arrow ◄ ► keys or Mouse to move, Spacebar or Click to fire.'}
                  </p>
                  <button
                    onClick={startGame}
                    className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-space font-bold text-sm shadow-xl shadow-purple-600/30 hover:scale-105 transition-all"
                  >
                    <Play className="w-4 h-4 fill-white" /> {lang === 'uz' ? 'O’yinni Boshlash' : 'Start Mission'}
                  </button>
                </div>
              )}

              {/* Game Over Overlay Screen */}
              {gameOver && (
                <div className="absolute inset-0 bg-[#050816]/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <Trophy className="w-12 h-12 text-amber-400 animate-bounce" />
                  <h4 className="text-2xl font-bold font-space text-white">
                    {lang === 'uz' ? 'O’yin Yakunlandi!' : 'Mission Completed!'}
                  </h4>
                  <div className="text-xl font-mono-code text-cyan-400 font-bold">
                    {lang === 'uz' ? 'Jamlangan Bal' : 'Final Score'}: {score}
                  </div>

                  {achievementUnlocked && (
                    <div className="px-4 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono-code flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      <span>{lang === 'uz' ? 'YANGI NISHON O’CHILDI: «Master Bug Hunter»' : 'ACHIEVEMENT UNLOCKED: «Master Bug Hunter»'}</span>
                    </div>
                  )}

                  <button
                    onClick={startGame}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-space font-bold text-xs hover:scale-105 transition-all"
                  >
                    <RefreshCw className="w-4 h-4" /> {lang === 'uz' ? 'Qayta O’ynash' : 'Play Again'}
                  </button>
                </div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
