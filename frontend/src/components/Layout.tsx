import { Link, Outlet, useNavigate } from "react-router-dom";
import { clearSession, getCurrentUser } from "../services/auth";

export function Layout() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  function logout() {
    clearSession();
    navigate("/");
  }

  return (
    <div className="app">
      <header className="topbar">
        <h1>Blog</h1>
        <nav>
          <Link to="/">Posts</Link>
          {user ? <Link to="/posts/new">New Post</Link> : null}
          {!user ? <Link to="/login">Login</Link> : null}
          {!user ? <Link to="/register">Register</Link> : null}
          {user ? <button onClick={logout}>Logout ({user.displayName})</button> : null}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

