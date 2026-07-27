'use client';

import React from 'react';
import { CartItem } from '@/types';
import SafeImage from './SafeImage';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0D1B13]/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#FDFBF7] w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l border-[#E8DCC8]">
        {/* Drawer Header */}
        <div className="p-4 bg-[#F9F5EC] border-b border-[#E8DCC8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1E3A2B]" />
            <h2 className="text-base font-bold text-[#1E3A2B]">주문 장바구니</h2>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#1E3A2B]/10 text-[#1E3A2B]">
              {cartItems.length}개
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#E8DCC8] text-[#5C3D2E] transition-colors"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Drawer Cart List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 text-[#5C3D2E]">
              <div className="w-16 h-16 rounded-full bg-[#F3ECE0] flex items-center justify-center mb-3 text-[#8B5E3C]">
                <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
              </div>
              <p className="font-bold text-base text-[#1E3A2B]">장바구니가 비어있습니다</p>
              <p className="text-xs text-[#8B5E3C] mt-1">맛있는 수제버거와 파스타를 담아보세요!</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.cartItemId}
                className="bg-[#F9F5EC] border border-[#E8DCC8] rounded-2xl p-3 flex gap-3 items-start shadow-xs"
              >
                {/* Thumbnail */}
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#F3ECE0] border border-[#E8DCC8]/60">
                  <SafeImage
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h4 className="text-xs font-bold text-[#1E3A2B] truncate">
                      {item.menuItem.name}
                    </h4>
                    <button
                      onClick={() => onRemoveItem(item.cartItemId)}
                      className="text-[#8B5E3C] hover:text-[#5C3D2E] p-0.5"
                      aria-label="삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Selected Options */}
                  {item.selectedOptions.length > 0 && (
                    <p className="text-[10px] text-[#8B5E3C] line-clamp-2 mt-0.5">
                      {item.selectedOptions.map((o) => o.optionName).join(', ')}
                    </p>
                  )}

                  {/* Price & Quantity Controls */}
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#E8DCC8]/50">
                    <span className="text-xs font-extrabold text-[#1E3A2B]">
                      {item.totalPrice.toLocaleString()}원
                    </span>

                    <div className="flex items-center gap-2 bg-[#F3ECE0] rounded-xl px-1.5 py-0.5 border border-[#E8DCC8]">
                      <button
                        onClick={() => onUpdateQuantity(item.cartItemId, item.quantity - 1)}
                        className="text-[#1E3A2B] hover:text-[#8B5E3C] p-0.5"
                      >
                        <Minus className="w-3 h-3 stroke-[2.5]" />
                      </button>
                      <span className="text-xs font-bold text-[#1E3A2B] w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
                        className="text-[#1E3A2B] hover:text-[#8B5E3C] p-0.5"
                      >
                        <Plus className="w-3 h-3 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-[#F9F5EC] border-t border-[#E8DCC8] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5C3D2E]">
                <span>주문 상품 금액</span>
                <span>{totalAmount.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-[#5C3D2E]">
                <span>매장 조리 및 픽업</span>
                <span className="text-[#1E3A2B] font-bold">무료 (온천천점)</span>
              </div>
              <div className="flex justify-between text-sm font-black text-[#1E3A2B] pt-1.5 border-t border-[#E8DCC8]">
                <span>최종 결제 예정 금액</span>
                <span className="text-base text-[#8B5E3C]">{totalAmount.toLocaleString()}원</span>
              </div>
            </div>

            <button
              onClick={onCheckout}
              className="w-full py-3.5 px-4 rounded-2xl bg-[#1E3A2B] text-[#FDFBF7] font-bold text-sm shadow-md hover:bg-[#14281D] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>주문 완료하기</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
