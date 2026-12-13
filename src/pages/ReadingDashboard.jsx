import { useMemo, useState } from "react";
import { bookPath } from "../utils/onlineCache";
import { Link } from "react-router-dom";
import { useReading } from "../context/useReading";
import "./ReadingDashboard.css";

const STATUSES = ["Want to Read", "Currently Reading", "Completed"];

function ReadingDashboard() {
  const { readingList, updateReadingItem, removeFromReadingList } = useReading();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOption, setSortOption] = useState("title");

  const stats = useMemo(() => ({
    total: readingList.length,
    want: readingList.filter((item) => item.status === "Want to Read").length,
    reading: readingList.filter((item) => item.status === "Currently Reading").length,
    completed: readingList.filter((item) => item.status === "Completed").length,
  }), [readingList]);

  const visibleBooks = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const filtered = readingList.filter((item) => {
      const matchesText = item.title.toLowerCase().includes(term) ||
        item.author.toLowerCase().includes(term);
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      return matchesText && matchesStatus;
    });

    return filtered.sort((a, b) => {
      if (sortOption === "progress") return b.progress - a.progress;
      if (sortOption === "status") return a.status.localeCompare(b.status);
      return a.title.localeCompare(b.title);
    });
  }, [readingList, searchTerm, statusFilter, sortOption]);

  const updateStatus = (bookId, status) => {
    updateReadingItem(bookId, {
      status,
      progress: status === "Completed" ? 100 : status === "Want to Read" ? 0 : readingList.find((item) => item.bookId === bookId)?.progress || 0,
    });
  };

  return (
    <div className="container reading-dashboard-page">
      <header className="reading-dashboard-header">
        <h1>My Reading Dashboard</h1>
        <p>Keep track of what you want to read, what you are reading, and what you have finished.</p>
        <Link className="btn btn-primary" to="/catalogue">Browse Catalogue</Link>
      </header>

      <section className="reading-stats" aria-label="Reading statistics">
        <div><strong>{stats.total}</strong><span>Total books</span></div>
        <div><strong>{stats.want}</strong><span>Want to Read</span></div>
        <div><strong>{stats.reading}</strong><span>Currently Reading</span></div>
        <div><strong>{stats.completed}</strong><span>Completed</span></div>
      </section>

      <section className="reading-list-section">
        <h2>My Reading List</h2>
        <div className="reading-tools">
          <input
            type="search"
            aria-label="Search reading list"
            placeholder="Search by title or author"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <select aria-label="Filter by reading status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="All">All statuses</option>
            {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
          <select aria-label="Sort reading list" value={sortOption} onChange={(event) => setSortOption(event.target.value)}>
            <option value="title">Title: A–Z</option>
            <option value="status">Reading status</option>
            <option value="progress">Progress: high to low</option>
          </select>
        </div>

        {visibleBooks.length === 0 ? (
          <div className="reading-empty-state">
            <p>{readingList.length === 0 ? "Your reading list is empty." : "No books match your search or filter."}</p>
            {readingList.length === 0 && <Link className="btn btn-outline" to="/catalogue">Find a book to add</Link>}
          </div>
        ) : (
          <div className="reading-list">
            {visibleBooks.map((item) => (
              <article className="reading-item" key={item.bookId}>
                <img src={item.coverImage} alt={item.title} />
                <div className="reading-item-details">
                  <h3>{item.title}</h3>
                  <p>by {item.author}</p>
                  <label>
                    Reading status
                    <select value={item.status} onChange={(event) => updateStatus(item.bookId, event.target.value)}>
                      {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                  </label>
                  <label>
                    Progress: {item.status === "Completed" ? 100 : item.progress}%
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={item.status === "Completed" ? 100 : item.progress}
                      disabled={item.status !== "Currently Reading"}
                      onChange={(event) => updateReadingItem(item.bookId, { progress: Number(event.target.value) })}
                    />
                  </label>
                  <div className="reading-item-actions">
                    <Link className="btn btn-outline" to={bookPath(item.bookId)}>Book Details</Link>
                    <button className="btn btn-danger" type="button" onClick={() => removeFromReadingList(item.bookId)}>Remove</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ReadingDashboard;
