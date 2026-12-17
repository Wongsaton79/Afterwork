import React, { useState } from 'react';
import { AppMode, ViewMode } from '../types';
import {
  Flame,
  Utensils,
  ChefHat,
  LayoutDashboard,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Database,
  ArrowRight,
  QrCode,
  Smartphone,
  Store,
  Shield,
} from 'lucide-react';
import { TableQrModal } from './TableQrModal';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeViewProps {
  appMode: AppMode;
  onSelectView: (view: ViewMode) => void;
  onSelectAppMode: (mode: AppMode) => void;
  menuCount: number;
  kitchenActiveCount: number;
  duplicateCount: number;
  onOpenDeduplicate: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  appMode,
  onSelectView,
  onSelectAppMode,
  menuCount,
  kitchenActiveCount,
  duplicateCount,
  onOpenDeduplicate,
}) => {
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50/30 to-amber-50/40 relative overflow-hidden flex flex-col justify-between p-4 sm:p-6 lg:p-10">
      {/* Ambient background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-orange-400/15 blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-amber-300/20 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-rose-400/10 blur-3xl pointer-events-none"></div>

      {/* Top Header Bar */}
      <header className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/30">
            <Flame className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-black text-2xl tracking-tight text-slate-900 leading-none">
              AFTER<span className="text-orange-500">WORK</span>
            </h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide mt-1">
              RESTAURANT POS & MANAGEMENT V.6.0
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <PWAInstallButton
            appMode={appMode}
            onSelectAppMode={onSelectAppMode}
          />

          <button
            onClick={() => setIsQrModalOpen(true)}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 shadow-2xs transition active:scale-95 cursor-pointer"
            title="สร้างและพิมพ์ QR Code สั่งอาหารตามชื่อลูกค้า"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">QR สั่งอาหาร</span>
          </button>

          <button
            onClick={() => onSelectView('admin')}
            className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white shadow-md transition active:scale-95 cursor-pointer"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-orange-400" />
            <span>Admin</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl w-full mx-auto my-auto py-8 z-10">
        {/* Duplicate warning notification if any */}
        {duplicateCount > 0 && (
          <div className="mb-6 bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-amber-900 backdrop-blur-xs">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <span className="font-bold text-sm">ตรวจพบเมนูชื่อซ้ำจากระบบเดิม ({duplicateCount} รายการ):</span>
                <p className="text-xs text-amber-700">ระบบได้กรองแสดงผลแบบอัตโนมัติแล้ว และคุณสามารถกดล้างเอกสารซ้ำซ้อนใน Firebase ได้ทันที</p>
              </div>
            </div>
            <button
              onClick={onOpenDeduplicate}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-xs transition active:scale-95 shrink-0 cursor-pointer"
            >
              ทำความสะอาดเมนูซ้ำ
            </button>
          </div>
        )}

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider mb-3 border border-orange-200">
            <Sparkles className="w-3.5 h-3.5 text-orange-600" />
            ติดตั้งเป็นแอปมือถือได้ • แยกฝั่งหน้าร้านและหลังร้านชัดเจน
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            เลือกฝั่งการทำงาน{' '}
            <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
              AFTERWORK POS
            </span>
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto mt-2.5 text-sm sm:text-base font-normal">
            รองรับการติดตั้งลงหน้าจอมือถือแยกเป็น 2 แอป: ฝั่งหน้าร้าน (POS/QR) และฝั่งหลังร้าน (ครัว/บัญชี)
          </p>
        </div>

        {/* Two Split Columns: Front-of-House vs Back-of-House */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* PANEL 1: FRONT-OF-HOUSE (ฝั่งหน้าร้าน) */}
          <section className="bg-white/80 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-orange-200/80 shadow-lg space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-orange-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shadow-sm">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-slate-900 leading-tight">ฝั่งหน้าร้าน (Front-of-House)</h3>
                  <p className="text-xs text-slate-500">สำหรับพนักงานรับออเดอร์และเครื่องหน้าร้าน</p>
                </div>
              </div>
              <button
                onClick={() => onSelectAppMode('front')}
                className="px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>เปิดแอปหน้าร้าน</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. POS / Customer Order */}
              <div
                onClick={() => onSelectView('pos')}
                className="group cursor-pointer bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-orange-400 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider">หน้าร้าน & โต๊ะ</span>
                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{menuCount} เมนู</span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">ระบบ POS หน้าร้าน</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    สั่งอาหาร ระบุโต๊ะ คิดเงินสดหรือพร้อมเพย์ สะดวกรวดเร็ว
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-orange-600 group-hover:translate-x-1 transition-transform">
                  <span>เข้าสู่ระบบ POS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* 2. Customer QR Code Ordering */}
              <div
                onClick={() => setIsQrModalOpen(true)}
                className="group cursor-pointer bg-gradient-to-br from-amber-50 to-orange-50/60 rounded-2xl p-5 border border-orange-200/80 shadow-xs hover:shadow-xl hover:border-orange-400 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm shadow-orange-500/20">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider">สำหรับลูกค้า</span>
                    <span className="text-[11px] font-bold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">QR สั่งอาหาร</span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">สแกนสั่งตามชื่อลูกค้า</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    ลูกค้าสแกนใส่ชื่อ สั่งตรงเข้าครัว มีเสียงขานชื่ออัตโนมัติ
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-orange-600 group-hover:translate-x-1 transition-transform">
                  <span>สร้าง QR สั่งอาหาร</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </section>

          {/* PANEL 2: BACK-OF-HOUSE (ฝั่งหลังร้าน) */}
          <section className="bg-slate-900/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-slate-800 shadow-xl space-y-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-white leading-tight">ฝั่งหลังร้าน (Back-of-House)</h3>
                  <p className="text-xs text-slate-400">สำหรับห้องครัวและเจ้าของร้านจัดการบัญชี</p>
                </div>
              </div>
              <button
                onClick={() => onSelectAppMode('back')}
                className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>เปิดแอปหลังร้าน</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 3. Kitchen Display */}
              <div
                onClick={() => onSelectView('kitchen')}
                className="group cursor-pointer bg-slate-800/90 rounded-2xl p-5 border border-slate-700/80 shadow-xs hover:shadow-xl hover:border-orange-500/60 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-slate-900 text-orange-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform border border-slate-700">
                    <ChefHat className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-orange-400 uppercase tracking-wider">ห้องครัว (KDS)</span>
                    {kitchenActiveCount > 0 ? (
                      <span className="text-[11px] font-bold bg-orange-500 text-white px-2 py-0.5 rounded-full animate-pulse">
                        รอปรุง {kitchenActiveCount}
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                        ครัวว่าง
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">หน้าจอระบบหลังครัว</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    บัตรคิวรอปรุงจริง เสียงขานชื่อ คำนวณเงินทอน และตัดเสิร์ฟสด
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-orange-400 group-hover:translate-x-1 transition-transform">
                  <span>เปิดหน้าจอครัว</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* 4. Executive Admin */}
              <div
                onClick={() => onSelectView('admin')}
                className="group cursor-pointer bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-indigo-400 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden text-slate-900"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <LayoutDashboard className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">ผู้บริหาร & บัญชี</span>
                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">รายรับ-รายจ่าย</span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">จัดการร้าน & บัญชี</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    บันทึกรายรับ (เงินตั้งต้น/ลงทุน) รายจ่าย วิเคราะห์สต็อก และกำไรสุทธิ
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">
                  <span>เปิดแดชบอร์ดหลังบ้าน</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Feature highlight badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200/60">
          <div className="flex items-center gap-3 bg-white/60 p-3.5 rounded-2xl border border-slate-200/60 shadow-xs">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800">ติดตั้งแอปแยก 2 ฝั่งบนมือถือ</div>
              <div className="text-[11px] text-slate-500">PWA เต็มจอ หน้าร้าน / หลังร้าน</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/60 p-3.5 rounded-2xl border border-slate-200/60 shadow-xs">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800">บัญชีรายรับ-รายจ่ายครบวงจร</div>
              <div className="text-[11px] text-slate-500">รองรับเงินตั้งต้นเดือน & เงินลงทุน</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/60 p-3.5 rounded-2xl border border-slate-200/60 shadow-xs">
            <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <Database className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800">ซิงค์ข้อมูล Firebase เรียลไทม์</div>
              <div className="text-[11px] text-slate-500">คิวครัวแม่นยำไม่นับออเดอร์ยกเลิก</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl w-full mx-auto text-center text-xs text-slate-400 py-4 z-10">
        © 2026 AFTERWORK POS V.6.0 • ออกแบบเพื่อความเสถียรและประสิทธิภาพสูงสุด
      </footer>

      {/* Table QR Code Generator Modal */}
      <TableQrModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        onOpenCustomerView={(table) => {
          setIsQrModalOpen(false);
          window.location.href = `?mode=customer&table=${encodeURIComponent(table)}`;
        }}
      />
    </div>
  );
};
