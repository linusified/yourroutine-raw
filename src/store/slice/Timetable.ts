// redux/userSlice.ts (Note the .ts extension for TypeScript)
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import uuid from "react-native-uuid"
import type { NonObjectRefOf, ObjectRef, ObjectRefDerived } from '$/tool/slice';
import type { RootState } from '$/store/slice';
import { emojiValidator } from '$/tool/emoji';
export type Subject = ObjectRef & {
    name: string,
    unit: ObjectRef,
    emojiIcon: string,
}
export type AcademicUnit = ObjectRef & {
    name: string,
    emojiIcon: string,
    subjects: ObjectRef[]
}
export type TimetableEntry = ObjectRef & {
    subject: ObjectRef,
    date: string, // YYYY-MM-DD
    startTime: string, // HH:MM
    endTime: string, // HH:MM
}
export type WeeklyEntry = ObjectRef & {
    dayOfWeek: number, // 0=Sunday, 1=Monday, ..., 6=Saturday
    subject: ObjectRef,
    startTime: string, // HH:MM
    endTime: string, // HH:MM
}
interface TimetableState {
    unitCollection: Record<string | symbol | number, AcademicUnit | undefined>,
    subjectCollection: Record<string | symbol | number, Subject | undefined>,
    entryCollection: Record<string | symbol | number, TimetableEntry | undefined>,
    weeklySchedule: Record<string | symbol | number, WeeklyEntry | undefined>,
}
const initialState: TimetableState = {
    unitCollection: {},
    subjectCollection: {},
    entryCollection: {},
    weeklySchedule: {}
};
const slice = createSlice({
    name: 'timetable',
    initialState,
    reducers: {
        addSubject: (state, action: PayloadAction<NonObjectRefOf<Subject>>) => {
            const id = uuid.v4()
            if (!emojiValidator.test(action.payload.emojiIcon)) return;
            if (!state.subjectCollection) state.subjectCollection = {}
            state.subjectCollection[id] = {
                id,
                ...action.payload
            }
        },
        editSubject: (state, action: PayloadAction<{ from: ObjectRefDerived, update: NonObjectRefOf<Subject> }>) => {
            const id = action.payload.from.id
            if (!state.subjectCollection || typeof state.subjectCollection[id] === "undefined") return;
            if (!emojiValidator.test(action.payload.update.emojiIcon)) return;
            state.subjectCollection[id] = { ...action.payload.update, id }
        },
        removeSubject: (state, action: PayloadAction<ObjectRefDerived>) => {
            if (!state.subjectCollection || typeof state.subjectCollection[action.payload.id] === "undefined") return;
            state.subjectCollection[action.payload.id] = undefined
        },
        moveSubjectUnit: (state, action: PayloadAction<{ from: ObjectRefDerived, toUnit: ObjectRefDerived }>) => {
            if (!state.subjectCollection || !state.unitCollection) return;
            const subject = state.subjectCollection[action.payload.from.id]
            const unit = state.unitCollection[action.payload.toUnit.id]
            if (
                typeof subject === "undefined"
                || typeof unit === "undefined"
            ) return;
            subject.unit = action.payload.toUnit
        },
        addUnit: (state, action: PayloadAction<NonObjectRefOf<AcademicUnit>>) => {
            const id = uuid.v4()
            if (!state.unitCollection) state.unitCollection = {}
            state.unitCollection[id] = {
                id,
                ...action.payload
            }
        },
        editUnit: (state, action: PayloadAction<{ from: ObjectRefDerived, update: NonObjectRefOf<AcademicUnit> }>) => {
            const id = action.payload.from.id
            if (!state.unitCollection || typeof state.unitCollection[id] === "undefined") return;
            state.unitCollection[id] = { ...action.payload.update, id }
        },
        removeUnit: (state, action: PayloadAction<ObjectRefDerived>) => {
            if (!state.unitCollection || typeof state.unitCollection[action.payload.id] === "undefined") return;
            state.unitCollection[action.payload.id] = undefined
        },
        addEntry: (state, action: PayloadAction<NonObjectRefOf<TimetableEntry>>) => {
            const id = uuid.v4()
            if (!state.subjectCollection || typeof state.subjectCollection[action.payload.subject.id] === "undefined") return;
            if (!state.entryCollection) state.entryCollection = {}
            state.entryCollection[id] = {
                id,
                ...action.payload
            }
        },
        editEntry: (state, action: PayloadAction<{ from: ObjectRefDerived, update: NonObjectRefOf<TimetableEntry> }>) => {
            const id = action.payload.from.id
            if (!state.entryCollection || typeof state.entryCollection[id] === "undefined") return;
            if (!state.subjectCollection || typeof state.subjectCollection[action.payload.update.subject.id] === "undefined") return;
            state.entryCollection[id] = { ...action.payload.update, id }
        },
        removeEntry: (state, action: PayloadAction<ObjectRefDerived>) => {
            if (!state.entryCollection || typeof state.entryCollection[action.payload.id] === "undefined") return;
            state.entryCollection[action.payload.id] = undefined
        },
        addWeeklyEntry: (state, action: PayloadAction<NonObjectRefOf<WeeklyEntry>>) => {
            const id = uuid.v4()
            if (!state.subjectCollection || typeof state.subjectCollection[action.payload.subject.id] === "undefined") return;
            if (!state.weeklySchedule) state.weeklySchedule = {}
            state.weeklySchedule[id] = {
                id,
                ...action.payload
            }
        },
        editWeeklyEntry: (state, action: PayloadAction<{ from: ObjectRefDerived, update: NonObjectRefOf<WeeklyEntry> }>) => {
            const id = action.payload.from.id
            if (!state.weeklySchedule || typeof state.weeklySchedule[id] === "undefined") return;
            if (!state.subjectCollection || typeof state.subjectCollection[action.payload.update.subject.id] === "undefined") return;
            state.weeklySchedule[id] = { ...action.payload.update, id }
        },
        removeWeeklyEntry: (state, action: PayloadAction<ObjectRefDerived>) => {
            if (!state.weeklySchedule || typeof state.weeklySchedule[action.payload.id] === "undefined") return;
            state.weeklySchedule[action.payload.id] = undefined
        },
        reset: (state) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            state = initialState
        },
    },
});

export const helper = {
    getSubjectById(state: RootState, action: PayloadAction<ObjectRef>): Subject | null {
        const obj = state?.timetable?.subjectCollection?.[action.payload.id]
        if (typeof obj === "undefined") {
            return null
        }
        return obj
    },
    findSubjectFromName(state: RootState, action: PayloadAction<string>): Subject | null {
        const obj = Object.values(state?.timetable?.subjectCollection ?? {}).find((v) => v?.name.toLowerCase() === action.payload.toLowerCase())
        if (typeof obj === "undefined") {
            return null
        }
        return obj
    },
    getUnitById(state: RootState, action: PayloadAction<ObjectRef>): AcademicUnit | null {
        const obj = state?.timetable?.unitCollection?.[action.payload.id]
        if (typeof obj === "undefined") {
            return null
        }
        return obj
    },
    findUnitFromName(state: RootState, action: PayloadAction<string>): AcademicUnit | null {
        const obj = Object.values(state?.timetable?.unitCollection ?? {}).find((v) => v?.name.toLowerCase() === action.payload.toLowerCase())
        if (typeof obj === "undefined") {
            return null
        }
        return obj
    },
    getEntryById(state: RootState, action: PayloadAction<ObjectRef>): TimetableEntry | null {
        const obj = state?.timetable?.entryCollection?.[action.payload.id]
        if (typeof obj === "undefined") {
            return null
        }
        return obj
    },
    getEntriesByDate(state: RootState, action: PayloadAction<string>): TimetableEntry[] {
        return Object.values(state?.timetable?.entryCollection ?? {}).filter(e => e && e.date === action.payload) as TimetableEntry[]
    },
    getWeeklyEntriesByDay(state: RootState, action: PayloadAction<number>): WeeklyEntry[] {
        return Object.values(state?.timetable?.weeklySchedule ?? {}).filter(e => e && e.dayOfWeek === action.payload) as WeeklyEntry[]
    },
    getTotalDurationBySubject(state: RootState, action: PayloadAction<ObjectRef>): number {
        const entries = Object.values(state?.timetable?.entryCollection ?? {}).filter(e => e && e.subject.id === action.payload.id) as TimetableEntry[]
        return entries.reduce((sum, e) => {
            const start = new Date(`1970-01-01T${e.startTime}:00`)
            const end = new Date(`1970-01-01T${e.endTime}:00`)
            return sum + (end.getTime() - start.getTime()) / (1000 * 60)
        }, 0)
    }
}

export const reducer = slice.reducer
export const actions = slice.actions