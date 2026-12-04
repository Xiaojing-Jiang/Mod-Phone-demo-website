import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  calculateCartSubtotal,
  CartItem,
  CheckoutFormInput,
  formatUSD,
  generateDemoOrderId,
  validateCheckoutForm,
} from '../utils/pricing';

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

interface ConfirmedReceipt {
  orderId: string;
  customerName: string;
  email: string;
  addressSummary: string;
  total: number;
  items: CartItem[];
}

const INITIAL_FORM: CheckoutFormInput = {
  fullName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [form, setForm] = useState<CheckoutFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormInput, string>>>({});
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  const subtotal = calculateCartSubtotal(items);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, step, items.length]);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setReceipt({
      orderId: generateDemoOrderId(),
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      addressSummary: `${form.address.trim()}, ${form.city.trim()} ${form.postalCode.trim()}`,
      total: subtotal,
      items: [...items],
    });
    onClearCart();
    setForm(INITIAL_FORM);
    setStep('confirmed');
  };

  const handleContinueShopping = () => {
    setReceipt(null);
    setStep('bag');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cart-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: APPLE_EASE }}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px] dark:bg-black/65"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          {/* Clickable backdrop */}
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={onClose}
            className="flex-1 cursor-default"
          />

          <motion.div
            key="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: APPLE_EASE }}
            className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#131317]"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
              <div className="flex items-center gap-2.5">
                <ShoppingBag
                  className="h-5 w-5 text-[#111113] dark:text-white"
                  aria-hidden="true"
                />
                <h2
                  id="cart-drawer-title"
                  className="text-base font-semibold text-[#111113] dark:text-white"
                >
                  {step === 'bag' && 'Your Modular Bag'}
                  {step === 'checkout' && 'Demo Checkout'}
                  {step === 'confirmed' && 'Order Confirmation'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag drawer"
                className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-[#111113] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Drawer Body with animated step switching */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait">
                {step === 'confirmed' && receipt ? (
                  <motion.div
                    key="step-confirmed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: APPLE_EASE }}
                    className="space-y-6"
                  >
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-800/70 dark:bg-emerald-950/40">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-mono text-xs font-semibold uppercase text-emerald-800 dark:text-emerald-300">
                            Order #{receipt.orderId} Confirmed
                          </p>
                          <h3 className="mt-1 text-base font-semibold text-[#111113] dark:text-white">
                            Fast Home Delivery Scheduled (Demo)
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                            This is a school project demonstration receipt for {receipt.customerName}.
                            No payment was charged and no physical shipment was created.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
                      <div className="flex justify-between">
                        <span className="text-zinc-500 dark:text-zinc-400">Recipient</span>
                        <span className="font-medium text-[#111113] dark:text-white">
                          {receipt.customerName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500 dark:text-zinc-400">Email</span>
                        <span className="font-medium text-[#111113] dark:text-white">
                          {receipt.email}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-zinc-500 shrink-0 dark:text-zinc-400">Delivery</span>
                        <span className="text-right font-medium text-[#111113] dark:text-white">
                          {receipt.addressSummary}
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
                      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                        Items Ordered
                      </p>
                      <ul className="mt-3 space-y-3">
                        {receipt.items.map((item) => (
                          <li key={item.cartKey} className="flex justify-between gap-3 text-sm">
                            <div>
                              <p className="font-medium text-[#111113] dark:text-white">
                                {item.name} × {item.quantity}
                              </p>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                {item.finish}
                              </p>
                            </div>
                            <span className="font-mono font-medium text-[#111113] tabular-nums dark:text-white">
                              {formatUSD(item.unitPrice * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex justify-between border-t border-zinc-200 pt-3 text-base font-semibold text-[#111113] dark:border-zinc-800 dark:text-white">
                        <span>Total (Demo)</span>
                        <span className="font-mono tabular-nums">{formatUSD(receipt.total)}</span>
                      </div>
                    </div>
                  </motion.div>
                ) : items.length === 0 ? (
                  <motion.div
                    key="step-empty"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: APPLE_EASE }}
                    className="flex h-full flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-base font-semibold text-[#111113] dark:text-white">
                      Your bag is empty
                    </p>
                    <p className="mt-1 max-w-xs text-sm text-zinc-500 dark:text-zinc-400">
                      Select Standard, Pro, or Ultra editions, or build your own configuration in
                      the Elite Customizer.
                    </p>
                    <a
                      href="#editions"
                      onClick={onClose}
                      className="mt-6 rounded-lg bg-[#111113] px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#111113] dark:hover:bg-zinc-200"
                    >
                      Browse Editions
                    </a>
                  </motion.div>
                ) : step === 'bag' ? (
                  <motion.ul
                    key="step-bag"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: APPLE_EASE }}
                    className="divide-y divide-zinc-200 dark:divide-zinc-800"
                  >
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.cartKey}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{ duration: 0.22, ease: APPLE_EASE }}
                          className="py-4 first:pt-0"
                        >
                          <div className="flex gap-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="h-20 w-20 shrink-0 rounded-lg border border-zinc-200 bg-zinc-50 object-cover dark:border-zinc-700 dark:bg-zinc-100"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h3 className="text-sm font-semibold text-[#111113] dark:text-white">
                                    {item.name}
                                  </h3>
                                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    {item.finish}
                                  </p>
                                </div>
                                <p className="font-mono text-sm font-semibold text-[#111113] tabular-nums shrink-0 dark:text-white">
                                  {formatUSD(item.unitPrice * item.quantity)}
                                </p>
                              </div>

                              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                {item.specsSummary.slice(0, 4).join(' · ')}
                              </p>

                              <div className="mt-3 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-[#1C1C22]">
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQuantity(item.cartKey, -1)}
                                    aria-label={`Decrease quantity of ${item.name}`}
                                    className="p-1.5 text-zinc-600 hover:text-[#111113] cursor-pointer dark:text-zinc-300 dark:hover:text-white"
                                  >
                                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                  <span
                                    aria-label={`Quantity of ${item.name}`}
                                    className="px-2.5 font-mono text-xs font-semibold text-[#111113] tabular-nums dark:text-white"
                                  >
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQuantity(item.cartKey, 1)}
                                    aria-label={`Increase quantity of ${item.name}`}
                                    className="p-1.5 text-zinc-600 hover:text-[#111113] cursor-pointer dark:text-zinc-300 dark:hover:text-white"
                                  >
                                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onRemoveItem(item.cartKey)}
                                  aria-label={`Remove ${item.name} from bag`}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-red-700 cursor-pointer dark:text-zinc-400 dark:hover:text-red-400"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </motion.ul>
                ) : (
                  <motion.form
                    key="step-checkout"
                    id="demo-checkout-form"
                    onSubmit={handleCheckoutSubmit}
                    noValidate
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.24, ease: APPLE_EASE }}
                    className="space-y-4"
                  >
                    <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
                      School project demo checkout. Enter sample delivery details below—no real
                      payment is processed.
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs font-semibold text-[#111113] dark:text-zinc-200"
                      >
                        Full Name
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                        placeholder="Xiaojing Jiang"
                        className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm text-[#111113] focus:border-[#111113] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1C22] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700 dark:text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="block text-xs font-semibold text-[#111113] dark:text-zinc-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="name@university.edu"
                        className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm text-[#111113] focus:border-[#111113] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1C22] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-address"
                        className="block text-xs font-semibold text-[#111113] dark:text-zinc-200"
                      >
                        Street Address
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
                        placeholder="120 University Avenue"
                        className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm text-[#111113] focus:border-[#111113] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1C22] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs text-red-700 dark:text-red-400">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="checkout-city"
                          className="block text-xs font-semibold text-[#111113] dark:text-zinc-200"
                        >
                          City
                        </label>
                        <input
                          id="checkout-city"
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                          placeholder="La Laguna"
                          className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm text-[#111113] focus:border-[#111113] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1C22] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                        />
                        {errors.city && (
                          <p className="mt-1 text-xs text-red-700 dark:text-red-400">
                            {errors.city}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-postal"
                          className="block text-xs font-semibold text-[#111113] dark:text-zinc-200"
                        >
                          Postal Code
                        </label>
                        <input
                          id="checkout-postal"
                          type="text"
                          value={form.postalCode}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, postalCode: e.target.value }))
                          }
                          placeholder="38200"
                          className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm text-[#111113] focus:border-[#111113] focus:outline-none dark:border-zinc-700 dark:bg-[#1C1C22] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-white"
                        />
                        {errors.postalCode && (
                          <p className="mt-1 text-xs text-red-700 dark:text-red-400">
                            {errors.postalCode}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Drawer Footer */}
            {(items.length > 0 || step === 'confirmed') && (
              <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-[#18181E]">
                {step === 'bag' && (
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="text-zinc-600 dark:text-zinc-400">Subtotal (Demo)</span>
                      <span
                        data-testid="cart-subtotal"
                        className="font-mono text-lg font-semibold text-[#111113] tabular-nums dark:text-white"
                      >
                        {formatUSD(subtotal)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="w-full rounded-lg bg-[#111113] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 cursor-pointer dark:bg-white dark:text-[#111113] dark:hover:bg-zinc-200"
                    >
                      Proceed to Demo Checkout
                    </button>
                  </div>
                )}

                {step === 'checkout' && (
                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="text-zinc-600 dark:text-zinc-400">Order Total (Demo)</span>
                      <span className="font-mono text-lg font-semibold text-[#111113] tabular-nums dark:text-white">
                        {formatUSD(subtotal)}
                      </span>
                    </div>
                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => setStep('bag')}
                        className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 cursor-pointer dark:border-zinc-700 dark:bg-[#1E1E26] dark:text-zinc-200 dark:hover:bg-[#272730]"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        form="demo-checkout-form"
                        className="flex-1 rounded-lg bg-[#111113] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 cursor-pointer dark:bg-white dark:text-[#111113] dark:hover:bg-zinc-200"
                      >
                        Confirm Demo Order
                      </button>
                    </div>
                  </div>
                )}

                {step === 'confirmed' && (
                  <button
                    type="button"
                    onClick={handleContinueShopping}
                    className="w-full rounded-lg bg-[#111113] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 cursor-pointer dark:bg-white dark:text-[#111113] dark:hover:bg-zinc-200"
                  >
                    Continue Browsing
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
