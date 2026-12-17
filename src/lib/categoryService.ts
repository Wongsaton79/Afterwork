import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, PATH_EXPENSES, ensureAuth } from './firebase';
import { PRESET_EXPENSE_CATEGORIES } from './expenseAnalysisService';

export const EXPENSE_CATEGORIES_DOC_ID = '__expense_categories_config__';
const LOCAL_STORAGE_KEY = 'afterwork_custom_expense_categories_v1';

export const DEFAULT_EXPENSE_CATEGORY_LIST: string[] = [...PRESET_EXPENSE_CATEGORIES];

const readLocalCategories = (): string[] => {
  if (typeof window === 'undefined') return DEFAULT_EXPENSE_CATEGORY_LIST;
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_EXPENSE_CATEGORY_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(i => typeof i === 'string')) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_EXPENSE_CATEGORY_LIST;
};

const writeLocalCategories = (categories: string[]) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(categories));
  } catch {
    // ignore storage errors
  }
};

/**
 * Subscribe to live custom expense categories stored in Firestore (with instant localStorage cache).
 */
export const subscribeExpenseCategories = (
  onCategories: (categories: string[]) => void
) => {
  // Emit cached / default list immediately so dropdowns are never empty
  onCategories(readLocalCategories());

  const configRef = doc(db, ...PATH_EXPENSES, EXPENSE_CATEGORIES_DOC_ID);
  return onSnapshot(
    configRef,
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          const valid = data.categories
            .filter((c: unknown): c is string => typeof c === 'string' && c.trim().length > 0);
          if (valid.length > 0) {
            writeLocalCategories(valid);
            onCategories(valid);
            return;
          }
        }
      }
      onCategories(readLocalCategories());
    },
    (err) => {
      console.warn('Expense categories subscription fallback to local:', err);
    }
  );
};

/**
 * Save custom expense categories list to both localStorage and Firestore.
 */
export const saveExpenseCategories = async (categories: string[]): Promise<void> => {
  const cleaned = Array.from(
    new Set(categories.map(c => c.trim()).filter(c => c.length > 0))
  );
  if (cleaned.length === 0) return;

  writeLocalCategories(cleaned);
  await ensureAuth();
  const configRef = doc(db, ...PATH_EXPENSES, EXPENSE_CATEGORIES_DOC_ID);
  await setDoc(
    configRef,
    {
      isConfig: true,
      categories: cleaned,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
};

export const addCustomExpenseCategory = async (
  newName: string,
  currentList: string[]
): Promise<{ ok: boolean; error?: string; categories: string[] }> => {
  const trimmed = newName.trim();
  if (!trimmed) {
    return { ok: false, error: 'กรุณาระบุชื่อหมวดหมู่', categories: currentList };
  }
  const exists = currentList.some(c => c.trim().toLowerCase() === trimmed.toLowerCase());
  if (exists) {
    return { ok: false, error: `มีหมวดหมู่ "${trimmed}" อยู่แล้ว`, categories: currentList };
  }
  const updated = [...currentList, trimmed];
  await saveExpenseCategories(updated);
  return { ok: true, categories: updated };
};

export const removeCustomExpenseCategory = async (
  targetName: string,
  currentList: string[]
): Promise<{ ok: boolean; error?: string; categories: string[] }> => {
  if (currentList.length <= 1) {
    return {
      ok: false,
      error: 'ต้องเหลือหมวดหมู่รายจ่ายอย่างน้อย 1 หมวดหมู่',
      categories: currentList,
    };
  }
  const updated = currentList.filter(c => c !== targetName);
  await saveExpenseCategories(updated);
  return { ok: true, categories: updated };
};

export const resetExpenseCategoriesToDefault = async (): Promise<string[]> => {
  await saveExpenseCategories(DEFAULT_EXPENSE_CATEGORY_LIST);
  return DEFAULT_EXPENSE_CATEGORY_LIST;
};
