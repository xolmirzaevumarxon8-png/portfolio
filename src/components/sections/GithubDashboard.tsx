'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, BookOpen, Flame, Activity } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface GithubDashboardProps {
  onPlayHover: () => void;
}

interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: string;
}

interface RepoData {
  name: string;
  stars: number;
  forks: number;
  lang: string;
  desc: string;
  url: string;
}

export default function GithubDashboard({ onPlayHover }: GithubDashboardProps) {
  const { lang } = useLanguage();
  const stats = PORTFOLIO_DATA.githubStats;

  const [followers, setFollowers] = useState<number>(stats.followers);
  const [totalStars, setTotalStars] = useState<number>(stats.totalStars);
  const [totalContributions, setTotalContributions] = useState<number>(stats.contributionsThisYear);
  const [streakDays, setStreakDays] = useState<number>(stats.commitStreakDays);
  const [contributionWeeks, setContributionWeeks] = useState<ContributionDay[][] | null>(null);
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchGithubData() {
      try {
        setLoading(true);

        // 1. Fetch User Profile
        const userRes = await fetch(`https://api.github.com/users/${stats.username}`);
        if (userRes.ok) {
          const userData = await userRes.json();
          if (isMounted && userData) {
            if (userData.followers !== undefined) setFollowers(userData.followers);
          }
        }

        // 2. Fetch User Repositories
        const reposRes = await fetch(`https://api.github.com/users/${stats.username}/repos?sort=updated&per_page=10`);
        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (isMounted && Array.isArray(reposData)) {
            let starsSum = 0;
            const mappedRepos: RepoData[] = reposData.map((r: any) => {
              starsSum += r.stargazers_count || 0;
              return {
                name: r.name,
                stars: r.stargazers_count || 0,
                forks: r.forks_count || 0,
                lang: r.language || 'Code',
                desc: r.description || (lang === 'uz' ? 'O’zbekcha: Veb-dasturlash loyihasi' : 'Web application repository'),
                url: r.html_url,
              };
            });

            if (starsSum > 0) setTotalStars(starsSum);
            if (mappedRepos.length > 0) setRepos(mappedRepos.slice(0, 4));
          }
        }

        // 3. Fetch Contribution Graph Calendar
        const contribRes = await fetch(`https://github-contributions-api.deno.dev/${stats.username}.json`);
        if (contribRes.ok) {
          const contribData = await contribRes.json();
          if (isMounted && contribData && Array.isArray(contribData.contributions)) {
            const rawWeeks: ContributionDay[][] = contribData.contributions;
            const flatDays = rawWeeks.flat();
            const sumContributions = flatDays.reduce((acc, d) => acc + (d.contributionCount || 0), 0);

            // Calculate current active streak
            let streak = 0;
            const reversedDays = [...flatDays].reverse();
            for (const d of reversedDays) {
              if (d.contributionCount > 0) {
                streak++;
              } else if (streak > 0) {
                break;
              }
            }

            if (sumContributions > 0) setTotalContributions(sumContributions);
            if (streak > 0) setStreakDays(streak);
            setContributionWeeks(rawWeeks.slice(-40)); // keep last 40 weeks
          }
        }
      } catch (err) {
        console.error('GitHub API live fetch error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchGithubData();

    return () => {
      isMounted = false;
    };
  }, [stats.username, lang]);

  // Styling helper for contribution squares
  const getSquareColor = (day?: ContributionDay, wIndex?: number, dIndex?: number) => {
    if (day) {
      if (day.contributionCount === 0) return 'bg-slate-900/90 border-white/5';
      if (day.contributionLevel === 'FIRST_QUARTILE' || day.contributionCount === 1) return 'bg-purple-950/80 border-purple-700/50';
      if (day.contributionLevel === 'SECOND_QUARTILE' || day.contributionCount <= 3) return 'bg-purple-600 border-purple-400 shadow-[0_0_5px_#9333EA]';
      if (day.contributionLevel === 'THIRD_QUARTILE' || day.contributionCount <= 6) return 'bg-blue-500 border-blue-300 shadow-[0_0_8px_#3B82F6]';
      return 'bg-cyan-400 border-cyan-200 shadow-[0_0_10px_#22D3EE]';
    }

    // Fallback seed grid if API loading or offline
    const seed = ((wIndex || 0) * 13 + (dIndex || 0) * 37 + 7) % 100;
    if (seed < 35) return 'bg-slate-900 border-white/5';
    if (seed < 65) return 'bg-purple-900/60 border-purple-700/50';
    if (seed < 85) return 'bg-purple-600 border-purple-400';
    return 'bg-cyan-400 border-cyan-200 shadow-[0_0_8px_#22D3EE]';
  };

  const displayRepos = repos.length > 0 ? repos : stats.recentRepos.map((r) => ({
    ...r,
    url: `${PORTFOLIO_DATA.developer.socials.github}/${r.name}`,
  }));

  const weeksCount = 40;
  const daysPerWeek = 7;

  return (
    <section id="github" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Background Glow Accent */}
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono-code mb-4">
            <GithubIcon className="w-3.5 h-3.5 text-purple-400" />
            {lang === 'uz' ? 'JONLI GITHUB TELEMETRIYASI' : 'REAL-TIME GITHUB TELEMETRY'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            GitHub Metrics & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              {lang === 'uz' ? 'Jonli Heatmap Grafikasi' : 'Live Contribution Heatmap'}
            </span>
          </h2>
        </div>

        {/* Top Summary Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="glass-card p-6 rounded-2xl border border-white/10 text-center">
            <Star className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="text-2xl font-bold font-space text-white">{totalStars}</div>
            <div className="text-xs text-slate-400 font-mono-code uppercase mt-1">Total GitHub Stars</div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 text-center">
            <BookOpen className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
            <div className="text-2xl font-bold font-space text-white">{followers}</div>
            <div className="text-xs text-slate-400 font-mono-code uppercase mt-1">Followers</div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 text-center">
            <Activity className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold font-space text-white">{totalContributions}</div>
            <div className="text-xs text-slate-400 font-mono-code uppercase mt-1">Total Contributions</div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/10 text-center">
            <Flame className="w-6 h-6 text-rose-400 mx-auto mb-2" />
            <div className="text-2xl font-bold font-space text-white">{streakDays} Days</div>
            <div className="text-xs text-slate-400 font-mono-code uppercase mt-1">Active Commit Streak</div>
          </div>
        </div>

        {/* Live Contribution Graph Heat Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onMouseEnter={onPlayHover}
          className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 mb-12 overflow-x-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold font-space text-white flex items-center gap-2">
              <GithubIcon className="w-4 h-4 text-cyan-400" />
              <span>
                {totalContributions} {lang === 'uz' ? 'ta GitHub Aktivlik (O’tgan 1 Yilda)' : 'Contributions in the Last Year'}
              </span>
            </h3>
            <span className="text-xs text-slate-400 font-mono-code flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>@{stats.username}</span>
            </span>
          </div>

          {/* Grid Squares */}
          <div className="flex gap-1.5 min-w-[700px]">
            {contributionWeeks && contributionWeeks.length > 0 ? (
              contributionWeeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5 flex-1">
                  {week.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      title={`${day.date}: ${day.contributionCount} contributions`}
                      className={`w-full h-3 rounded-sm border ${getSquareColor(day)} transition-all hover:scale-150 cursor-pointer`}
                    />
                  ))}
                </div>
              ))
            ) : (
              Array.from({ length: weeksCount }).map((_, w) => (
                <div key={w} className="flex flex-col gap-1.5 flex-1">
                  {Array.from({ length: daysPerWeek }).map((_, d) => (
                    <div
                      key={d}
                      className={`w-full h-3 rounded-sm border ${getSquareColor(undefined, w, d)} transition-all hover:scale-125 cursor-pointer`}
                    />
                  ))}
                </div>
              ))
            )}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-2 text-xs font-mono-code text-slate-400 mt-5">
            <span>{lang === 'uz' ? 'Kamroq' : 'Less'}</span>
            <div className="w-3 h-3 rounded bg-slate-900 border border-white/10" />
            <div className="w-3 h-3 rounded bg-purple-950/80 border border-purple-700/50" />
            <div className="w-3 h-3 rounded bg-purple-600 border border-purple-400" />
            <div className="w-3 h-3 rounded bg-cyan-400 border border-cyan-200" />
            <span>{lang === 'uz' ? 'Ko’proq' : 'More'}</span>
          </div>
        </motion.div>

        {/* Top Languages & Recent Repositories Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Top Languages */}
          <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-white/10">
            <h3 className="text-lg font-bold font-space text-white mb-6">
              {lang === 'uz' ? 'Eng Ko’p Ishlatilgan Tillar' : 'Most Used Languages'}
            </h3>
            <div className="space-y-4">
              {stats.topLanguages.map((langItem) => (
                <div key={langItem.name}>
                  <div className="flex items-center justify-between text-xs font-mono-code mb-1">
                    <span className="text-slate-200">{langItem.name}</span>
                    <span className="text-cyan-400 font-bold">{langItem.percentage}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden p-[1px]">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${langItem.percentage}%`, backgroundColor: langItem.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Repositories */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold font-space text-white">
                {lang === 'uz' ? 'Jonli Repozitoriyalar' : 'Live Repositories'}
              </h3>
              <a
                href={PORTFOLIO_DATA.developer.socials.github}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono-code text-cyan-400 hover:text-white transition-colors"
              >
                {lang === 'uz' ? 'Hammasini Ko’rish →' : 'View All GitHub →'}
              </a>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {displayRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={onPlayHover}
                  className="glass-card p-5 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-mono-code font-bold text-sm text-cyan-300 group-hover:text-white transition-colors">
                        {repo.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono-code bg-slate-800 text-slate-300">
                        {repo.lang}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2 mb-4">
                      {repo.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono-code text-slate-400">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5 text-purple-400" /> {repo.forks}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
