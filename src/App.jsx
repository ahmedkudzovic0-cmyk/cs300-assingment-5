import { useState, useEffect } from "react";
import { Routes, Route, Link, NavLink, useParams } from "react-router";

function NotFound() {
  return (
    <div>
      <h2>Page not found</h2>
      <Link to="/books">Go back to all books</Link>
    </div>
  );
}

function BookList({ books }) {
  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </li>
      ))}
    </ul>
  );
}

function BookDetail({ books }) {
  const { id } = useParams();
  const book = books.find((b) => b.id === id);
  if (!book) return <NotFound />;
  return (
    <div>
      <h2>{book.title}</h2>
      <p>By {book.author}</p>
      <Link to="/books">Back to list</Link>
    </div>
  );
}

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function fetchData() {
      setLoading(true);
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}data/books.json`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        if (!ignore) setBooks(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchData();
    return () => { ignore = true; };
  }, []);

  return (
    <div>
      <nav style={{ display: 'flex', gap: '15px', padding: '10px', background: '#eee' }}>
        <NavLink to="/books">All Books</NavLink>
        <NavLink to="/books/books-01">Book 1</NavLink>
        <NavLink to="/fake-url">Broken Link</NavLink>
      </nav>

      {loading && <p role="status">Loading...</p>}
      {error && <p role="status" style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && (
        <Routes>
          <Route path="/" element={<BookList books={books} />} />
          <Route path="/books" element={<BookList books={books} />} />
          <Route path="/books/:id" element={<BookDetail books={books} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      )}
    </div>
  );
}