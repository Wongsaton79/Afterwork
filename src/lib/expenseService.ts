import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  limit, 
  query, 
  serverTimestamp 
} from 'firebase/firestore';
import { db, PATH_EXPENSES, ensureAuth } from './firebase';
import { Expense } from '../types';

export const subscribeExpenses = (
  onExpenses: (expenses: Expense[]) => void
) => {
  const expensesRef = collection(db, ...PATH_EXPENSES);

  return onSnapshot(expensesRef, (snapshot) => {
    const expenses: Expense[] = snapshot.docs
      .filter(docSnap => docSnap.id !== '__expense_categories_config__' && !docSnap.data()?.isConfig)
      .map(docSnap => {
        const data = docSnap.data();
        const timeMs = typeof data.timeMs === 'number' && !isNaN(data.timeMs) && data.timeMs > 0
          ? data.timeMs
          : (data.createdAt?.seconds ? data.createdAt.seconds * 1000 : (data.createdAt?.toDate ? data.createdAt.toDate().getTime() : Date.now()));
        return {
          id: docSnap.id,
          ...data,
          type: data.type === 'income' ? 'income' : 'expense',
          timeMs
        } as Expense;
      });

    expenses.sort((a, b) => b.timeMs - a.timeMs);
    onExpenses(expenses);
  }, (err) => {
    console.error('Expenses subscription error:', err);
  });
};

export const addExpense = async (data: {
  title: string;
  amount: number;
  type?: 'expense' | 'income';
  category?: string;
  status: 'paid' | 'pending';
  notes?: string;
}): Promise<string> => {
  const user = await ensureAuth();
  const expensesRef = collection(db, ...PATH_EXPENSES);
  const nowMs = Date.now();
  const entryType = data.type === 'income' ? 'income' : 'expense';
  const entryStatus = entryType === 'income' ? 'paid' : data.status;

  const docSnap = await addDoc(expensesRef, {
    title: data.title.trim(),
    amount: Number(data.amount) || 0,
    type: entryType,
    category: data.category || (entryType === 'income' ? 'เงินตั้งต้นเดือน' : 'ทั่วไป'),
    status: entryStatus,
    notes: data.notes || '',
    timeMs: nowMs,
    createdAt: serverTimestamp(),
    paidAt: entryStatus === 'paid' ? serverTimestamp() : null,
    createdBy: user?.uid || 'admin'
  });

  return docSnap.id;
};

export const markExpensePaid = async (expenseId: string): Promise<void> => {
  await ensureAuth();
  const docRef = doc(db, ...PATH_EXPENSES, expenseId);
  await updateDoc(docRef, {
    status: 'paid',
    paidAt: serverTimestamp()
  });
};

export const deleteExpense = async (expenseId: string): Promise<void> => {
  await ensureAuth();
  await deleteDoc(doc(db, ...PATH_EXPENSES, expenseId));
};

export const updateExpenseCategory = async (expenseId: string, category: string): Promise<void> => {
  await ensureAuth();
  const docRef = doc(db, ...PATH_EXPENSES, expenseId);
  await updateDoc(docRef, { category });
};
