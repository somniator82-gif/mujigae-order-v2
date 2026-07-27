import { MenuItem, MenuOptionGroup, CategoryType, BadgeType } from '../types/menu';
import rawMenuData from './menu.json';

// Standard Burger Option Groups
export const burgerOptionGroups: MenuOptionGroup[] = [
  {
    id: 'burger_set',
    name: '세트 선택',
    required: true,
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: 'set_none', name: '단품', price: 0 },
      { id: 'set_fries', name: '감자튀김 세트 (+3,000원)', price: 3000 },
      { id: 'set_fries_drink', name: '감자튀김 · 음료 세트 (+4,500원)', price: 4500 },
    ],
  },
  {
    id: 'drink_choice',
    name: '세트 음료 선택 (세트 선택 시)',
    required: false,
    options: [
      { id: 'drink_coke', name: '코카콜라', price: 0 },
      { id: 'drink_zero', name: '제로콜라', price: 0 },
      { id: 'drink_cider', name: '칠성사이다', price: 0 },
      { id: 'drink_icetea', name: '복숭아 아이스티', price: 0 },
    ],
  },
  {
    id: 'burger_toppings',
    name: '토핑 추가',
    required: false,
    options: [
      { id: 'top_patty', name: '소고기 패티 130g 추가', price: 4000 },
      { id: 'top_cheese', name: '체다 치즈 추가', price: 1500 },
      { id: 'top_bacon', name: '베이컨 추가', price: 2000 },
      { id: 'top_avocado', name: '아보카도 추가', price: 2500 },
    ],
  },
  {
    id: 'burger_exclude',
    name: '재료 제외',
    required: false,
    options: [
      { id: 'ex_onion', name: '양파 제외', price: 0 },
      { id: 'ex_tomato', name: '토마토 제외', price: 0 },
      { id: 'ex_pickle', name: '피클 제외', price: 0 },
    ],
  },
  {
    id: 'burger_sauce',
    name: '소스 조절',
    required: false,
    options: [
      { id: 'sauce_less', name: '소스 적게', price: 0 },
      { id: 'sauce_more', name: '소스 많이', price: 0 },
    ],
  },
];

// Standard Pasta Option Groups
export const pastaOptionGroups: MenuOptionGroup[] = [
  {
    id: 'pasta_spiciness',
    name: '맵기 선택',
    required: true,
    minSelect: 1,
    maxSelect: 1,
    options: [
      { id: 'spicy_normal', name: '기본 맵기', price: 0 },
      { id: 'spicy_less', name: '덜 맵게 (순한맛)', price: 0 },
      { id: 'spicy_more', name: '더 맵게 (매콤하게)', price: 0 },
    ],
  },
  {
    id: 'pasta_additions',
    name: '파스타 추가 선택',
    required: false,
    options: [
      { id: 'pasta_noodle', name: '면 추가 (1.5배)', price: 2000 },
      { id: 'pasta_shrimp', name: '탱글 새우 추가 (4p)', price: 3000 },
      { id: 'pasta_cheese', name: '눈꽃 치즈 추가', price: 1500 },
    ],
  },
];

// Process raw JSON menu items with proper option groups & badges
export const INITIAL_MENU_ITEMS: MenuItem[] = (rawMenuData as any[]).map((raw) => {
  let optionGroups: MenuOptionGroup[] | undefined;
  if (raw.category === 'burger') {
    optionGroups = burgerOptionGroups;
  } else if (raw.category === 'pasta') {
    optionGroups = pastaOptionGroups;
  }

  return {
    ...raw,
    category: raw.category as CategoryType,
    badges: raw.badges as BadgeType[],
    optionGroups,
  };
});
