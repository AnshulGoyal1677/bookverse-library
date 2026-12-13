import { useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../store/wishlistSlice";
import "./DeleteBookButton.css"; // reuses the same modal styles

function WishlistButton({ bookId }) {
  const dispatch = useDispatch();

  // LOCAL state: is the modal open? (only this button needs to know)
  const [showModal, setShowModal] = useState(false);

  // GLOBAL state (Redux): is this book already in the wishlist?
  const saved = useSelector((state) => state.wishlist.ids.includes(bookId));

  const handleConfirm = () => {
    dispatch(saved ? removeFromWishlist(bookId) : addToWishlist(bookId));
    setShowModal(false);
  };

  return (
    <>
      <button
        className={saved ? "btn btn-primary" : "btn btn-outline"}
        onClick={() => setShowModal(true)}
      >
        {saved ? "♥ In Wishlist" : "♡ Add to Wishlist"}
      </button>

      {showModal && (
        <ConfirmDialog onClose={() => setShowModal(false)}>
            <h3>{saved ? "Remove from wishlist?" : "Add to wishlist?"}</h3>
            <p>
              {saved
                ? "This book will be removed from your wishlist."
                : "This book will be saved to your wishlist."}
            </p>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleConfirm}>
                {saved ? "Remove" : "Add"}
              </button>
            </div>
        </ConfirmDialog>
      )}
    </>
  );
}

export default WishlistButton;
