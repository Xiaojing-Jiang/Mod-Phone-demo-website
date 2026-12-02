import {
  ADDON_MODULES,
  BATTERY_OPTIONS,
  CAMERA_OPTIONS,
  CHARGER_OPTIONS,
  CPU_OPTIONS,
  ELITE_BASE_PRICE,
  FinishOption,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
} from '../data/productData';

export interface EliteConfig {
  cpuId: string;
  ramId: string;
  storageId: string;
  batteryId: string;
  cameraId: string;
  chargerId: string;
  addonIds: string[];
  finish: FinishOption;
}

export interface CartItem {
  cartKey: string;
  id: string;
  name: string;
  subtitle: string;
  finish: FinishOption;
  unitPrice: number;
  quantity: number;
  image: string;
  specsSummary: string[];
}

export interface CheckoutFormInput {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormInput, string>>;
}

export function getDefaultEliteConfig(): EliteConfig {
  return {
    cpuId: CPU_OPTIONS[2].id, // Qualcomm Snapdragon 8 Gen 6
    ramId: RAM_OPTIONS[3].id, // 128 GB
    storageId: STORAGE_OPTIONS[0].id, // 512 GB base
    batteryId: BATTERY_OPTIONS[2].id, // 10,000 mAh
    cameraId: CAMERA_OPTIONS[2].id, // 100 MP 150x
    chargerId: CHARGER_OPTIONS[2].id, // 240W Wireless Charger
    addonIds: ['gamer-pack'],
    finish: 'Anodized Silver',
  };
}

export function calculateEditionPrice(basePrice: number, storageId: string): number {
  const storage = STORAGE_OPTIONS.find((s) => s.id === storageId);
  return basePrice + (storage?.priceDelta ?? 0);
}

export function calculateElitePrice(config: EliteConfig): number {
  const cpu = CPU_OPTIONS.find((c) => c.id === config.cpuId);
  const ram = RAM_OPTIONS.find((r) => r.id === config.ramId);
  const storage = STORAGE_OPTIONS.find((s) => s.id === config.storageId);
  const battery = BATTERY_OPTIONS.find((b) => b.id === config.batteryId);
  const camera = CAMERA_OPTIONS.find((cam) => cam.id === config.cameraId);
  const charger = CHARGER_OPTIONS.find((ch) => ch.id === config.chargerId);

  const addonsTotal = config.addonIds.reduce((sum, addonId) => {
    const addon = ADDON_MODULES.find((a) => a.id === addonId);
    return sum + (addon ? addon.priceDelta : 0);
  }, 0);

  return (
    ELITE_BASE_PRICE +
    (cpu?.priceDelta ?? 0) +
    (ram?.priceDelta ?? 0) +
    (storage?.priceDelta ?? 0) +
    (battery?.priceDelta ?? 0) +
    (camera?.priceDelta ?? 0) +
    (charger?.priceDelta ?? 0) +
    addonsTotal
  );
}

export function describeEliteConfig(config: EliteConfig): string[] {
  const cpu = CPU_OPTIONS.find((c) => c.id === config.cpuId)?.label ?? '';
  const ram = RAM_OPTIONS.find((r) => r.id === config.ramId)?.label ?? '';
  const storage = STORAGE_OPTIONS.find((s) => s.id === config.storageId)?.label ?? '';
  const battery = BATTERY_OPTIONS.find((b) => b.id === config.batteryId)?.label ?? '';
  const camera = CAMERA_OPTIONS.find((cam) => cam.id === config.cameraId)?.label ?? '';
  const charger = CHARGER_OPTIONS.find((ch) => ch.id === config.chargerId)?.label ?? '';
  const addons = config.addonIds
    .map((id) => ADDON_MODULES.find((a) => a.id === id)?.label)
    .filter((label): label is string => Boolean(label));

  return [cpu, `${ram} RAM`, `${storage} Storage`, `${battery} Battery`, camera, charger, ...addons];
}

export function buildEliteCartKey(config: EliteConfig): string {
  const sortedAddons = [...config.addonIds].sort().join(',');
  return `elite|${config.finish}|${config.cpuId}|${config.ramId}|${config.storageId}|${config.batteryId}|${config.cameraId}|${config.chargerId}|${sortedAddons}`;
}

export function addOrIncrementCartItem(cart: CartItem[], incoming: Omit<CartItem, 'quantity'>): CartItem[] {
  const existing = cart.find((item) => item.cartKey === incoming.cartKey);
  if (existing) {
    return cart.map((item) =>
      item.cartKey === incoming.cartKey ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  return [...cart, { ...incoming, quantity: 1 }];
}

export function updateCartQuantity(cart: CartItem[], cartKey: string, delta: number): CartItem[] {
  return cart
    .map((item) =>
      item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(cart: CartItem[], cartKey: string): CartItem[] {
  return cart.filter((item) => item.cartKey !== cartKey);
}

export function calculateCartSubtotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function calculateCartCount(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function validateCheckoutForm(input: CheckoutFormInput): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const emailTrimmed = input.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.address.trim() || input.address.trim().length < 5) {
    errors.address = 'Please enter a street delivery address.';
  }
  if (!input.city.trim()) {
    errors.city = 'Please enter a city.';
  }
  if (!input.postalCode.trim() || input.postalCode.trim().length < 3) {
    errors.postalCode = 'Please enter a postal code.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateDemoOrderId(seed: number = Date.now()): string {
  const suffix = String(Math.abs(seed) % 9000 + 1000);
  return `MP1-${suffix}`;
}
