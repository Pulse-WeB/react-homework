import articles from "../data/articles";
import { Link } from "react-router-dom";
import styles from "./Articles.module.css";

function Articles() {
  return (
    <section>
      <div className={styles.heading}>
        <span className={styles.label}>OUR BLOG</span>
        <h1>All Articles</h1>
        <p>Explore the latest articles and improve your skills.</p>
      </div>

      <div className={styles.grid}>
        {articles.map((article) => {
          return (
            <article key={article.id} className={styles.card}>
              <span className={styles.category}>Development</span>

              <h3>{article.title}</h3>
              <p>{article.description}</p>

              <Link to={`/articles/${article.id}`} className={styles.link}>
                Read More →
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Articles;
