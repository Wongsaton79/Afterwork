import React, { useState } from 'react';
import { AppMode } from '../types';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  Download,
  Smartphone,
  Utensils,
  ChefHat,
  X,
  Share,
  PlusSquare,
  Check,
  Copy,
  ExternalLink,
  QrCode,
} from 'lucide-react';

interface PWAInstallButtonProps {
  appMode: AppMode;
  onSelectAppMode?: (mode: AppMode) => void;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  appMode,
  onSelectAppMode,
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedTarget, setCopiedTarget] = useState<'front' | 'back' | null>(null);

  // Hide install button once running inside an installed standalone mobile app
  if (isInstalled) {
    return null;
  }

  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';
  const frontUrl = `${baseUrl}?app=front`;
  const backUrl = `${baseUrl}?app=back`;

  const frontQr = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(frontUrl)}`;
  const backQr = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(backUrl)}`;

  const handleCopy = (target: 'front' | 'back', url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedTarget(target);
    setTimeout(() => setCopiedTarget(null), 2000);
  };

  const handlePrimaryClick = async () => {
    // If already in a specific mode (front/back) and browser native install prompt is ready, trigger it directly!
    if ((appMode === 'front' || appMode === 'back') && isInstallable) {
      const accepted = await install();
      if (!accepted) {
        setIsModalOpen(true);
      }
      return;
    }
    setIsModalOpen(true);
  };

  const buttonLabel =
    appMode === 'front'
      ? 'ติดตั้งแอปหน้าร้าน'
      : appMode === 'back'
        ? 'ติดตั้งแอปหลังร้าน'
        : 'ติดตั้งแอปมือถือ';

  return (
    <>
      <button
        onClick={handlePrimaryClick}
        className={`flex items-center gap-1.5 font-bold rounded-xl transition active:scale-95 cursor-pointer shadow-xs ${
          appMode === 'back'
            ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
            : 'bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-orange-500/20'
        } ${compact ? 'px-2.5 py-2 text-xs' : 'px-3.5 py-2 text-xs'}`}
        title="ติดตั้งแอป AFTERWORK ลงบนหน้าจอมือถือ (แยกฝั่งหน้าร้าน / หลังร้าน)"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className={compact ? 'hidden sm:inline' : ''}>{buttonLabel}</span>
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl border border-slate-200 space-y-5 my-auto">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 leading-tight">
                    ติดตั้งแอปลงมือถือ (แยกฝั่งหน้าร้าน & หลังร้าน)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    ติดตั้งเป็นแอปเต็มหน้าจอได้ทั้ง Android (Chrome) และ iPhone/iPad (Safari)
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Native Install Banner if currently inside Front or Back mode */}
            {(appMode === 'front' || appMode === 'back') && (
              <div
                className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  appMode === 'front'
                    ? 'bg-orange-50 border-orange-200 text-orange-950'
                    : 'bg-slate-900 border-slate-800 text-white'
                }`}
              >
                <div>
                  <div className="text-xs font-black uppercase tracking-wider opacity-80">
                    โหมดที่กำลังเปิดอยู่บนเครื่องนี้
                  </div>
                  <div className="text-base font-black mt-0.5">
                    {appMode === 'front'
                      ? 'AW หน้าร้าน (POS & QR ลูกค้า)'
                      : 'AW หลังร้าน (ครัว KDS & บัญชี)'}
                  </div>
                </div>

                {isInstallable ? (
                  <button
                    onClick={async () => {
                      await install();
                      setIsModalOpen(false);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>กดติดตั้งลงเครื่องนี้ทันที</span>
                  </button>
                ) : (
                  <div
                    className={`text-xs leading-relaxed ${
                      appMode === 'back' ? 'text-slate-300' : 'text-orange-800'
                    }`}
                  >
                    {isIOS ? (
                      <span className="flex items-center gap-1.5 font-semibold">
                        <Share className="w-3.5 h-3.5 shrink-0" />
                        แตะปุ่ม แชร์ (Share) ด้านล่าง ➔ เพิ่มไปยังหน้าจอโฮม
                      </span>
                    ) : (
                      <span className="font-semibold">
                        กดเมนู ⋮ มุมขวาบนของ Chrome ➔ &ldquo;เพิ่มลงหน้าจอหลัก / ติดตั้งแอป&rdquo;
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Two App Cards: Front-of-House vs Back-of-House */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Front-of-House App Card */}
              <div
                className={`rounded-2xl p-4 border-2 flex flex-col justify-between space-y-4 ${
                  appMode === 'front'
                    ? 'border-orange-500 bg-orange-50/40'
                    : 'border-slate-200 bg-slate-50/60'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shadow-sm">
                        <Utensils className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-black text-sm text-slate-900">แอปฝั่งหน้าร้าน</div>
                        <div className="text-[11px] font-bold text-orange-600">ไอคอน: AW หน้าร้าน</div>
                      </div>
                    </div>
                    {appMode === 'front' && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-orange-500 text-white">
                        กำลังเปิด
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    สำหรับมือถือ/แท็บเล็ตพนักงานหน้าร้าน มีเฉพาะหน้า <strong>สั่งอาหาร (POS)</strong> และ <strong>QR สั่งอาหารลูกค้า</strong> ไม่เห็นข้อมูลบัญชีหลังบ้าน
                  </p>

                  {/* QR Code for Front App */}
                  <div className="bg-white rounded-xl p-3 border border-slate-200 flex flex-col items-center">
                    <img
                      src={frontQr}
                      alt="QR ติดตั้งแอปฝั่งหน้าร้าน"
                      className="w-32 h-32 rounded-lg"
                    />
                    <span className="text-[10px] text-slate-400 font-semibold mt-1.5 flex items-center gap-1">
                      <QrCode className="w-3 h-3" />
                      สแกนด้วยมือถือหน้าร้านเพื่อติดตั้ง
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (onSelectAppMode) {
                        onSelectAppMode('front');
                      } else {
                        window.location.href = frontUrl;
                      }
                      if (!isInstallable) return;
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>เปิดโหมดหน้าร้าน</span>
                  </button>
                  <button
                    onClick={() => handleCopy('front', frontUrl)}
                    className="px-3 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-xs flex items-center justify-center gap-1 transition cursor-pointer"
                    title="คัดลอกลิงก์ฝั่งหน้าร้าน"
                  >
                    {copiedTarget === 'front' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Back-of-House App Card */}
              <div
                className={`rounded-2xl p-4 border-2 flex flex-col justify-between space-y-4 ${
                  appMode === 'back'
                    ? 'border-indigo-600 bg-indigo-50/40'
                    : 'border-slate-200 bg-slate-50/60'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 to-indigo-900 text-orange-400 flex items-center justify-center shadow-sm">
                        <ChefHat className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-black text-sm text-slate-900">แอปฝั่งหลังร้าน</div>
                        <div className="text-[11px] font-bold text-indigo-600">ไอคอน: AW หลังร้าน</div>
                      </div>
                    </div>
                    {appMode === 'back' && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                        กำลังเปิด
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    สำหรับเครื่องในครัวและเจ้าของร้าน มีหน้า <strong>ครัว (KDS)</strong> ขานชื่อ-คำนวณเงินทอน และ <strong>จัดการร้าน & บัญชี</strong> (รายรับ-รายจ่าย/เมนู)
                  </p>

                  {/* QR Code for Back App */}
                  <div className="bg-white rounded-xl p-3 border border-slate-200 flex flex-col items-center">
                    <img
                      src={backQr}
                      alt="QR ติดตั้งแอปฝั่งหลังร้าน"
                      className="w-32 h-32 rounded-lg"
                    />
                    <span className="text-[10px] text-slate-400 font-semibold mt-1.5 flex items-center gap-1">
                      <QrCode className="w-3 h-3" />
                      สแกนด้วยมือถือหลังร้านเพื่อติดตั้ง
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (onSelectAppMode) {
                        onSelectAppMode('back');
                      } else {
                        window.location.href = backUrl;
                      }
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-orange-400" />
                    <span>เปิดโหมดหลังร้าน</span>
                  </button>
                  <button
                    onClick={() => handleCopy('back', backUrl)}
                    className="px-3 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-xs flex items-center justify-center gap-1 transition cursor-pointer"
                    title="คัดลอกลิงก์ฝั่งหลังร้าน"
                  >
                    {copiedTarget === 'back' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Step-by-step Mobile Install Guide */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <Share className="w-3.5 h-3.5 text-blue-600" />
                  <span>วิธีติดตั้งบน iPhone / iPad (Safari)</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  1. เปิดโหมดที่ต้องการ (หน้าร้าน หรือ หลังร้าน)<br />
                  2. แตะปุ่ม <strong>แชร์ (Share)</strong> ด้านล่างจอ Safari<br />
                  3. แตะ <strong>เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)</strong>
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <PlusSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>วิธีติดตั้งบน Android (Chrome)</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  1. เปิดโหมดที่ต้องการ (หน้าร้าน หรือ หลังร้าน)<br />
                  2. กดปุ่ม <strong>ติดตั้งแอป</strong> ด้านบน หรือเมนู <strong>⋮</strong> มุมขวาบน<br />
                  3. เลือก <strong>ติดตั้งแอป (Install App)</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
