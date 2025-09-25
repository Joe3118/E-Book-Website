import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';



import { GoogleOAuthProvider } from '@react-oauth/google';

const clientId = "112992027074-bm5b20d0eljes57jahcf9n70qcmf3nve.apps.googleusercontent.com";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={clientId}>
        <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);
