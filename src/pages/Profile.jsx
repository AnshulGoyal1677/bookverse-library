import { getOnlineCache } from "../utils/onlineCache";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import StatCard from "../components/StatCard";
import { getAllBooks, getUserBooks } from "../utils/bookManagement";
import { useSelector } from "react-redux";
import "./Profile.css";

function Profile() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (logout()) navigate("/");
  };

  // Dashboard numbers are worked out from the real saved data.
  const userBooks = getUserBooks();
  const allBooks = getAllBooks();
  const wishlistIds = useSelector((state) => state.wishlist.ids); // this user's own wishlist (from the store)

  // Only count wishlist ids that still match a book (a deleted book is skipped).
  const wishlistCount = [...allBooks, ...getOnlineCache()].filter((book) => wishlistIds.includes(book.id)).length;
  const myBooksCount = userBooks.filter((book) => book.addedBy === currentUser.email).length;

  return (
    <div className="container profile-page">
      <div className="profile-card">
        <h1>My Profile</h1>
        <p className="profile-field">
          <strong>Name:</strong> {currentUser.name}
        </p>
        <p className="profile-field">
          <strong>Email:</strong> {currentUser.email}
        </p>

        <h2 className="dashboard-title">My Reading Dashboard</h2>
        <div className="stats-grid">
          <StatCard label="Books in catalogue" value={allBooks.length} />
          <StatCard label="In my wishlist" value={wishlistCount} />
          <StatCard label="Added by me" value={myBooksCount} />
        </div>

        <button className="btn btn-outline" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}

export default Profile;
