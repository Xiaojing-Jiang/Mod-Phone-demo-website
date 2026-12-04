import { motion } from 'motion/react';
import { PURCHASE_STEPS } from '../data/productData';

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

export function TimelineAndPurchaseSection() {
  return (
    <>
      {/* How to Purchase */}
      <section
        id="purchase"
        className="scroll-mt-16 border-b border-zinc-200 bg-[#FAFAFA] py-16 transition-colors duration-200 lg:py-20 dark:border-zinc-800 dark:bg-[#0B0B0D]"
      >
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9A5012] dark:text-[#E39A48]">
              04. How To Purchase
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-[#111113] sm:text-5xl dark:text-white">
              Six Steps From Spec To Doorstep
            </h2>
          </motion.div>

          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PURCHASE_STEPS.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: APPLE_EASE }}
                className="rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-200 dark:border-zinc-800 dark:bg-[#15151A]"
              >
                <span className="font-mono text-xs font-semibold text-[#9A5012] tabular-nums dark:text-[#E39A48]">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#111113] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.detail}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-[#111113] py-12 text-zinc-300 dark:border-t dark:border-zinc-800 dark:bg-[#08080A]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-white">
              MOD-PHONE 1
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Presented by Xiaojing Jiang &amp; Jeriel Afonso Palenzuela · Academic School Project Demo
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#editions" className="hover:text-white transition-colors">
              Editions
            </a>
            <a href="#configurator" className="hover:text-white transition-colors">
              Configurator
            </a>
            <a href="#specs" className="hover:text-white transition-colors">
              Specifications
            </a>
            <span>Demo Storefront — No real purchases processed</span>
          </div>
        </div>
      </footer>
    </>
  );
}
