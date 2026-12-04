/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CartDrawer } from './components/CartDrawer';
import { EditionsSection } from './components/EditionsSection';
import { EliteConfigurator } from './components/EliteConfigurator';
import { HardwareSpecsSection } from './components/HardwareSpecsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TimelineAndPurchaseSection } from './components/TimelineAndPurchaseSection';
import { EditionPackage, FinishOption, ModuleOption, PRODUCT_IMAGES } from './data/productData';
import {
  addOrIncrementCartItem,
  buildEliteCartKey,
  calculateCartCount,
  calculateEditionPrice,
  CartItem,
  describeEliteConfig,
  EliteConfig,
  removeCartItem,
  updateCartQuantity,
} from './utils/pricing';
import {
  applyThemeToDocument,
  getStoredTheme,
  getSystemPrefersDark,
  resolveInitialTheme,
  saveThemePreference,
  ThemeMode,
  toggleThemeMode,
} from './utils/theme';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() =>
    resolveInitialTheme(getStoredTheme(), getSystemPrefersDark())
  );

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (getStoredTheme() === null) {
        setTheme(event.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', handleSystemChange);
    return () => media.removeEventListener('change', handleSystemChange);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = toggleThemeMode(prev);
      saveThemePreference(next);
      return next;
    });
  };

  const handleAddEdition = (
    edition: EditionPackage,
    finish: FinishOption,
    storage: ModuleOption
  ) => {
    const unitPrice = calculateEditionPrice(edition.price, storage.id);
    setCart((prev) =>
      addOrIncrementCartItem(prev, {
        cartKey: `${edition.id}|${finish}|${storage.id}`,
        id: edition.id,
        name: edition.name,
        subtitle: `${edition.cpu} · ${edition.ram} · ${storage.label} Storage`,
        finish,
        unitPrice,
        image: edition.image,
        specsSummary: [
          edition.cpu,
          edition.ram,
          `${storage.label} Storage`,
          edition.battery,
          edition.charger,
        ],
      })
    );
  };

  const handleAddCustomBuild = (config: EliteConfig, price: number) => {
    const manifest = describeEliteConfig(config);
    setCart((prev) =>
      addOrIncrementCartItem(prev, {
        cartKey: buildEliteCartKey(config),
        id: 'elite',
        name: 'Elite Edition (Custom)',
        subtitle: manifest.slice(0, 2).join(' · '),
        finish: config.finish,
        unitPrice: price,
        image:
          config.addonIds.length > 0 ? PRODUCT_IMAGES.studioKit : PRODUCT_IMAGES.coreUnit,
        specsSummary: manifest,
      })
    );
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, cartKey, delta));
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => removeCartItem(prev, cartKey));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const cartCount = calculateCartCount(cart);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen bg-[#FAFAFA] text-[#111113] transition-colors duration-200 dark:bg-[#0B0B0D] dark:text-zinc-100"
      >
        <Header
          cartCount={cartCount}
          onOpenCart={() => setIsCartOpen(true)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main>
          <HeroSection />
          <EditionsSection onAddEdition={handleAddEdition} />
          <EliteConfigurator onAddCustomBuild={handleAddCustomBuild} />
          <HardwareSpecsSection />
          <TimelineAndPurchaseSection />
        </main>

        <CartDrawer
          isOpen={isCartOpen}
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </MotionConfig>
  );
}
