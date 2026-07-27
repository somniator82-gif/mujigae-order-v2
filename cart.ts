'use client';

import React from 'react';
import { CheckCircle2, Clock, MapPin, Store, Sparkles } from 'lucide-react';
import { STORE_INFO } from '@/lib/data';

interface OrderSuccessModalProps {
  orderId: string | null;
  onClose: () => void;
}

export default function OrderSuccessModal({ orderId, onClose }: OrderSuccessModalProps) {
  if (!orderId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1B13]/70 backdrop-blur-xs p-4 animate-fade-in">
      <div className="bg-[#FDFBF7] w-full max-w-sm rounded-3xl p-6 text-center space-y-5 shadow-2xl border border-[#E8DCC8]">
        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-[#1E3A2B]/10 text-[#1E3A2B] mx-auto flex items-center justify-center animate-bounce-short">
          <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
        </div>

        {/* Title */}
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#8B5E3C]/10 text-[#8B5E3C]">
            <Sparkles className="w-3 h-3" />
            주문이 접수되었습니다!
          </span>
          <h2 className="text-xl font-black text-[#1E3A2B]">MUJIGAE 온천천점</h2>
          <p className="text-xs font-semibold text-[#5C3D2E]">
            주문번호: <span className="text-[#1E3A2B] font-extrabold">{orderId}</span>
          </p>
        </div>

        {/* Details Card */}
        <div className="bg-[#F9F5EC] border border-[#E8DCC8] rounded-2xl p-4 text-left space-y-2.5 text-xs text-[#5C3D2E]">
          <div className="flex items-start gap-2">
            <Clock className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#1E3A2B]">예상 조리 및 준비 시간</p>
              <p className="text-[11px]">약 10 ~ 15분 후 수령 가능</p>
            </div>
          </div>

          <div className="flex items-start gap-2 pt-2 border-t border-[#E8DCC8]/60">
            <MapPin className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#1E3A2B]">매장 위치</p>
              <p className="text-[11px]">{STORE_INFO.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 pt-2 border-t border-[#E8DCC8]/60">
            <Store className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#1E3A2B]">안내 사항</p>
              <p className="text-[11px]">{STORE_INFO.notice}</p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full py-3.5 px-4 rounded-2xl bg-[#1E3A2B] text-[#FDFBF7] font-bold text-sm shadow-md hover:bg-[#14281D] active:scale-[0.98] transition-all"
        >
          확인 및 메인화면으로
        </button>
      </div>
    </div>
  );
}
