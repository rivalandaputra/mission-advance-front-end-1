
// ========================================
// 1. IMPORT
// Mengimpor configureStore dan movieReducer.
// ========================================

import { configureStore } from '@reduxjs/toolkit'
import movieReducer from './movieReducer'


// ========================================
// 2. KONFIGURASI REDUX STORE
// Mendaftarkan reducer ke dalam Redux Store.
// ========================================

const store = configureStore({
  reducer: {
    movies: movieReducer,
  },
})


// ========================================
// 3. EXPORT STORE
// Agar Redux Store bisa digunakan oleh Provider.
// ========================================

export default store
