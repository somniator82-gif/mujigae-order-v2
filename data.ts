'use client';

import React from 'react';
import { CategoryId, CategoryTab } from '@/types';
import { CATEGORY_TABS } from '@/lib/data';
import { Utensils, Beef, Wheat, Sandwich, CookingPot, CupSoda } from 'lucide-react';

interface CategoryBarProps {
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Utensils,
  Beef,
  Wheat,
  Sandwich,
  CookingPot,
  CupSoda,
};

export default function CategoryBar({ selectedCategory, onSelectCategory }: CategoryBarProps) {
  return (
    <div className="sticky top-[61px] z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8DCC8] py-2.5 px-4 shadow-2xs">
      <div className="max-w-md mx-auto flex gap-2 overflow-x-auto no-scrollbar py-0.5">
        {CATEGORY_TABS.map((tab: CategoryTab) => {
          const Icon = ICON_MAP[tab.iconName] || Utensils;
          const isSelected = selectedCategory === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectCategory(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-2xs focus:outline-hidden ${
                isSelected
                  ? 'bg-[#1E3A2B] text-[#FDFBF7] shadow-sm scale-[1.02]'
                  : 'bg-[#F3ECE0] text-[#5C3D2E] hover:bg-[#E8DCC8]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
