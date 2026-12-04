import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MODULE_SPOTLIGHTS, TECHNICAL_SPECS } from '../data/productData';

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const KEY_FEATURES = [
  {
    index: '01',
    title: '90% Customizable',
    description:
      'Adjust your phone to what you actually need. Swap batteries, camera optics, memory DIMMs, and gaming grips without tools.',
  },
  {
    index: '02',
    title: 'Easier & Cheaper Repair',
    description:
      'If a battery degrades or a lens scratches, replace only that magnetic module instead of discarding the entire phone.',
  },
  {
    index: '03',
    title: 'Scalable Performance',
    description:
      'Scale effortlessly from everyday communication to console-grade handheld gaming or offline local AI workloads.',
  },
];

export function HardwareSpecsSection() {
  const [activeId, setActiveId] = useState<string>(MODULE_SPOTLIGHTS[0].id);
  const activeModule =
    MODULE_SPOTLIGHTS.find((m) => m.id === activeId) ?? MODULE_SPOTLIGHTS[0];

  return (
    <section
      id="specs"
      className="scroll-mt-16 border-b border-zinc-200 bg-white py-16 transition-colors duration-200 lg:py-20 dark:border-zinc-800 dark:bg-[#101013]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: APPLE_EASE }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9A5012] dark:text-[#E39A48]">
              03. Hardware Architecture &amp; Specs
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-[#111113] sm:text-5xl dark:text-white">
              Engineered To Be Upgraded
            </h2>
          </div>

          {/* Interactive Module Switcher with Apple-style gliding pill */}
          <div
            role="tablist"
            aria-label="Hardware module spotlights"
            className="inline-flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1 transition-colors dark:bg-[#1A1A20]"
          >
            {MODULE_SPOTLIGHTS.map((mod) => {
              const selected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(mod.id)}
                  className={`relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                    selected
                      ? 'text-[#111113] dark:text-white'
                      : 'text-zinc-600 hover:text-[#111113] dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="spotlight-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-white shadow-sm dark:bg-[#2A2A33]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{mod.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Active Spotlight Panel with AnimatePresence crossfade */}
        <div className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA] transition-colors duration-200 dark:border-zinc-800 dark:bg-[#16161B]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              className="grid grid-cols-1 items-stretch lg:grid-cols-12"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-white lg:col-span-6 lg:aspect-auto lg:border-r lg:border-b-0 dark:border-zinc-800 dark:bg-zinc-100">
                <motion.img
                  src={activeModule.image}
                  alt={activeModule.imageAlt}
                  referrerPolicy="no-referrer"
                  initial={{ scale: 1.03 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.45, ease: APPLE_EASE }}
                  className="h-full w-full min-h-[260px] object-cover lg:min-h-[360px]"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#9A5012] dark:text-[#E39A48]">
                    {activeModule.category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#111113] dark:text-white">
                    {activeModule.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {activeModule.description}
                  </p>
                </div>

                <dl className="mt-6 space-y-3 border-t border-zinc-200 pt-5 text-sm dark:border-zinc-800">
                  {activeModule.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4"
                    >
                      <dt className="text-zinc-500 dark:text-zinc-400">{spec.label}</dt>
                      <dd className="font-mono font-medium text-[#111113] sm:text-right dark:text-zinc-100">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3 Key Features */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-10 md:grid-cols-3 dark:border-zinc-800">
          {KEY_FEATURES.map((feat, idx) => (
            <motion.div
              key={feat.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: APPLE_EASE }}
            >
              <p className="font-mono text-xs font-semibold text-[#9A5012] tabular-nums dark:text-[#E39A48]">
                {feat.index}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-[#111113] dark:text-white">
                {feat.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Product Specifications Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: APPLE_EASE }}
          className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800"
        >
          <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111113] dark:text-white">
            Product Specifications
          </h3>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white transition-colors duration-200 dark:border-zinc-800 dark:bg-[#16161B]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:bg-[#1B1B22] dark:text-zinc-400">
                  <th scope="col" className="px-5 py-3.5 w-1/3">
                    Feature
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Specification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {TECHNICAL_SPECS.map((row) => (
                  <tr
                    key={row.feature}
                    className="transition-colors hover:bg-zinc-50/70 dark:hover:bg-[#1F1F27]"
                  >
                    <td className="px-5 py-3.5 font-medium text-[#111113] dark:text-white">
                      {row.feature}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-zinc-700 sm:text-sm tabular-nums dark:text-zinc-300">
                      {row.specification}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
