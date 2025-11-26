// src/redux/booksSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialBooks = [
  {
    id: '1',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Sci-Fi',
    description: 'Epic science fiction.',
    rating: 4.8,
  },
  {
    id: '2',
    title: '1984',
    author: 'George Orwell',
    category: 'Fiction',
    description: 'Dystopian novel.',
    rating: 4.6,
  },
  {
    id: '3',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'Non-Fiction',
    description: 'History of humankind.',
    rating: 4.7,
  },
];

const booksSlice = createSlice({
  name: 'books',
  initialState: initialBooks,
  reducers: {
    addBook: (state, action) => {
      // New book list ke starting me add hoga
      state.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
