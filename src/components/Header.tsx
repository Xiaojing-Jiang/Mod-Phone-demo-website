import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#FAFAFA]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#111113] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
        >
          MOD-PHONE 1
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#overview"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
          >
            Overview
          </a>
          <a
            href="#editions"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
          >
            Editions
          </a>
          <a
            href="#configurator"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
          >
            Configurator
          </a>
          <a
            href="#specs"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
          >
            Specs
          </a>
          <a
            href="#purchase"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111113] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309]"
          >
            How to Buy
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#111113] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
          >
            <ShoppingBag className="h-4 w-4 text-[#E39A48]" aria-hidden="true" />
            <span>Bag</span>
            <span className="font-mono text-xs tabular-nums text-zinc-300">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
