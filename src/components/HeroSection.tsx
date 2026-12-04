import { useRef } from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PRODUCT_IMAGES } from '../data/productData';

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const HERO_PRINCIPLES = [
  'Should not have just one form',
  'Should not be just a phone',
  'Update components as you need',
  'Built as a pocket computer',
];

const KEY_METRICS = [
  { label: 'Modular Architecture', value: '90% Swappable' },
  { label: 'Expandable Memory', value: 'Up to 128 GB+' },
  { label: 'Wireless Bus Speed', value: '5 GB / second' },
  { label: 'Protection Rating', value: 'IP69K Sealed' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="scroll-mt-16 border-b border-zinc-200 bg-[#FAFAFA] transition-colors duration-200 dark:border-zinc-800 dark:bg-[#0B0B0D]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-8 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: APPLE_EASE }}
            >
              <p className="text-xs font-medium tracking-wide text-[#9A5012] dark:text-[#E39A48]">
                School Project Demo · 2026 Concept Hardware
              </p>

              <h1 className="mt-3 font-display text-5xl font-bold uppercase tracking-tight text-[#111113] leading-[0.94] sm:text-6xl text-balance dark:text-white">
                Why should your next phone be just a phone?
              </h1>

              <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Meet{' '}
                <strong className="font-semibold text-[#111113] dark:text-white">MOD-PHONE 1</strong>
                . Snap in desktop-class RAM, swap processors, attach pro optics, or dock magnetic
                gamepads—all around one durable core.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.a
                  href="#editions"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: APPLE_EASE }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:bg-white dark:text-[#111113] dark:hover:bg-zinc-200"
                >
                  <span>Shop Editions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
                <motion.a
                  href="#configurator"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: APPLE_EASE }}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-[#111113] transition-colors hover:border-zinc-400 hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:border-zinc-700 dark:bg-[#16161B] dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-[#1F1F26]"
                >
                  <SlidersHorizontal
                    className="h-4 w-4 text-[#9A5012] dark:text-[#E39A48]"
                    aria-hidden="true"
                  />
                  <span>Build Elite Edition</span>
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: APPLE_EASE }}
              className="mt-7 border-t border-zinc-200 pt-4 lg:mt-10 lg:pt-5 dark:border-zinc-800"
            >
              <p className="text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                Core Design Principles
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-y-1.5 gap-x-4 sm:grid-cols-2 text-sm text-zinc-700 dark:text-zinc-300">
                {HERO_PRINCIPLES.map((item, idx) => (
                  <li key={item} className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-[#9A5012] tabular-nums dark:text-[#E39A48]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Studio Hardware Visual with Scroll Parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.08, ease: APPLE_EASE }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="relative flex-1 overflow-hidden rounded-xl border border-zinc-200 bg-[#111113] dark:border-zinc-800">
              <motion.img
                src={PRODUCT_IMAGES.darkEcosystem}
                alt="MOD-PHONE 1 modular ecosystem showing central CPU core, battery module, camera module, and gaming grips"
                referrerPolicy="no-referrer"
                style={{ scale: imageScale, y: imageY }}
                className="h-full w-full min-h-[280px] object-cover will-change-transform lg:min-h-[430px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-zinc-200">
                <span className="font-medium text-white">MOD-PHONE 1 Modular Ecosystem</span>
                <span className="font-mono text-zinc-300">
                  Core · Camera · Battery · Gamepads
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Hardware Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: APPLE_EASE }}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 lg:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-800"
        >
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="bg-white px-5 py-4 dark:bg-[#131317]">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {metric.label}
              </p>
              <p className="mt-1 font-mono text-base font-semibold text-[#111113] tabular-nums sm:text-lg dark:text-white">
                {metric.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
