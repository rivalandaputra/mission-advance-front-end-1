
// ========================================
// 1. IMPORT
// Mengimpor React, Redux Provider, dan komponen App.
// ========================================

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import store from './store/redux/store'
import './index.css'
import App from './App.jsx'


// ========================================
// 2. RENDER APLIKASI
// Menampilkan App dengan akses Redux Store.
// ========================================

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
