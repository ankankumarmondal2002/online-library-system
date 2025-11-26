// src/pages/BookDetails.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = useSelector((state) => state.books.find((b) => b.id === id));

  if (!book) {
    return (
      <div style={{ padding: '1rem 2rem' }}>
        <p>Book not found.</p>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem 2rem' }}>
      <h1>{book.title}</h1>
      <h3>by {book.author}</h3>
      <p>{book.description}</p>
      <p>Category: {book.category}</p>
      <p>Rating: {book.rating}</p>
      <button onClick={() => navigate(-1)}>Back to Browse</button>
    </div>
  );
};

export default BookDetails;
