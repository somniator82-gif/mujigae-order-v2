'use client';

import React from 'react';
import { ShoppingBag, Store } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onGoHome: () => void;
}

export default function Navbar({ cartCount, onOpenCart, onGoHome }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8DCC8] shadow-xs">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo & Subtitle */}
        <button
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left focus:outline-hidden group"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#1E3A2B] flex items-center justify-center text-[#FDFBF7] font-extrabold text-lg shadow-sm group-hover:scale-105 transition-transform">
            M
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-[#1E3A2B]">
                MUJIGAE
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#8B5E3C]/10 text-[#8B5E3C]">
                온천천점
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#5C3D2E]">
              부산에서 가장 가까운 일본
            </p>
          </div>
        </button>

        {/* Cart Button */}
        <button
          onClick={onOpenCart}
          className="relative p-2.5 rounded-2xl bg-[#1E3A2B]/5 hover:bg-[#1E3A2B]/10 text-[#1E3A2B] transition-colors focus:outline-hidden"
          aria-label="장바구니 보기"
        >
          <ShoppingBag className="w-6 h-6 stroke-[2.2]" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-[#1E3A2B] text-[#FDFBF7] text-[11px] font-bold flex items-center justify-center shadow-xs animate-scale-in">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
