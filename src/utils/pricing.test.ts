import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrIncrementCartItem,
  buildEliteCartKey,
  calculateCartCount,
  calculateCartSubtotal,
  calculateEditionPrice,
  calculateElitePrice,
  describeEliteConfig,
  formatUSD,
  getDefaultEliteConfig,
  removeCartItem,
  updateCartQuantity,
  validateCheckoutForm,
} from './pricing';
import { PRODUCT_IMAGES } from '../data/productData';

test('calculateEditionPrice keeps 512 GB as base and scales up to 5 TB', () => {
  assert.equal(calculateEditionPrice(900, '512gb'), 900);
  assert.equal(calculateEditionPrice(1200, '1tb'), 1300);
  assert.equal(calculateEditionPrice(1500, '5tb'), 2080);
});

test('calculateElitePrice sums base price, selected modules, storage, and add-ons accurately', () => {
  // Base (650) + Dimensity 9500 (120) + 16GB (0) + 512GB (0) + 5000mAh (0) + 50MP/50x (80) + 90W (0) + no addons = 850
  const minimal = calculateElitePrice({
    cpuId: 'dimensity-9500',
    ramId: '16gb',
    storageId: '512gb',
    batteryId: '5000mah',
    cameraId: 'cam-50mp-50x',
    chargerId: 'charger-90w',
    addonIds: [],
    finish: 'Obsidian Matte',
  });
  assert.equal(minimal, 850);

  // Max config: Base(650) + SD8G6(320) + 256GB(520) + 5TB(580) + 20000mAh(190) + 100MP/150x(260) + 240W(95) + all 3 addons(500) = 3115
  const maxed = calculateElitePrice({
    cpuId: 'snapdragon-8-gen-6',
    ramId: '256gb',
    storageId: '5tb',
    batteryId: '20000mah',
    cameraId: 'cam-100mp-150x',
    chargerId: 'charger-240w',
    addonIds: ['gamer-pack', 'photographer-pack', 'local-ai-module'],
    finish: 'Titanium Gray',
  });
  assert.equal(maxed, 3115);
});

test('describeEliteConfig lists selected module labels including storage cleanly', () => {
  const def = getDefaultEliteConfig();
  const summary = describeEliteConfig(def);
  assert.ok(summary.includes('Qualcomm Snapdragon 8 Gen 6'));
  assert.ok(summary.includes('128 GB RAM'));
  assert.ok(summary.includes('512 GB Storage'));
  assert.ok(summary.includes('Magnetic Gamer Pack'));
});

test('cart operations add, increment, decrement, remove, and compute subtotals', () => {
  let cart = addOrIncrementCartItem([], {
    cartKey: 'pro|Anodized Silver|512gb',
    id: 'pro',
    name: 'Pro Edition',
    subtitle: 'MediaTek Dimensity 9600 Pro · 32 GB RAM · 512 GB Storage',
    finish: 'Anodized Silver',
    unitPrice: 1200,
    image: PRODUCT_IMAGES.studioKit,
    specsSummary: ['32 GB RAM', '512 GB Storage', '8,000 mAh Battery'],
  });
  assert.equal(calculateCartCount(cart), 1);
  assert.equal(calculateCartSubtotal(cart), 1200);

  // Adding same key increments quantity
  cart = addOrIncrementCartItem(cart, {
    cartKey: 'pro|Anodized Silver|512gb',
    id: 'pro',
    name: 'Pro Edition',
    subtitle: 'MediaTek Dimensity 9600 Pro · 32 GB RAM · 512 GB Storage',
    finish: 'Anodized Silver',
    unitPrice: 1200,
    image: PRODUCT_IMAGES.studioKit,
    specsSummary: ['32 GB RAM', '512 GB Storage', '8,000 mAh Battery'],
  });
  assert.equal(calculateCartCount(cart), 2);
  assert.equal(calculateCartSubtotal(cart), 2400);

  // Decrement removes at 0
  cart = updateCartQuantity(cart, 'pro|Anodized Silver|512gb', -1);
  assert.equal(calculateCartCount(cart), 1);
  cart = removeCartItem(cart, 'pro|Anodized Silver|512gb');
  assert.equal(calculateCartCount(cart), 0);
  assert.equal(calculateCartSubtotal(cart), 0);
});

test('buildEliteCartKey produces deterministic key regardless of addon selection order and distinguishes storage', () => {
  const a = buildEliteCartKey({
    ...getDefaultEliteConfig(),
    addonIds: ['gamer-pack', 'photographer-pack'],
  });
  const b = buildEliteCartKey({
    ...getDefaultEliteConfig(),
    addonIds: ['photographer-pack', 'gamer-pack'],
  });
  const c = buildEliteCartKey({
    ...getDefaultEliteConfig(),
    storageId: '5tb',
    addonIds: ['gamer-pack', 'photographer-pack'],
  });
  assert.equal(a, b);
  assert.notEqual(a, c);
});

test('validateCheckoutForm rejects invalid/empty inputs and accepts valid details', () => {
  const bad = validateCheckoutForm({
    fullName: '',
    email: 'not-an-email',
    address: '12',
    city: '',
    postalCode: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.address);
  assert.ok(bad.errors.city);
  assert.ok(bad.errors.postalCode);

  const good = validateCheckoutForm({
    fullName: 'Xiaojing Jiang',
    email: 'student@ull.edu.es',
    address: 'Calle Astrofisico Francisco Sanchez 1',
    city: 'San Cristobal de La Laguna',
    postalCode: '38200',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
  assert.equal(formatUSD(1500), '$1,500');
});
