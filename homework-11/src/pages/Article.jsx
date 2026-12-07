import { useParams, useNavigate } from "react-router-dom";
import articles from "../data/articles";
import styles from "./Article.module.css";

function Article() {
  const navigate = useNavigate();
  const { id } = useParams();
  const currentArticle = articles.find((article) => article.id === Number(id));

  return (
    <article className={styles.article}>
      <span className={styles.category}>Development</span>

      <h1 className={styles.title}>{currentArticle.title}</h1>

      <p className={styles.description}>{currentArticle.description}</p>

      <div className={styles.divider}></div>

      <p className={styles.content}>{currentArticle.content}</p>

      <button className={styles.button} onClick={() => navigate("/articles")}>
        ← Back to all Articles
      </button>
    </article>
  );
}

export default Article;
