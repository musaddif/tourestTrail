import React from 'react';
import 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../RTK/store';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './Navigators/AppNavigator';

// export default function App() {
//   return (
//     <Provider store={store}>
//       <PersistGate loading={null} persistor={persistor}>
//         <NavigationContainer>
//           <AppNavigator />
//         </NavigationContainer>
//       </PersistGate>
//     </Provider>
//   );
// }
import AuthProvider from './Providers/AuthProvider';

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AuthProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </AuthProvider>
      </PersistGate>
    </Provider>
  );
}