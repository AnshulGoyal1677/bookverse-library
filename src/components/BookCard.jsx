import { bookPath, rememberOnlineBook } from "../utils/onlineCache";
import { Link } from "react-router-dom";
import "./BookCard.css";

function BookCard({ book }) {
  return (
    <div className="book-card">
      <img src={book.coverImage} alt={book.title} className="book-card-image" loading="lazy" />

      <span className="book-card-category">{book.category}</span>
      <h3 className="book-card-title">{book.title}</h3>
      <p className="book-card-author">by {book.author}</p>

      <div className="book-card-footer">
        {/* Some online books have no rating, so show it only if present */}
        {book.rating !== undefined && <span className="book-card-rating">⭐ {book.rating}</span>}
        <span className="book-card-price">{Number.isFinite(book.price) ? `${book.isFromApi ? "Sample " : ""}$${book.price.toFixed(2)}` : "Price unavailable"}</span>
      </div>

      {book.isFromApi ? (
        <Link to={bookPath(book.id)} state={{ book }} onClick={() => rememberOnlineBook(book)} className="btn btn-outline book-card-link">View Details</Link>
      ) : (
        <Link to={`/books/${book.id}`} className="btn btn-outline book-card-link">
          View Details
        </Link>
      )}
    </div>
  );
}

export default BookCard;
