import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { lookupISBN } from "../utils/bookLookup";
import FormInput from "../components/FormInput";
import { ToastContext } from "../context/ToastContext";
import { addUserBook, getUserBooks, updateUserBook } from "../utils/bookManagement";
import { useContext } from "react";
import "./AddBook.css";

const emptyForm = {
  title: "",
  author: "",
  category: "",
  description: "",
  price: "",
  rating: "",
  coverImage: "",
};

function BookForm({ bookId, currentUser }) {
  const { showToast } = useContext(ToastContext);
  const navigate = useNavigate();
  const isEditing = Boolean(bookId);
  const existingBook = isEditing
    ? getUserBooks().find((book) => String(book.id) === String(bookId) && book.addedBy === currentUser.email)
    : null;

  const [formData, setFormData] = useState(() =>
    existingBook
      ? {
          title: existingBook.title || "",
          author: existingBook.author || "",
          category: existingBook.category || "",
          description: existingBook.description || "",
          price: String(existingBook.price ?? ""),
          rating: String(existingBook.rating ?? ""),
          coverImage: existingBook.coverImage || "",
        }
      : emptyForm
  );
  const [errors, setErrors] = useState({});
  const [isbn, setIsbn] = useState('');
  const [lookupState, setLookupState] = useState({ busy: false, message: '' });
  const handleLookup = async () => {
    setLookupState({ busy: true, message: '' });
    try {
      const found = await lookupISBN(isbn);
      setFormData(previous => ({ ...previous, ...Object.fromEntries(Object.entries(found).filter(([, value]) => value)) }));
      setLookupState({ busy: false, message: 'Book found. Review the details and enter price and rating manually.' });
    } catch (error) { setLookupState({ busy: false, message: error.message }); }
  };

  const handleChange = (event) => {
    const { id, value } = event.target;
    setFormData((previous) => ({ ...previous, [id]: value }));
    setErrors((previous) => ({ ...previous, [id]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required.";
    if (!formData.author.trim()) newErrors.author = "Author is required.";
    if (!formData.category.trim()) newErrors.category = "Category is required.";

    const priceText = formData.price.trim();
    if (!priceText) {
      newErrors.price = "Price is required.";
    } else if (!Number.isFinite(Number(priceText))) {
      newErrors.price = "Price must be a number.";
    } else if (Number(priceText) < 0) {
      newErrors.price = "Price cannot be negative.";
    }

    const ratingText = formData.rating.trim();
    if (!ratingText) {
      newErrors.rating = "Rating is required.";
    } else if (!Number.isFinite(Number(ratingText))) {
      newErrors.rating = "Rating must be a number.";
    } else if (Number(ratingText) < 0 || Number(ratingText) > 5) {
      newErrors.rating = "Rating must be between 0 and 5.";
    }

    const coverText = formData.coverImage.trim();
    if (coverText && !/^https?:\/\//i.test(coverText)) {
      newErrors.coverImage = "Cover image must be a valid HTTP or HTTPS link.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast("Please fix the highlighted fields.", "error");
      return;
    }

    const bookData = {
      title: formData.title.trim(),
      author: formData.author.trim(),
      category: formData.category.trim(),
      description: formData.description.trim() || "No description provided.",
      price: Number(formData.price),
      rating: Number(formData.rating),
      coverImage:
        formData.coverImage.trim() ||
        "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&q=80",
    };

    if (isEditing) {
      const updatedBook = updateUserBook(bookId, bookData);
      if (!updatedBook) {
        showToast("This user-added book could not be found.", "error");
        navigate("/catalogue");
        return;
      }

      showToast("Book updated successfully!", "success");
      navigate(`/books/${updatedBook.id}`);
      return;
    }

    addUserBook({ ...bookData, addedBy: currentUser.email });
    setFormData(emptyForm);
    setErrors({});
    showToast("Book added successfully!", "success");
  };

  if (isEditing && !existingBook) {
    return (
      <div className="container add-book-page">
        <div className="add-book-card">
          <h1>Book not found</h1>
          <p>Only your own user-added books can be edited.</p>
          <Link to="/catalogue" className="btn btn-primary">Back to Catalogue</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container add-book-page">
      <div className="add-book-card">
        <h1>{isEditing ? "Edit Book" : "Add a Book"}</h1>
        <p>{isEditing ? "Update the details of your book." : "Add a new book to the BookVerse catalogue."}</p>

        {!isEditing && <div className="isbn-lookup form-group">
          <label htmlFor="isbn">Find book by ISBN (optional)</label>
          <input id="isbn" value={isbn} onChange={event => setIsbn(event.target.value)} disabled={lookupState.busy} placeholder="9780140328721" />
          <button type="button" className="btn btn-outline" onClick={handleLookup} disabled={lookupState.busy || !isbn.trim()}>{lookupState.busy ? 'Looking up…' : 'Look up ISBN'}</button>
          <p role="status">{lookupState.message}</p>
        </div>}
        <form className="add-book-form" onSubmit={handleSubmit} noValidate>
          <FormInput id="title" label="Title" type="text" value={formData.title} onChange={handleChange} error={errors.title} />
          <FormInput id="author" label="Author" type="text" value={formData.author} onChange={handleChange} error={errors.author} />
          <FormInput id="category" label="Category" type="text" value={formData.category} onChange={handleChange} error={errors.category} />

          <div className="form-group">
            <label htmlFor="description">Description (optional)</label>
            <textarea id="description" rows="3" value={formData.description} onChange={handleChange} />
          </div>

          <div className="form-row">
            <FormInput id="price" label="Price ($)" type="number" step="0.01" min="0" value={formData.price} onChange={handleChange} error={errors.price} />
            <FormInput id="rating" label="Rating (out of 5)" type="number" step="0.1" min="0" max="5" value={formData.rating} onChange={handleChange} error={errors.rating} />
          </div>

          <FormInput id="coverImage" label="Cover Image URL (optional)" type="url" value={formData.coverImage} onChange={handleChange} error={errors.coverImage} />

          <button type="submit" className="btn btn-primary" disabled={lookupState.busy}>
            {isEditing ? "Save Changes" : "Add Book"}
          </button>
        </form>
      </div>
    </div>
  );
}

function AddBook({ currentUser }) {
  const { id } = useParams();
  return <BookForm key={id || "new-book"} bookId={id} currentUser={currentUser} />;
}

export default AddBook;
