// redux/userSlice.ts (Note the .ts extension for TypeScript)
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import uuid from "react-native-uuid"
import type { NonObjectRefOf, ObjectRef, ObjectRefDerived } from '$/tool/slice';
import { emojiValidator } from '$/tool/emoji';
export enum TransactionType {
  In = "in",
  Out = "out"
}
export type Transaction = ObjectRef & {
  description: string,
  category: ObjectRef | null,
  type: TransactionType,
  balance: number,
  currency: string
}
export type ExpenseCategory = ObjectRef & {
  name: string,
  emojiIcon: string
}
interface ExpenseState {
  transactionCollection: Record<string | symbol | number, Transaction | undefined>,
  categoryCollection: Record<string | symbol | number, ExpenseCategory | undefined>,
  historyLimit: number | null,
  // locale:string,
  defaultCurrency: string,
  balance: number
}
const initialState: ExpenseState = {
  transactionCollection: {},
  // locale:"us",
  defaultCurrency:"IDR",
  balance: 0,
  historyLimit: 35,
  categoryCollection: (function (obj: { [key: string]: string }) {
    const res: Record<string | symbol | number, ExpenseCategory | undefined> = {}
    for (const [name, emojiIcon] of Object.entries(obj)) {
      const id = uuid.v4()
      res[id] = {
        name, emojiIcon, id
      }
    }
    return res
  })({
    'Food': '🍚',
    'Medicine': '💊',
    'Bill': '🧾',
    'Donation': '💸',
    'Lifestyle': '👜',
    'Traveling': '✈️',
    'Work': '🏢',
    'Important': '❗',
  })
}
const slice = createSlice({
  name: 'expense',
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<NonObjectRefOf<Transaction>>) => {
      const id = uuid.v4()
      if (action.payload.category && typeof state.categoryCollection[action.payload.category.id] === "undefined") return;
      state.transactionCollection[id] = {
        id,
        ...action.payload
      }
      switch (action.payload.type) {
        case TransactionType.In:
          state.balance += action.payload.balance
          break;
        case TransactionType.Out:
          state.balance -= action.payload.balance
          break;
      }
    },
    editTransaction: (state, action: PayloadAction<{ from: ObjectRefDerived, update: NonObjectRefOf<Transaction> }>) => {
      const id = action.payload.from.id
      if (typeof state.transactionCollection[id] === "undefined") return;
      if (action.payload.update.category && typeof state.categoryCollection[action.payload.update.category.id] === "undefined") return;
      state.transactionCollection[id] = { ...action.payload.update, id }
    },
    removeTransaction: (state, action: PayloadAction<ObjectRefDerived>) => {
      const obj = state.transactionCollection[action.payload.id]
      if (typeof obj === "undefined") return;
      switch (obj.type) {
        case TransactionType.In:
          state.balance -= obj.balance
          break;
        case TransactionType.Out:
          state.balance += obj.balance
          break;
      }
      state.transactionCollection[action.payload.id] = undefined
    },
    removeTransactionWithoutChange: (state, action:PayloadAction<ObjectRefDerived>) => {
      const obj = state.transactionCollection[action.payload.id]
      if (typeof obj === "undefined") return;
      switch (obj.type) {
        case TransactionType.In:
          state.balance -= obj.balance
          break;
        case TransactionType.Out:
          state.balance += obj.balance
          break;
      }
    },
    addCategory: (state, action: PayloadAction<NonObjectRefOf<ExpenseCategory>>) => {
      const id = uuid.v4()
      if (!emojiValidator.test(action.payload.emojiIcon)) return;
      state.categoryCollection[id] = {
        id,
        ...action.payload
      }
    },
    editCategory: (state, action: PayloadAction<{ from: ObjectRefDerived, update: NonObjectRefOf<ExpenseCategory> }>) => {
      const id = action.payload.from.id
      if (typeof state.categoryCollection[id] === "undefined") return;
      if (!emojiValidator.test(action.payload.update.emojiIcon)) return;
      state.categoryCollection[id] = { ...action.payload.update, id }
    },
    removeCategory: (state, action: PayloadAction<ObjectRefDerived>) => {
      const obj = state.categoryCollection[action.payload.id]
      if (typeof obj === "undefined") return;
      state.categoryCollection[action.payload.id] = undefined
    },
    reset: (state) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      state = initialState
    },
  },
});


export const reducer = slice.reducer
export const actions = slice.actions