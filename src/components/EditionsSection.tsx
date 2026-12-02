import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import {
  EDITIONS,
  EditionPackage,
  FINISH_OPTIONS,
  FinishOption,
  ModuleOption,
  STORAGE_OPTIONS,
} from '../data/productData';
import { calculateEditionPrice, formatUSD } from '../utils/pricing';

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

interface EditionsSectionProps {
  onAddEdition: (edition: EditionPackage, finish: FinishOption, storage: ModuleOption) => void;
}

export function EditionsSection({ onAddEdition }: EditionsSectionProps) {
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, FinishOption>>({
    standard: 'Anodized Silver',
    pro: 'Anodized Silver',
    ultra: 'Obsidian Matte',
  });
  const [selectedStorages, setSelectedStorages] = useState<Record<string, string>>({
    standard: '512gb',
    pro: '512gb',
    ultra: '512gb',
  });
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const handleSelectFinish = (editionId: string, finish: FinishOption) => {
    setSelectedFinishes((prev) => ({ ...prev, [editionId]: finish }));
  };

  const handleSelectStorage = (editionId: string, storageId: string) => {
    setSelectedStorages((prev) => ({ ...prev, [editionId]: storageId }));
  };

  const handleAdd = (edition: EditionPackage) => {
    const finish = selectedFinishes[edition.id] ?? 'Anodized Silver';
    const storageId = selectedStorages[edition.id] ?? STORAGE_OPTIONS[0].id;
    const storage = STORAGE_OPTIONS.find((s) => s.id === storageId) ?? STORAGE_OPTIONS[0];
    onAddEdition(edition, finish, storage);
    setRecentlyAddedId(edition.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === edition.id ? null : curr));
    }, 1400);
  };

  return (
    <section id="editions" className="scroll-mt-16 border-b border-zinc-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: APPLE_EASE }}
          className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9A5012]">
              01. Curated Editions
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-[#111113] sm:text-5xl">
              Pricing &amp; Packages
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Every package starts with 512 GB base storage and scales up to 5 TB, or jump to the{' '}
            <a
              href="#configurator"
              className="font-semibold text-[#111113] underline underline-offset-4 hover:text-[#9A5012]"
            >
              Elite Edition Customizer
            </a>{' '}
            below to specify every component.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {EDITIONS.map((edition, idx) => {
            const activeFinish = selectedFinishes[edition.id] ?? 'Anodized Silver';
            const activeStorageId = selectedStorages[edition.id] ?? STORAGE_OPTIONS[0].id;
            const activeStorage =
              STORAGE_OPTIONS.find((s) => s.id === activeStorageId) ?? STORAGE_OPTIONS[0];
            const unitPrice = calculateEditionPrice(edition.price, activeStorage.id);
            const isAdded = recentlyAddedId === edition.id;

            return (
              <motion.article
                key={edition.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: APPLE_EASE,
                }}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-[#FAFAFA] transition-shadow duration-200 hover:shadow-md ${
                  edition.recommended
                    ? 'border-[#111113] shadow-sm'
                    : 'border-zinc-200'
                }`}
              >
                {/* Studio Product Image with smooth hover zoom */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-white">
                  <img
                    src={edition.image}
                    alt={edition.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                      {edition.recommended ? 'Most Popular · Modular Kit' : 'Modular Kit'}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {edition.ram} · {activeStorage.label}
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111113] whitespace-nowrap">
                      {edition.name}
                    </h3>
                    <p
                      data-testid={`edition-price-${edition.id}`}
                      className="font-mono text-xl font-semibold text-[#111113] tabular-nums shrink-0"
                    >
                      {formatUSD(unitPrice)}
                      <span className="text-xs font-normal text-zinc-500"> / unit</span>
                    </p>
                  </div>

                  <p className="mt-2 text-sm text-zinc-600">{edition.tagline}</p>

                  {/* Spec List */}
                  <dl className="mt-5 flex-1 space-y-2 border-t border-zinc-200 pt-4 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-500">Processor</dt>
                      <dd className="text-right font-medium text-[#111113]">{edition.cpu}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-500">Memory</dt>
                      <dd className="text-right font-medium text-[#111113] tabular-nums">
                        {edition.ram}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-500">Storage</dt>
                      <dd className="text-right font-medium text-[#111113] tabular-nums">
                        {activeStorage.label} NVMe
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-500">Battery</dt>
                      <dd className="text-right font-medium text-[#111113] tabular-nums">
                        {edition.battery}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-500">Optics</dt>
                      <dd className="text-right font-medium text-[#111113]">
                        {edition.camera} · {edition.opticalZoom}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-500">Included</dt>
                      <dd className="text-right font-medium text-[#111113]">
                        {edition.includedPacks.join(', ')}
                      </dd>
                    </div>
                  </dl>

                  {/* Storage Selector, Finish Selector & Action pinned to card bottom */}
                  <div className="mt-auto pt-5">
                    <div className="border-t border-zinc-200 pt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-zinc-500">Modular Storage</span>
                        <span className="font-mono font-medium text-[#111113] tabular-nums">
                          {activeStorage.label}
                          {activeStorage.priceDelta === 0
                            ? ' (Base)'
                            : ` (+${formatUSD(activeStorage.priceDelta)})`}
                        </span>
                      </div>
                      <div
                        role="group"
                        aria-label={`Select storage capacity for ${edition.name}`}
                        className="mt-2.5 grid grid-cols-3 gap-2"
                      >
                        {STORAGE_OPTIONS.map((opt) => {
                          const selected = activeStorage.id === opt.id;
                          return (
                            <motion.button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectStorage(edition.id, opt.id)}
                              whileTap={{ scale: 0.97 }}
                              transition={{ duration: 0.14, ease: APPLE_EASE }}
                              aria-label={`Select ${opt.label} storage for ${edition.name}`}
                              aria-pressed={selected}
                              className={`flex flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                                selected
                                  ? 'border-[#111113] bg-white font-semibold text-[#111113] ring-1 ring-[#111113]'
                                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                              }`}
                            >
                              <span className="font-mono text-xs font-semibold tabular-nums">
                                {opt.label}
                              </span>
                              <span className="font-mono text-[10px] text-[#9A5012] tabular-nums">
                                {opt.priceDelta === 0 ? 'Base' : `+${formatUSD(opt.priceDelta)}`}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-4 border-t border-zinc-200 pt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-zinc-500">Chassis Finish</span>
                        <span className="font-medium text-[#111113]">{activeFinish}</span>
                      </div>
                      <div className="mt-2.5 flex items-center gap-2.5">
                        {FINISH_OPTIONS.map((swatch) => {
                          const selected = activeFinish === swatch.id;
                          return (
                            <motion.button
                              key={swatch.id}
                              type="button"
                              onClick={() => handleSelectFinish(edition.id, swatch.id)}
                              whileHover={{ scale: 1.08 }}
                              whileTap={{ scale: 0.94 }}
                              transition={{ duration: 0.16, ease: APPLE_EASE }}
                              aria-label={`Select ${swatch.label} finish for ${edition.name}`}
                              aria-pressed={selected}
                              className={`h-8 w-8 rounded-full border-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                                selected
                                  ? 'scale-110 border-[#111113] ring-2 ring-[#C87A28]/50'
                                  : 'border-zinc-300'
                              }`}
                              style={{ backgroundColor: swatch.hex }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 pt-2">
                      <motion.button
                        type="button"
                        onClick={() => handleAdd(edition)}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.15, ease: APPLE_EASE }}
                        className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                          isAdded
                            ? 'bg-emerald-700 text-white'
                            : edition.recommended
                              ? 'bg-[#111113] text-white hover:bg-zinc-800'
                              : 'border border-zinc-300 bg-white text-[#111113] hover:border-[#111113] hover:bg-zinc-100'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Added {edition.name}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            <span>
                              Add {edition.name} to Bag — {formatUSD(unitPrice)}
                            </span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
