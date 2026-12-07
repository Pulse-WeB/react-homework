import styles from "../styles/Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.title}>My Blog</h1>
        <p className={styles.subtitle}>Personal Blog</p>
      </div>
    </header>
  );
}

export default Header;
