import PropTypes from "prop-types";
import Post from "./Post";
import axios from "axios";
import { useState, useEffect } from "react";
import styles from "../styles/PostList.module.css";

function PostList({ refreshPosts }) {
  const [allPosts, setAllPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [loading, setLoading] = useState(true);
  const postsPerPage = 3;
  const startIndex = (page - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = allPosts.slice(startIndex, endIndex);
  const totalPages = Math.ceil(allPosts.length / postsPerPage);

  useEffect(() => {
    async function fetchPosts() {
      setError("");
      setDeleteError("");
      setLoading(true);

      try {
        const response = await axios.get(
          "https://6b127ddd346a7b14ea751c63.mockapi.io/api/v1/posts",
        );
        response.data.reverse();
        setAllPosts(response.data);
        setPage(1);
      } catch (error) {
        console.error(error);
        setError("Failed to load posts");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [refreshPosts]);

  async function handleDelete(id) {
    setDeleteError("");

    try {
      await axios.delete(
        `https://6b127ddd346a7b14ea751c63.mockapi.io/api/v1/posts/${id}`,
      );

      setAllPosts((prevPosts) => {
        const filteredPosts = prevPosts.filter((post) => id !== post.id);
        const newTotalPages = Math.ceil(filteredPosts.length / postsPerPage);

        setPage((currentPage) => {
          if (currentPage > newTotalPages) {
            return Math.max(1, newTotalPages);
          }
          return currentPage;
        });

        return filteredPosts;
      });
    } catch (error) {
      console.error(error);
      setDeleteError("Failed to delete post");
    }
  }

  function nextPage() {
    if (totalPages > page) {
      setPage((currentPage) => currentPage + 1);
    }
  }

  function prevPage() {
    if (page > 1) {
      setPage((currentPage) => currentPage - 1);
    }
  }

  if (loading) {
    return (
      <section className={styles.section}>
        <h2 className={styles.title}>Latest Posts</h2>
        <div className={styles.loading}>
          <span className={styles.spinner} aria-hidden="true" />
          <p>Loading posts...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.section}>
        <h2 className={styles.title}>Latest Posts</h2>
        <p className={styles.errorBox} role="alert">
          {error}
        </p>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Latest Posts</h2>

      {deleteError && (
        <p className={styles.errorBox} role="alert">
          {deleteError}
        </p>
      )}

      {allPosts.length === 0 ? (
        <p className={styles.stateBox}>No posts yet</p>
      ) : (
        <div className={styles.list}>
          {currentPosts.map((post) => (
            <Post
              key={post.id}
              title={post.title}
              content={post.text}
              id={post.id}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            type="button"
            className={styles.pageButton}
            disabled={page === 1}
            onClick={prevPage}
          >
            Previous
          </button>
          <div className={styles.pageInfo}>
            <span>
              {page} / {totalPages}
            </span>
          </div>
          <button
            type="button"
            className={styles.pageButton}
            disabled={page >= totalPages}
            onClick={nextPage}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}

PostList.propTypes = {
  refreshPosts: PropTypes.bool.isRequired,
};

export default PostList;
