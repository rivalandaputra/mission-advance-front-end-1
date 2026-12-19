
 // ========================================
 // 1. IMPORT
 // Mengimpor createSlice dari Redux Toolkit.
 // ========================================

import { createSlice } from '@reduxjs/toolkit'


// ========================================
// 2. INITIAL STATE
// Menyimpan data Daftar Saya.
// ========================================

const initialState = []


// ========================================
// 3. MOVIE SLICE
// Mengatur perubahan data film di Redux.
// ========================================

const movieSlice = createSlice({
  name: 'movies',

  initialState,

  reducers: {

    // Menyimpan data film dari API.
    setMovies: (state, action) => {
      return action.payload
    },

    // Menambahkan film baru.
    addMovieToStore: (state, action) => {
      state.push(action.payload)
    },

    // Memperbarui data film.
    updateMovieInStore: (state, action) => {
      const updatedMovie = action.payload

      const index = state.findIndex(
        (movie) => movie.id === updatedMovie.id
      )

      if (index !== -1) {
        state[index] = updatedMovie
      }
    },

    // Menghapus film dari daftar.
    deleteMovieFromStore: (state, action) => {
      return state.filter(
        (movie) => movie.id !== action.payload
      )
    },

  },
})


// ========================================
// 4. EXPORT
// Mengirim action dan reducer agar bisa digunakan.
// ========================================

export const {
  setMovies,
  addMovieToStore,
  updateMovieInStore,
  deleteMovieFromStore,
} = movieSlice.actions

export default movieSlice.reducer
