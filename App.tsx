/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import Screens from '$/screen.tsx';
import React from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from "react-redux"
import {store, persistor} from "$/store.ts"

function App() {
  return (
    <Provider store={store}>
      {/* PersistGate delays app rendering until the persisted state is rehydrated */}
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <StatusBar barStyle={'dark-content'} />
          <Screens />
        </SafeAreaProvider></PersistGate>
    </Provider>
  );
}

export default App;
