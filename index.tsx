import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { KindeProvider } from '@kinde-oss/kinde-auth-react';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <KindeProvider
      clientId="5f29e3191c244f62b1eba9c08a4e8969"
      domain="https://animik.kinde.com"
      logoutUri="http://localhost:3000"
      redirectUri="http://localhost:3000"
    >
      <App />
    </KindeProvider>
  </React.StrictMode>
);