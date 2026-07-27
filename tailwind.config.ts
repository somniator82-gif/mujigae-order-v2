# MUJIGAE Mobile Order System (`mujigae-order`)

> **부산에서 가장 가까운 일본** - 온천천카페거리 수제버거 & 일본식 파스타 모바일 주문 시스템

![MUJIGAE Banner](/images/placeholder.svg)

---

## 📌 프로젝트 소개

**mujigae-order**는 부산 동래구 온천천카페거리에 위치한 일본식 수제버거 & 파스타 전문점 **MUJIGAE (무지개)**의 모바일 현장 주문/포장 웹 애플리케이션입니다.

Next.js 15 App Router와 React 19, TailwindCSS 기반으로 구현되어 모바일 우선(Mobile First) UI와 반응형 디자인을 제공합니다.

---

## 🛠️ 사용 기술 스택 (Tech Stack)

- **Framework**: Next.js 15 (App Router)
- **Library**: React 19
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Deployment Target**: Vercel

---

## 📁 프로젝트 폴더 구조 (Folder Structure)

```text
mujigae-order/
├── app/
│   ├── layout.tsx         # Root Layout (Metadata, Viewport)
│   ├── page.tsx           # Main Page (Hero, Menu, Search, Order State)
│   └── globals.css        # Global Styles & Custom Tailwind Utilities
├── components/
│   ├── Navbar.tsx         # Top Header (Logo, Tagline, Cart Badge)
│   ├── Hero.tsx           # Entrance Section (Header, Tagline, Order/Menu Buttons)
│   ├── CategoryBar.tsx    # Category Filter Tabs
│   ├── MenuCard.tsx       # Individual Item Cards
│   ├── MenuModal.tsx      # Option Selection & Quantity Modal
│   ├── CartDrawer.tsx     # Sliding Cart Drawer
│   ├── OrderSuccessModal.tsx # Order Confirmation Modal
│   └── SafeImage.tsx      # Resilient Image Loader with Fallback
├── lib/
│   └── data.ts            # Menu Items, Categories & Store Info Data
├── types/
│   └── index.ts           # Shared TypeScript Interfaces
├── public/
│   └── images/            # Static Images & Placeholders
├── package.json           # Project Dependencies & Scripts
├── tsconfig.json          # TypeScript Configuration
├── next.config.ts         # Next.js Configuration
├── tailwind.config.ts     # TailwindCSS Configuration
├── postcss.config.js      # PostCSS Configuration
├── .gitignore             # Git Exclude Configuration
└── README.md              # Project Documentation & Deployment Guide
```

---

## 🚀 GitHub 저장소 업로드 방법 (Windows VS Code 터미널)

### 1. GitHub에서 새 저장소 생성
1. [GitHub](https://github.com) 로그인 후 우측 상단의 **`+`** 버튼 -> **`New repository`** 클릭
2. Repository name: `mujigae-order`
3. Public / Private 선택 후 **`Create repository`** 클릭 (Initialize options는 체크하지 마세요).

### 2. VS Code 터미널 실행 명령어 (한 줄씩 순서대로 실행)

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "feat: Next.js 15 기반 mujigae-order 완성 프로젝트 구축"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/사용자이름/mujigae-order.git
```

```bash
git push -u origin main
```

*(위 URL의 `사용자이름` 부분을 본인의 GitHub ID로 변경하여 사용하세요)*

---

## ⚡ Vercel 원클릭 배포 가이드 (Beginner Friendly Guide)

### 1. Vercel 로그인
[https://vercel.com](https://vercel.com) 접속 후 **Log In**을 클릭합니다.

### 2. GitHub 계정 연동
로그인 방식 중 **Continue with GitHub**를 선택하여 계정을 연결합니다.

### 3. 저장소 Import (가져오기)
1. 대시보드 우측 상단 **`Add New...`** -> **`Project`** 클릭
2. **`Import Git Repository`** 목록에서 `mujigae-order` 저장소 옆의 **`Import`** 버튼을 클릭합니다.

### 4. Framework Preset 설정
Vercel이 자동으로 **Next.js**를 감지합니다. (`Framework Preset: Next.js` 확인)

### 5. Root Directory 설정
기본값 `./` (루트 디렉토리) 그대로 둡니다.

### 6. Build Command 설정
기본값 `next build` (또는 empty default)를 유지합니다.

### 7. Output Directory 설정
기본값 `.next` (또는 empty default)를 유지합니다.

### 8. 환경변수 (Environment Variables)
본 프로젝트는 데이터베이스나 API 키를 사용하지 않으므로 환경변수를 등록할 필요가 없습니다.

### 9. Deploy 실행
**`Deploy`** 버튼을 누르면 약 30초~1분 이내에 자동으로 빌드 및 배포가 완료됩니다!

### 10. 배포 오류 확인 방법
배포 도중 실패가 발생하면 대시보드의 **`Building`** 탭에서 **`Deployment Logs`**를 확인합니다.

### 11. 자동 재배포 (CI/CD)
GitHub의 `main` 브랜치에 코드를 수정하여 `git push`하면 Vercel이 이를 자동으로 감지하여 몇 초 내로 재배포합니다.

### 12. 사용자 커스텀 도메인 연결
1. Vercel 프로젝트 대시보드 -> **`Settings`** -> **`Domains`** 선택
2. 보유한 도메인(예: `mujigae-order.com`)을 입력 후 **`Add`** 클릭
3. 도메인 구매업체(가비아, 후이즈 등) DNS 설정에 CNAME 레코드 또는 A 레코드를 지정하면 연결 완료됩니다.

---

© 2026 MUJIGAE Order System. Built with Next.js 15 & React 19.
