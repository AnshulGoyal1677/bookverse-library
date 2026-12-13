import { lazy, Suspense, useState } from 'react';
import { Provider } from 'react-redux';
import { useAuth } from './hooks/useAuth';
import { createUserStore } from './store/store';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
const Home = lazy(() => import('./pages/Home'));
const Books = lazy(() => import('./pages/Books'));
const OnlineBookDetails = lazy(() => import('./pages/OnlineBookDetails'));
const BookDetails = lazy(() => import('./pages/BookDetails'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const AddBook = lazy(() => import('./pages/AddBook'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const Profile = lazy(() => import('./pages/Profile'));
const ReadingDashboard = lazy(() => import('./pages/ReadingDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));
import { ReadingProvider } from './context/ReadingProvider';
import './App.css';

function UserApp({ currentUser }) {
  const [store] = useState(() => createUserStore(currentUser?.email || null));
  return (
    <Provider store={store}><ReadingProvider key={currentUser?.email || 'guest'} currentUser={currentUser}>
      <div className="app-layout">
        <Navbar />

        <main className="main-content">
          <Suspense fallback={<p className="container" role="status">Loading page…</p>}><Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<Books />} />
            <Route path="/books">
              <Route path=":id" element={<BookDetails />} />
              <Route path="online/:workId" element={<OnlineBookDetails />} />
            </Route>
            <Route path="/wishlist" element={<Wishlist />} />
            <Route
              path="/reading-dashboard"
              element={
                <ProtectedRoute>
                  <ReadingDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-book"
              element={
                <ProtectedRoute>
                  <AddBook currentUser={currentUser} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit-book/:id"
              element={
                <ProtectedRoute>
                  <AddBook currentUser={currentUser} />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes></Suspense>
        </main>

        <Footer />
      </div>
    </ReadingProvider></Provider>
  );
}

export default function App() {
  const { currentUser } = useAuth();
  return <UserApp key={currentUser ? `user:${currentUser.email}` : 'guest'} currentUser={currentUser} />;
}
