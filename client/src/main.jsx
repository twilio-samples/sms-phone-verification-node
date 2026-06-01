import React from 'react';
import ReactDOM from 'react-dom/client';
import { Theme } from '@twilio-paste/core/theme';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Theme.Provider theme="default">
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </Theme.Provider>
  </React.StrictMode>
);
