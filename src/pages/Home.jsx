// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import BookCard from '../components/BookCard';

const categories = ['Fiction', 'Non-Fiction', 'Sci-Fi'];

const Home = () => {
  const books = useSelector((state) => state.books);

  // Top 3 by rating
  const popularBooks = [...books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div style={{ padding: '1rem 2rem' }}>
      <h1>Welcome to the Online Library!</h1>

      <h2>Book Categories</h2>
      <ul>
        {categories.map((cat) => (
          <li key={cat}>
            <Link to={`/books/${cat.toLowerCase()}`}>{cat}</Link>
          </li>
        ))}
      </ul>

      <h2>Popular Books</h2>
      <div style={{ display: 'flex', gap: '1rem' }}>
        {popularBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Home;
