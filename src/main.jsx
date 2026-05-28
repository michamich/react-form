import React from 'react';
import ReactDOM from 'react-dom/client';
// 1. Import Mantine core styles (CRITICAL STEP)
import '@mantine/core/styles.css';
import { MantineProvider } from '@mantine/core';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. Wrap your App inside MantineProvider */}
    <MantineProvider>
      <App />
    </MantineProvider>
  </React.StrictMode>,
);