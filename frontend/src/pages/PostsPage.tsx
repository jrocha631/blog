import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deletePost, fetchPosts } from "../services/api";
import { getCurrentUser } from "../services/auth";
import type { Post } from "../services/types";

export function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState("");
  const user = getCurrentUser();

  async function loadPosts() {
    setError("");
    try {
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load posts");
    }
  }

  async function remove(id: number) {
    if (!window.confirm("Delete this post?")) {
      return;
    }

    try {
      await deletePost(id);
      await loadPosts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete post");
    }
  }

  useEffect(() => {
    void loadPosts();
  }, []);

  return (
    <section className="panel">
      <h2>Latest Posts</h2>
      {error ? <p className="error">{error}</p> : null}
      {posts.length === 0 ? <p>No posts yet.</p> : null}
      <div className="post-list">
        {posts.map((post) => {
          const canEdit = user?.id === post.authorId;
          return (
            <article key={post.id} className="post-card">
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <small>
                By {post.authorName} on {new Date(post.createdAt).toLocaleString()}
              </small>
              <div className="actions">
                {canEdit ? <Link to={`/posts/${post.id}/edit`}>Edit</Link> : null}
                {canEdit ? <button onClick={() => void remove(post.id)}>Delete</button> : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

