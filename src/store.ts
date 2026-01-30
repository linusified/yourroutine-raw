// src/store/index.js
import { combineSlices, configureStore } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer, persistStore } from 'redux-persist';
import { persist, notPersist } from '$/store/slice';

const sliceReducersOnly = {...persist, ...notPersist}
const rootReducer = combineSlices(sliceReducersOnly);
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: Object.keys(persist),
  blacklist: Object.keys(notPersist)
};
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
