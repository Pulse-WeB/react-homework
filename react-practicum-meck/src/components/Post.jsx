import PropTypes from "prop-types";
import styles from "../styles/Post.module.css";

function Post({ title, content, id, onDelete }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.content}>{content}</p>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.deleteButton}
          onClick={() => onDelete(id)}
        >
          Delete Post
        </button>
      </div>
    </article>
  );
}

Post.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default Post;
