import { useState } from 'react';
import { Check, Plus, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ADDON_MODULES,
  BATTERY_OPTIONS,
  CAMERA_OPTIONS,
  CHARGER_OPTIONS,
  CPU_OPTIONS,
  FINISH_OPTIONS,
  FinishOption,
  PRODUCT_IMAGES,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
} from '../data/productData';
import {
  calculateElitePrice,
  describeEliteConfig,
  EliteConfig,
  formatUSD,
  getDefaultEliteConfig,
} from '../utils/pricing';

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

interface EliteConfiguratorProps {
  onAddCustomBuild: (config: EliteConfig, price: number) => void;
}

export function EliteConfigurator({ onAddCustomBuild }: EliteConfiguratorProps) {
  const [config, setConfig] = useState<EliteConfig>(getDefaultEliteConfig);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const totalPrice = calculateElitePrice(config);
  const manifest = describeEliteConfig(config);

  const toggleAddon = (addonId: string) => {
    setConfig((prev) => {
      const exists = prev.addonIds.includes(addonId);
      return {
        ...prev,
        addonIds: exists
          ? prev.addonIds.filter((id) => id !== addonId)
          : [...prev.addonIds, addonId],
      };
    });
  };

  const handleReset = () => {
    setConfig(getDefaultEliteConfig());
  };

  const handleAdd = () => {
    onAddCustomBuild(config, totalPrice);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
  };

  // Switch preview image dynamically depending on selected finish and add-ons
  const previewImage =
    config.finish === 'Obsidian Matte'
      ? PRODUCT_IMAGES.darkEcosystem
      : config.finish === 'Titanium Gray'
        ? PRODUCT_IMAGES.whiteFlatlay
        : config.addonIds.length > 0
          ? PRODUCT_IMAGES.studioKit
          : PRODUCT_IMAGES.coreUnit;

  return (
    <section
      id="configurator"
      className="scroll-mt-16 border-b border-zinc-200 bg-[#FAFAFA] py-16 lg:py-20"
    >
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
              02. Elite Edition — Full Customization
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-[#111113] sm:text-5xl">
              Configure Your Modules
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Every core module locks into the universal chassis. Select your processor, RAM,
            storage from 512 GB to 5 TB, battery bank, optics, and snap-on packs.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Preview & Summary Module */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-[#F4F4F5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewImage}
                    src={previewImage}
                    alt={`MOD-PHONE 1 Elite Edition custom build in ${config.finish}`}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.015 }}
                    transition={{ duration: 0.32, ease: APPLE_EASE }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              <div className="p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                      Elite Edition · {config.finish}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-[#111113]">
                      Custom Build
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-500">Total Price</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={totalPrice}
                        data-testid="elite-total-price"
                        initial={{ opacity: 0.5, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, ease: APPLE_EASE }}
                        className="font-mono text-3xl font-semibold text-[#111113] tabular-nums"
                      >
                        {formatUSD(totalPrice)}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-5 border-t border-zinc-200 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    Selected Hardware Manifest
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-700">
                    <AnimatePresence initial={false}>
                      {manifest.map((line) => (
                        <motion.li
                          key={line}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 6 }}
                          transition={{ duration: 0.2, ease: APPLE_EASE }}
                          className="flex items-center gap-2"
                        >
                          <span className="h-1 w-1 rounded-full bg-[#C87A28]" aria-hidden="true" />
                          <span>{line}</span>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Configuration Controls */}
          <div className="space-y-8 lg:col-span-7">
            {/* Chassis Finish */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#111113]">
                1. Chassis Finish
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {FINISH_OPTIONS.map((swatch) => {
                  const selected = config.finish === swatch.id;
                  return (
                    <motion.button
                      key={swatch.id}
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.14, ease: APPLE_EASE }}
                      onClick={() =>
                        setConfig((prev) => ({ ...prev, finish: swatch.id as FinishOption }))
                      }
                      aria-pressed={selected}
                      className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                        selected
                          ? 'border-[#111113] bg-white font-semibold text-[#111113] ring-1 ring-[#111113]'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-zinc-400"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{swatch.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Processor */}
            <fieldset className="border-t border-zinc-200 pt-7">
              <legend className="text-sm font-semibold text-[#111113]">
                2. Processor (CPU Module)
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-3">
                {CPU_OPTIONS.map((cpu) => {
                  const selected = config.cpuId === cpu.id;
                  return (
                    <motion.button
                      key={cpu.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.14, ease: APPLE_EASE }}
                      onClick={() => setConfig((prev) => ({ ...prev, cpuId: cpu.id }))}
                      aria-pressed={selected}
                      className={`flex items-center justify-between gap-4 rounded-lg border px-4 py-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                        selected
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113]'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#111113]">{cpu.label}</p>
                        <p className="text-xs text-zinc-500">{cpu.detail}</p>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#111113] tabular-nums shrink-0">
                        +{formatUSD(cpu.priceDelta)}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* RAM */}
            <fieldset className="border-t border-zinc-200 pt-7">
              <legend className="text-sm font-semibold text-[#111113]">
                3. Modular Memory (RAM)
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {RAM_OPTIONS.map((ram) => {
                  const selected = config.ramId === ram.id;
                  return (
                    <motion.button
                      key={ram.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.14, ease: APPLE_EASE }}
                      onClick={() => setConfig((prev) => ({ ...prev, ramId: ram.id }))}
                      aria-pressed={selected}
                      className={`flex flex-col justify-between rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                        selected
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113]'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <span className="font-mono text-base font-semibold text-[#111113] tabular-nums">
                        {ram.label}
                      </span>
                      <span className="mt-0.5 text-xs text-zinc-500">{ram.detail}</span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums">
                        {ram.priceDelta === 0 ? 'Base Included' : `+${formatUSD(ram.priceDelta)}`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Storage */}
            <fieldset className="border-t border-zinc-200 pt-7">
              <legend className="text-sm font-semibold text-[#111113]">
                4. Modular Storage (512 GB – 5 TB)
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {STORAGE_OPTIONS.map((storage) => {
                  const selected = config.storageId === storage.id;
                  return (
                    <motion.button
                      key={storage.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.14, ease: APPLE_EASE }}
                      onClick={() => setConfig((prev) => ({ ...prev, storageId: storage.id }))}
                      aria-label={`Select ${storage.label} storage for Elite Edition`}
                      aria-pressed={selected}
                      className={`flex flex-col justify-between rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                        selected
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113]'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <span className="font-mono text-base font-semibold text-[#111113] tabular-nums">
                        {storage.label}
                      </span>
                      <span className="mt-0.5 text-xs text-zinc-500">{storage.detail}</span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums">
                        {storage.priceDelta === 0
                          ? 'Base Included'
                          : `+${formatUSD(storage.priceDelta)}`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Battery */}
            <fieldset className="border-t border-zinc-200 pt-7">
              <legend className="text-sm font-semibold text-[#111113]">
                5. Battery Bank Module
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {BATTERY_OPTIONS.map((bat) => {
                  const selected = config.batteryId === bat.id;
                  return (
                    <motion.button
                      key={bat.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.14, ease: APPLE_EASE }}
                      onClick={() => setConfig((prev) => ({ ...prev, batteryId: bat.id }))}
                      aria-pressed={selected}
                      className={`flex flex-col justify-between rounded-lg border px-3.5 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                        selected
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113]'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <span className="font-mono text-sm font-semibold text-[#111113] tabular-nums">
                        {bat.label}
                      </span>
                      <span className="mt-0.5 text-xs text-zinc-500">{bat.detail}</span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums">
                        {bat.priceDelta === 0 ? 'Included' : `+${formatUSD(bat.priceDelta)}`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Camera */}
            <fieldset className="border-t border-zinc-200 pt-7">
              <legend className="text-sm font-semibold text-[#111113]">
                6. Camera &amp; Optical Zoom Module
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {CAMERA_OPTIONS.map((cam) => {
                  const selected = config.cameraId === cam.id;
                  return (
                    <motion.button
                      key={cam.id}
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.14, ease: APPLE_EASE }}
                      onClick={() => setConfig((prev) => ({ ...prev, cameraId: cam.id }))}
                      aria-pressed={selected}
                      className={`flex flex-col justify-between rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                        selected
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113]'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#111113]">{cam.label}</span>
                      <span className="mt-1 text-xs text-zinc-500">{cam.detail}</span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums">
                        +{formatUSD(cam.priceDelta)}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Wireless Charger */}
            <fieldset className="border-t border-zinc-200 pt-7">
              <legend className="text-sm font-semibold text-[#111113]">
                7. Wireless Charging Dock
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {CHARGER_OPTIONS.map((ch) => {
                  const selected = config.chargerId === ch.id;
                  return (
                    <motion.button
                      key={ch.id}
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.14, ease: APPLE_EASE }}
                      onClick={() => setConfig((prev) => ({ ...prev, chargerId: ch.id }))}
                      aria-pressed={selected}
                      className={`flex flex-col justify-between rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                        selected
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113]'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#111113]">{ch.label}</span>
                      <span className="mt-1 text-xs text-zinc-500">{ch.detail}</span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums">
                        {ch.priceDelta === 0 ? 'Included' : `+${formatUSD(ch.priceDelta)}`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Optional Add-On Modules */}
            <fieldset className="border-t border-zinc-200 pt-7">
              <legend className="text-sm font-semibold text-[#111113]">
                8. Expansion Packs &amp; Snap-On Modules
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-3">
                {ADDON_MODULES.map((addon) => {
                  const checked = config.addonIds.includes(addon.id);
                  return (
                    <motion.button
                      key={addon.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.14, ease: APPLE_EASE }}
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`flex items-center justify-between gap-4 rounded-lg border px-4 py-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                        checked
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113]'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            checked
                              ? 'border-[#111113] bg-[#111113] text-white'
                              : 'border-zinc-400 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#111113]">{addon.label}</p>
                          <p className="text-xs text-zinc-500">{addon.detail}</p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#111113] tabular-nums shrink-0">
                        +{formatUSD(addon.priceDelta)}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Bottom Summary & Add Custom Build CTA at end of hardware selection */}
            <div className="border-t border-zinc-200 pt-7">
              <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                    Elite Edition · {config.finish}
                  </p>
                  <p className="mt-0.5 font-mono text-2xl font-semibold text-[#111113] tabular-nums">
                    {formatUSD(totalPrice)}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <motion.button
                    type="button"
                    onClick={handleReset}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.15, ease: APPLE_EASE }}
                    aria-label="Reset custom build configuration to defaults"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Reset</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={handleAdd}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15, ease: APPLE_EASE }}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] ${
                      addedFeedback
                        ? 'bg-emerald-700 text-white'
                        : 'bg-[#111113] text-white hover:bg-zinc-800'
                    }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Added Custom Build</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add Custom Build — {formatUSD(totalPrice)}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
