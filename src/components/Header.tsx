import { Moon, ShoppingBag, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { ThemeMode } from '../utils/theme';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ cartCount, onOpenCart, theme, onToggleTheme }: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#FAFAFA]/95 backdrop-blur-sm transition-colors duration-200 dark:border-zinc-800/90 dark:bg-[#0B0B0D]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 md:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#111113] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] dark:text-white"
        >
          MOD-PHONE 1
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          <a
            href="#overview"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] dark:hover:text-white"
          >
            Overview
          </a>
          <a
            href="#editions"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] dark:hover:text-white"
          >
            Editions
          </a>
          <a
            href="#configurator"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] dark:hover:text-white"
          >
            Configurator
          </a>
          <a
            href="#specs"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] dark:hover:text-white"
          >
            Specs
          </a>
          <a
            href="#purchase"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] dark:hover:text-white"
          >
            How to Buy
          </a>
        </nav>

        {/* Zone 3: Theme Switch & Shopping Bag */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
            className="relative inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-2.5 text-xs font-semibold text-[#111113] transition-colors hover:border-zinc-400 hover:bg-zinc-50 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:border-zinc-700 dark:bg-[#16161B] dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-[#1F1F26]"
          >
            <span className="relative flex h-5 w-9 items-center rounded-md bg-zinc-200 p-0.5 transition-colors dark:bg-zinc-800">
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 480, damping: 32 }}
                className={`flex h-4 w-4 items-center justify-center rounded-[4px] bg-white shadow-sm dark:bg-[#2E2E38] ${
                  isDark ? 'ml-auto' : 'mr-auto'
                }`}
              >
                {isDark ? (
                  <Moon className="h-2.5 w-2.5 text-[#E39A48]" aria-hidden="true" />
                ) : (
                  <Sun className="h-2.5 w-2.5 text-[#9A5012]" aria-hidden="true" />
                )}
              </motion.span>
            </span>
            <span className="hidden sm:inline">{isDark ? 'Dark' : 'Light'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:bg-white dark:text-[#111113] dark:hover:bg-zinc-200"
          >
            <ShoppingBag
              className="h-4 w-4 text-[#E39A48] dark:text-[#9A5012]"
              aria-hidden="true"
            />
            <span>Bag</span>
            <span className="font-mono text-xs tabular-nums text-zinc-300 dark:text-zinc-600">
              ({cartCount})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
