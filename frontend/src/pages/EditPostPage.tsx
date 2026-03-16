import { FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createPost, fetchPost, updatePost } from "../services/api";
import { getCurrentUser } from "../services/auth";

type Props = {
  mode: "create" | "edit";
};

export function EditPostPage({ mode }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const user = getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (mode === "edit" && id) {
      void (async () => {
        try {
          const post = await fetchPost(id);
          setTitle(post.title);
          setContent(post.content);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Failed to load post");
        }
      })();
    }
  }, [mode, id, navigate, user]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");

    try {
      if (mode === "create") {
        await createPost({ title, content });
      } else if (id) {
        await updatePost(id, { title, content });
      }
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save post");
    }
  }

  return (
    <section className="panel">
      <h2>{mode === "create" ? "Create Post" : "Edit Post"}</h2>
      <form onSubmit={submit} className="form">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          minLength={3}
          maxLength={200}
          required
        />
        <textarea
          placeholder="Write your post..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          minLength={10}
          maxLength={5000}
          rows={10}
          required
        />
        <button type="submit">{mode === "create" ? "Publish" : "Update"}</button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </section>
  );
}

