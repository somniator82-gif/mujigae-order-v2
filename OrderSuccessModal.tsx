'use client';

import React from 'react';
import { UtensilsCrossed, Sparkles, Clock, MapPin, ChevronRight } from 'lucide-react';
import SafeImage from './SafeImage';

interface HeroProps {
  onOrderClick: () => void;
  onMenuClick: () => void;
}

export default function Hero({ onOrderClick, onMenuClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#FDFBF7] pt-6 pb-8 px-4 border-b border-[#E8DCC8]">
      {/* Decorative Subtle Background Shapes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#1E3A2B]/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#8B5E3C]/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-md mx-auto text-center space-y-5">
        {/* Subtitle Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E3A2B]/10 text-[#1E3A2B] text-xs font-bold tracking-wide shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#8B5E3C]" />
          <span>부산에서 가장 가까운 일본</span>
        </div>

        {/* Top Header */}
        <div className="space-y-1.5">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#1E3A2B]">
            MUJIGAE
          </h1>
          <p className="text-sm font-semibold text-[#5C3D2E]">
            온천천카페거리 수제버거 & 일본식 파스타 전문점
          </p>
        </div>

        {/* Hero Banner Card */}
        <div className="relative h-52 w-full rounded-3xl overflow-hidden shadow-md border border-[#E8DCC8] group">
          <SafeImage
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80"
            alt="MUJIGAE 수제버거"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14281D]/90 via-[#14281D]/30 to-transparent flex flex-col justify-end p-5 text-left">
            <span className="text-[11px] font-extrabold tracking-wider text-[#E8DCC8] uppercase">
              시그니처 대표 메뉴
            </span>
            <h3 className="text-xl font-bold text-[#FDFBF7] drop-shadow-xs">
              도쿄버거 & 추억의 나폴리탄
            </h3>
            <p className="text-xs text-[#FDFBF7]/80 line-clamp-1 mt-0.5">
              100% 수제 소고기 패티와 레트로 킷사텐 레시피의 완벽한 조화
            </p>
          </div>
        </div>

        {/* Action Buttons: 주문하기 & 메뉴보기 */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            onClick={onOrderClick}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#1E3A2B] text-[#FDFBF7] font-bold text-base shadow-md hover:bg-[#14281D] active:scale-[0.98] transition-all"
          >
            <UtensilsCrossed className="w-5 h-5 stroke-[2.2]" />
            <span>주문하기</span>
          </button>

          <button
            onClick={onMenuClick}
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#F3ECE0] text-[#5C3D2E] font-bold text-base border border-[#E8DCC8] hover:bg-[#E8DCC8]/60 active:scale-[0.98] transition-all"
          >
            <span>메뉴보기</span>
            <ChevronRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>

        {/* Info Badges */}
        <div className="pt-2 grid grid-cols-2 gap-2 text-left">
          <div className="p-3 rounded-2xl bg-[#F9F5EC] border border-[#E8DCC8]/80 flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold text-[#1E3A2B]">영업 시간</p>
              <p className="text-[11px] text-[#5C3D2E] leading-tight">11:30 ~ 21:00</p>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F9F5EC] border border-[#E8DCC8]/80 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold text-[#1E3A2B]">매장 위치</p>
              <p className="text-[11px] text-[#5C3D2E] leading-tight">온천천카페거리</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
