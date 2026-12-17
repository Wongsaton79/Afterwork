import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  X,
  RotateCcw,
  Tag,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import {
  addCustomExpenseCategory,
  removeCustomExpenseCategory,
  resetExpenseCategoriesToDefault
} from '../lib/categoryService';
import { getCategoryColor } from '../lib/expenseAnalysisService';

interface ExpenseCategoryManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
}

export const ExpenseCategoryManagerModal: React.FC<ExpenseCategoryManagerModalProps> = ({
  isOpen,
  onClose,
  categories
}) => {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const showTempSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!newCategoryName.trim()) {
      setErrorMsg('กรุณากรอกชื่อหมวดหมู่ที่ต้องการเพิ่ม');
      return;
    }

    setIsSaving(true);
    try {
      const res = await addCustomExpenseCategory(newCategoryName, categories);
      if (!res.ok) {
        setErrorMsg(res.error || 'ไม่สามารถเพิ่มหมวดหมู่ได้');
      } else {
        setNewCategoryName('');
        showTempSuccess(`เพิ่มหมวดหมู่ "${newCategoryName.trim()}" เรียบร้อยแล้ว`);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('เกิดข้อผิดพลาดในการบันทึกหมวดหมู่ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemove = async (catName: string) => {
    setErrorMsg(null);
    setIsSaving(true);
    try {
      const res = await removeCustomExpenseCategory(catName, categories);
      if (!res.ok) {
        setErrorMsg(res.error || 'ไม่สามารถลบหมวดหมู่ได้');
      } else {
        showTempSuccess(`ลบหมวดหมู่ "${catName}" เรียบร้อยแล้ว`);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('เกิดข้อผิดพลาดในการลบหมวดหมู่');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    setErrorMsg(null);
    setIsSaving(true);
    try {
      await resetExpenseCategoriesToDefault();
      setConfirmReset(false);
      showTempSuccess('คืนค่าหมวดหมู่รายจ่ายเริ่มต้นทั้งหมดเรียบร้อยแล้ว');
    } catch (err) {
      console.error(err);
      setErrorMsg('ไม่สามารถคืนค่าหมวดหมู่เริ่มต้นได้');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">จัดการหมวดหมู่รายจ่าย</h3>
              <p className="text-xs text-slate-500">เพิ่มหรือลบหมวดหมู่ให้ตรงกับรายการค่าใช้จ่ายจริงของร้าน</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition cursor-pointer"
            aria-label="ปิดหน้าต่าง"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 overflow-y-auto">
          {/* Add New Category Form */}
          <form onSubmit={handleAdd} className="space-y-2">
            <label className="block text-xs font-bold text-slate-600">
              เพิ่มหมวดหมู่รายจ่ายใหม่
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => {
                  setNewCategoryName(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="เช่น ค่าน้ำแข็ง, ค่าส่งวัตถุดิบ, ค่าทำบัญชี..."
                className="flex-1 px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                disabled={isSaving}
              />
              <button
                type="submit"
                disabled={isSaving || !newCategoryName.trim()}
                className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>เพิ่มหมวด</span>
              </button>
            </div>
          </form>

          {/* Inline feedback messages */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Current Category List */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-600">
                หมวดหมู่ทั้งหมดในระบบ ({categories.length} หมวด)
              </span>
              <span className="text-[11px] text-slate-400">
                ซิงค์อัตโนมัติทุกอุปกรณ์
              </span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-white max-h-72 overflow-y-auto">
              {categories.map((cat) => (
                <div
                  key={cat}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: getCategoryColor(cat) }}
                    />
                    <span className="text-sm font-semibold text-slate-800 truncate">
                      {cat}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemove(cat)}
                    disabled={isSaving || categories.length <= 1}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
                    title={
                      categories.length <= 1
                        ? 'ต้องเหลืออย่างน้อย 1 หมวดหมู่'
                        : `ลบหมวดหมู่ ${cat}`
                    }
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              หมายเหตุ: การลบหมวดหมู่จะไม่ลบประวัติรายจ่ายที่เคยบันทึกไว้ก่อนหน้านี้
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              disabled={isSaving}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-slate-200/70 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>คืนค่าหมวดหมู่เริ่มต้น</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-700">ยืนยันคืนค่าเริ่มต้น?</span>
              <button
                type="button"
                onClick={handleReset}
                disabled={isSaving}
                className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition cursor-pointer"
              >
                ยืนยัน
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                ยกเลิก
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition cursor-pointer"
          >
            เสร็จสิ้น
          </button>
        </div>
      </div>
    </div>
  );
};
