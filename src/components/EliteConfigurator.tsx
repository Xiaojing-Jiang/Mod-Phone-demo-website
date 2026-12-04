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
      className="scroll-mt-16 border-b border-zinc-200 bg-[#FAFAFA] py-16 transition-colors duration-200 lg:py-20 dark:border-zinc-800 dark:bg-[#0B0B0D]"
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
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9A5012] dark:text-[#E39A48]">
              02. Elite Edition — Full Customization
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-[#111113] sm:text-5xl dark:text-white">
              Configure Your Modules
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Every core module locks into the universal chassis. Select your processor, RAM,
            storage from 512 GB to 5 TB, battery bank, optics, and snap-on packs.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Preview & Summary Module */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors duration-200 dark:border-zinc-800 dark:bg-[#15151A]">
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-[#F4F4F5] dark:border-zinc-800 dark:bg-zinc-100">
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
                    <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      Elite Edition · {config.finish}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-[#111113] dark:text-white">
                      Custom Build
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Total Price</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={totalPrice}
                        data-testid="elite-total-price"
                        initial={{ opacity: 0.5, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, ease: APPLE_EASE }}
                        className="font-mono text-3xl font-semibold text-[#111113] tabular-nums dark:text-white"
                      >
                        {formatUSD(totalPrice)}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Selected Hardware Manifest
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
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
                          <span
                            className="h-1 w-1 rounded-full bg-[#C87A28] dark:bg-[#E39A48]"
                            aria-hidden="true"
                          />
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
              <legend className="text-sm font-semibold text-[#111113] dark:text-white">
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
                          ? 'border-[#111113] bg-white font-semibold text-[#111113] ring-1 ring-[#111113] dark:border-white dark:bg-[#1E1E26] dark:text-white dark:ring-white'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#15151A] dark:text-zinc-300 dark:hover:border-zinc-600'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-zinc-400 dark:border-zinc-500"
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
            <fieldset className="border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <legend className="text-sm font-semibold text-[#111113] dark:text-white">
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
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113] dark:border-white dark:bg-[#1E1E26] dark:ring-white'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#15151A] dark:hover:border-zinc-600'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#111113] dark:text-white">
                          {cpu.label}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">{cpu.detail}</p>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#111113] tabular-nums shrink-0 dark:text-zinc-100">
                        +{formatUSD(cpu.priceDelta)}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* RAM */}
            <fieldset className="border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <legend className="text-sm font-semibold text-[#111113] dark:text-white">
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
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113] dark:border-white dark:bg-[#1E1E26] dark:ring-white'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#15151A] dark:hover:border-zinc-600'
                      }`}
                    >
                      <span className="font-mono text-base font-semibold text-[#111113] tabular-nums dark:text-white">
                        {ram.label}
                      </span>
                      <span className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {ram.detail}
                      </span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums dark:text-[#E39A48]">
                        {ram.priceDelta === 0 ? 'Base Included' : `+${formatUSD(ram.priceDelta)}`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Storage */}
            <fieldset className="border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <legend className="text-sm font-semibold text-[#111113] dark:text-white">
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
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113] dark:border-white dark:bg-[#1E1E26] dark:ring-white'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#15151A] dark:hover:border-zinc-600'
                      }`}
                    >
                      <span className="font-mono text-base font-semibold text-[#111113] tabular-nums dark:text-white">
                        {storage.label}
                      </span>
                      <span className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {storage.detail}
                      </span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums dark:text-[#E39A48]">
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
            <fieldset className="border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <legend className="text-sm font-semibold text-[#111113] dark:text-white">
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
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113] dark:border-white dark:bg-[#1E1E26] dark:ring-white'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#15151A] dark:hover:border-zinc-600'
                      }`}
                    >
                      <span className="font-mono text-sm font-semibold text-[#111113] tabular-nums dark:text-white">
                        {bat.label}
                      </span>
                      <span className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {bat.detail}
                      </span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums dark:text-[#E39A48]">
                        {bat.priceDelta === 0 ? 'Included' : `+${formatUSD(bat.priceDelta)}`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Camera */}
            <fieldset className="border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <legend className="text-sm font-semibold text-[#111113] dark:text-white">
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
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113] dark:border-white dark:bg-[#1E1E26] dark:ring-white'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#15151A] dark:hover:border-zinc-600'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#111113] dark:text-white">
                        {cam.label}
                      </span>
                      <span className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {cam.detail}
                      </span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums dark:text-[#E39A48]">
                        +{formatUSD(cam.priceDelta)}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Wireless Charger */}
            <fieldset className="border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <legend className="text-sm font-semibold text-[#111113] dark:text-white">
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
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113] dark:border-white dark:bg-[#1E1E26] dark:ring-white'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#15151A] dark:hover:border-zinc-600'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#111113] dark:text-white">
                        {ch.label}
                      </span>
                      <span className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {ch.detail}
                      </span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#9A5012] tabular-nums dark:text-[#E39A48]">
                        {ch.priceDelta === 0 ? 'Included' : `+${formatUSD(ch.priceDelta)}`}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Optional Add-On Modules */}
            <fieldset className="border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <legend className="text-sm font-semibold text-[#111113] dark:text-white">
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
                          ? 'border-[#111113] bg-white ring-1 ring-[#111113] dark:border-white dark:bg-[#1E1E26] dark:ring-white'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#15151A] dark:hover:border-zinc-600'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            checked
                              ? 'border-[#111113] bg-[#111113] text-white dark:border-white dark:bg-white dark:text-[#111113]'
                              : 'border-zinc-400 bg-white dark:border-zinc-600 dark:bg-[#111115]'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#111113] dark:text-white">
                            {addon.label}
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">{addon.detail}</p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#111113] tabular-nums shrink-0 dark:text-zinc-100">
                        +{formatUSD(addon.priceDelta)}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            {/* Bottom Summary & Add Custom Build CTA at end of hardware selection */}
            <div className="border-t border-zinc-200 pt-7 dark:border-zinc-800">
              <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-[#15151A]">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Elite Edition · {config.finish}
                  </p>
                  <p className="mt-0.5 font-mono text-2xl font-semibold text-[#111113] tabular-nums dark:text-white">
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
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:border-zinc-700 dark:bg-[#1E1E26] dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:bg-[#272730]"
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
                        : 'bg-[#111113] text-white hover:bg-zinc-800 dark:bg-white dark:text-[#111113] dark:hover:bg-zinc-200'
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
