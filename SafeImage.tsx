'use client';

import React, { useState, useRef, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategoryBar from '@/components/CategoryBar';
import MenuCard from '@/components/MenuCard';
import MenuModal from '@/components/MenuModal';
import CartDrawer from '@/components/CartDrawer';
import OrderSuccessModal from '@/components/OrderSuccessModal';
import { CategoryId, MenuItem, CartItem, SelectedOption } from '@/types';
import { MENU_ITEMS, STORE_INFO } from '@/lib/data';
import { Search, MapPin, Phone, Info, ShoppingBag, UtensilsCrossed } from 'lucide-react';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);

  const menuSectionRef = useRef<HTMLDivElement>(null);

  // Filter menu items by category & search query
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Smooth scroll to menu section
  const handleScrollToMenu = () => {
    menuSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Add item to cart (in-memory)
  const handleAddToCart = (
    item: MenuItem,
    quantity: number,
    selectedOptions: SelectedOption[],
    specialInstructions?: string
  ) => {
    const optionsPrice = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
    const unitPrice = item.price + optionsPrice;
    const totalPrice = unitPrice * quantity;

    const cartItemId = `${item.id}-${selectedOptions
      .map((o) => o.optionId)
      .sort()
      .join('-')}`;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          totalPrice: unitPrice * newQty,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            cartItemId,
            menuItem: item,
            quantity,
            selectedOptions,
            totalPrice,
            specialInstructions,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((ci) => {
        if (ci.cartItemId === cartItemId) {
          const unitPrice = ci.totalPrice / ci.quantity;
          return {
            ...ci,
            quantity: newQty,
            totalPrice: unitPrice * newQty,
          };
        }
        return ci;
      })
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.cartItemId !== cartItemId));
  };

  const handleCheckout = () => {
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
    const randomSeq = String(Math.floor(Math.random() * 899) + 100);
    const generatedId = `MJG-${dateStr}-${randomSeq}`;

    setCompletedOrderId(generatedId);
    setCartItems([]);
    setIsCartOpen(false);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1E3A2B] pb-24">
      {/* Mobile Frame Container */}
      <div className="max-w-md mx-auto bg-[#FDFBF7] min-h-screen border-x border-[#E8DCC8]/60 shadow-xl relative">
        {/* Navigation Bar */}
        <Navbar
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />

        {/* Hero Section */}
        <Hero
          onOrderClick={handleScrollToMenu}
          onMenuClick={handleScrollToMenu}
        />

        {/* Category Navigation Bar */}
        <div ref={menuSectionRef}>
          <CategoryBar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Search Bar */}
        <div className="px-4 pt-4 pb-2">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 absolute left-3.5 text-[#8B5E3C]" />
            <input
              type="text"
              placeholder="메뉴명 또는 재료를 검색해보세요 (예: 버거, 파스타)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F9F5EC] border border-[#E8DCC8] text-xs font-semibold text-[#1E3A2B] placeholder-[#8B5E3C]/60 focus:outline-hidden focus:border-[#1E3A2B] transition-all"
            />
          </div>
        </div>

        {/* Menu Items List */}
        <main className="px-4 py-3 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-[#8B5E3C] px-1">
            <span>
              {selectedCategory === 'all'
                ? '전체 메뉴'
                : selectedCategory === 'burger'
                ? '수제 버거'
                : selectedCategory === 'pasta'
                ? '수제 파스타'
                : selectedCategory === 'sando'
                ? '일본식 산도'
                : selectedCategory === 'side'
                ? '사이드 디시'
                : '음료 & 소다'}
            </span>
            <span className="text-[11px] font-semibold text-[#5C3D2E]">
              총 {filteredMenuItems.length}개
            </span>
          </div>

          {filteredMenuItems.length === 0 ? (
            <div className="py-16 text-center text-[#5C3D2E] space-y-2">
              <UtensilsCrossed className="w-8 h-8 mx-auto text-[#8B5E3C]/60" />
              <p className="font-bold text-sm">검색 결과가 없습니다</p>
              <p className="text-xs text-[#8B5E3C]">다른 메뉴 이름이나 카테고리를 선택해보세요.</p>
            </div>
          ) : (
            filteredMenuItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                onSelect={(selected) => setSelectedMenuItem(selected)}
              />
            ))
          )}
        </main>

        {/* Footer Store Info */}
        <footer className="mt-8 px-4 py-6 bg-[#F9F5EC] border-t border-[#E8DCC8] text-xs text-[#5C3D2E] space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#1E3A2B] text-[#FDFBF7] font-black text-sm flex items-center justify-center">
              M
            </div>
            <div>
              <p className="font-extrabold text-[#1E3A2B]">{STORE_INFO.name}</p>
              <p className="text-[10px] text-[#8B5E3C]">{STORE_INFO.subtitle}</p>
            </div>
          </div>

          <div className="space-y-1 text-[11px]">
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#8B5E3C] shrink-0" />
              <span>{STORE_INFO.address}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#8B5E3C] shrink-0" />
              <span>전화: {STORE_INFO.phone}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#8B5E3C] shrink-0" />
              <span>{STORE_INFO.notice}</span>
            </p>
          </div>

          <p className="text-[10px] text-[#8B5E3C]/70 pt-2 border-t border-[#E8DCC8]/60 text-center">
            © 2026 MUJIGAE. All rights reserved.
          </p>
        </footer>

        {/* Fixed Bottom Quick Cart Floating Bar */}
        {totalCartCount > 0 && !isCartOpen && (
          <div className="fixed bottom-4 left-0 right-0 z-30 max-w-md mx-auto px-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#1E3A2B] text-[#FDFBF7] font-bold text-sm shadow-xl hover:bg-[#14281D] active:scale-[0.98] transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FDFBF7] text-[#1E3A2B] text-xs font-black flex items-center justify-center">
                  {totalCartCount}
                </span>
                <span>장바구니 확인하기</span>
              </div>
              <span className="font-extrabold">
                {cartItems.reduce((sum, item) => sum + item.totalPrice, 0).toLocaleString()}원
              </span>
            </button>
          </div>
        )}

        {/* Modals & Drawers */}
        <MenuModal
          item={selectedMenuItem}
          onClose={() => setSelectedMenuItem(null)}
          onAddToCart={handleAddToCart}
        />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={() => setCartItems([])}
          onCheckout={handleCheckout}
        />

        <OrderSuccessModal
          orderId={completedOrderId}
          onClose={() => setCompletedOrderId(null)}
        />
      </div>
    </div>
  );
}
