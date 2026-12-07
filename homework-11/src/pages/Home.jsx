import { Link } from "react-router-dom";
import styles from "./Home.module.css";
function Home() {
  return (
    <section className={styles.hero}>
      <span className={styles.badge}>THE DEVELOPER BLOG</span>

      <h1 className={styles.title}>
        Learn. Build.
        <br />
        <span>Become a better developer.</span>
      </h1>

      <p className={styles.description}>
        Explore articles about React, web development, and modern frontend
        technologies. Learn something new with every article.
      </p>

      <Link to="/articles" className={styles.button}>
        Explore Articles →
      </Link>
    </section>
  );
}

export default Home;
