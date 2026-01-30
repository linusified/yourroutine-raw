// src/store/rootReducer.js
import { combineReducers, Reducer } from '@reduxjs/toolkit';
import { reducer as expenseReducer } from './slice/Expense.ts';
import { reducer as timetableReducer } from './slice/Timetable.ts';
import { store } from '$/store.ts';
type slices = { [k: string]: Reducer }
export const persist = {
  expense: expenseReducer,
  timetable: timetableReducer,
} satisfies slices

export const notPersist = {

} satisfies slices

// DO NOT TOUCH THIS
export type RootState = ReturnType<typeof store["getState"]>;
export type AppDispatch = typeof store["dispatch"];