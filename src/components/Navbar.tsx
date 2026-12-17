import React from 'react';
import { AppMode, ViewMode } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import {
  Flame,
  Utensils,
  ChefHat,
  LayoutDashboard,
  Home,
  QrCode,
  Repeat,
} from 'lucide-react';

interface NavbarProps {
  appMode: AppMode;
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onSelectAppMode: (mode: AppMode) => void;
  onOpenQrModal: () => void;
  activeKitchenCount: number;
  duplicateCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  appMode,
  currentView,
  onSelectView,
  onSelectAppMode,
  onOpenQrModal,
  activeKitchenCount,
  duplicateCount,
}) => {
  if (currentView === 'home') return null;

  const isFrontOnly = appMode === 'front';
  const isBackOnly = appMode === 'back';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo / Brand */}
          <div
            className="flex items-center space-x-2.5 cursor-pointer shrink-0"
            onClick={() => {
              if (isFrontOnly) {
                onSelectView('pos');
              } else if (isBackOnly) {
                onSelectView('kitchen');
              } else {
                onSelectView('home');
              }
            }}
          >
            <div
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center text-white shadow-md ${
                isBackOnly
                  ? 'bg-gradient-to-br from-slate-900 to-indigo-900 shadow-indigo-500/20'
                  : 'bg-gradient-to-br from-orange-500 to-amber-600 shadow-orange-500/25'
              }`}
            >
              <Flame className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-black text-base sm:text-xl tracking-tight text-slate-900">
                AFTER<span className="text-orange-500">WORK</span>
                {isFrontOnly && (
                  <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold">
                    หน้าร้าน
                  </span>
                )}
                {isBackOnly && (
                  <span className="text-[10px] bg-slate-900 text-orange-300 px-2 py-0.5 rounded-full font-bold">
                    หลังร้าน
                  </span>
                )}
                {appMode === 'all' && (
                  <span className="text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-full font-bold hidden xs:inline">
                    V.6
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 font-medium -mt-1 hidden md:block">
                {isFrontOnly
                  ? 'Front-of-House POS App'
                  : isBackOnly
                    ? 'Kitchen KDS & Back-Office App'
                    : 'Restaurant POS & Kitchen System'}
              </p>
            </div>
          </div>

          {/* Navigation Items (Scoped to Front / Back / All) */}
          <nav className="flex items-center space-x-1 sm:space-x-2">
            {appMode === 'all' && (
              <button
                onClick={() => onSelectView('home')}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                title="หน้าแรก"
              >
                <Home className="w-4 h-4" />
                <span className="hidden md:inline">หน้าแรก</span>
              </button>
            )}

            {/* Front-of-House Nav */}
            {!isBackOnly && (
              <>
                <button
                  onClick={() => onSelectView('pos')}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    currentView === 'pos'
                      ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/30'
                      : 'text-slate-600 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  <Utensils className="w-4 h-4" />
                  <span>สั่งอาหาร (POS)</span>
                </button>

                {isFrontOnly && (
                  <button
                    onClick={onOpenQrModal}
                    className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all text-orange-700 bg-orange-50 hover:bg-orange-100 border border-orange-200 cursor-pointer"
                    title="เปิด QR Code สั่งอาหารสำหรับลูกค้า"
                  >
                    <QrCode className="w-4 h-4" />
                    <span className="hidden xs:inline">QR ลูกค้า</span>
                  </button>
                )}
              </>
            )}

            {/* Back-of-House Nav */}
            {!isFrontOnly && (
              <>
                <button
                  onClick={() => onSelectView('kitchen')}
                  className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    currentView === 'kitchen'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <ChefHat className="w-4 h-4" />
                  <span>ครัว (KDS)</span>
                  {activeKitchenCount > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.5 text-xs font-bold bg-orange-500 text-white rounded-full animate-pulse">
                      {activeKitchenCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => onSelectView('admin')}
                  className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    currentView === 'admin'
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="hidden xs:inline">จัดการร้าน</span>
                  {duplicateCount > 0 && (
                    <span
                      className="ml-0.5 px-1.5 py-0.5 text-[10px] font-bold bg-rose-500 text-white rounded-full"
                      title={`ตรวจพบเมนูซ้ำ ${duplicateCount} กลุ่ม`}
                    >
                      !
                    </span>
                  )}
                </button>
              </>
            )}
          </nav>

          {/* Right Controls: PWA Install + Mode Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <PWAInstallButton
              appMode={appMode}
              onSelectAppMode={onSelectAppMode}
              compact
            />

            {(isFrontOnly || isBackOnly) && (
              <button
                onClick={() => onSelectAppMode('all')}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer border border-slate-200/80"
                title="กลับไปหน้าเลือกโหมด (หน้าร้าน / หลังร้าน)"
              >
                <Repeat className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
